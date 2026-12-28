/* supabase.js - Connects SmartLearn AI frontend to Supabase Auth, Postgres (sl_* tables), and Edge Functions */
const _CFG = window.SMARTLEARN_CONFIG || {};
const SUPABASE_URL = _CFG.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = _CFG.SUPABASE_ANON_KEY || '';

const sb = (window.supabase && typeof window.supabase.createClient === 'function' && SUPABASE_URL && SUPABASE_ANON_KEY)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,        // keep the session (incl. refresh token) in localStorage on THIS computer
        autoRefreshToken: true,      // silently renew the 1-hour access token forever while signed in
        detectSessionInUrl: true,    // pick up password-recovery / email-confirm redirects
        storage: window.localStorage,
        storageKey: 'smartlearn-ai-session', // stable long-lived key: survives reloads until explicit sign-out
      },
    })
  : null;

// Keep the stored session fresh: re-check (and let supabase-js refresh) when the tab becomes visible again.
if (sb && typeof document !== 'undefined') {
  const _keepAlive = () => { if (document.visibilityState === 'visible') sbGetSession(); };
  document.addEventListener('visibilitychange', _keepAlive);
  window.addEventListener('focus', _keepAlive);
  window.addEventListener('online', _keepAlive);
  setInterval(_keepAlive, 5 * 60 * 1000);
}

if (!sb) {
  console.warn('SmartLearn AI: Supabase config missing. Run scripts/sync-env.ps1 to generate js/config.js from .env.');
}

S.sbUser = null;
S.sbSession = null;

const sbActive = () => Boolean(sb && S.sbUser && S.sbUser.id);

async function sbGetSession() {
  if (!sb) return null;
  try {
    const { data } = await sb.auth.getSession();
    S.sbSession = data && data.session ? data.session : null;
    S.sbUser = S.sbSession ? S.sbSession.user : null;
    return S.sbSession;
  } catch (e) {
    return null;
  }
}

async function sbSignUp(name, email, password) {
  if (!sb) throw new Error('Supabase client not loaded');
  const redirectTo = (location.protocol.startsWith('http')) ? location.origin + location.pathname : undefined;
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: { data: { full_name: name }, emailRedirectTo: redirectTo },
  });
  if (error) throw error;
  S.sbSession = data.session || null;
  S.sbUser = data.user || null;
  if (S.sbSession && S.sbUser) {
    await sb.from('sl_profiles').upsert({
      id: S.sbUser.id,
      full_name: name,
      email,
      target_role_id: S.role || 'se',
      pri_ats: S.ats ? S.ats.overall : 0,
      pri_code: S.pri.code,
      pri_interview: S.pri.interview,
      pri_overall: priCalc().pri,
      weekly_goals: S.goals,
      updated_at: new Date().toISOString(),
    });
  }
  return data;
}

async function sbSignIn(email, password) {
  if (!sb) throw new Error('Supabase client not loaded');
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  S.sbSession = data.session || null;
  S.sbUser = data.user || null;
  return data;
}

async function sbSignOut() {
  if (!sb) return;
  try { await sb.auth.signOut(); } catch (e) { console.warn('Supabase sync failed', e); }
  S.sbSession = null;
  S.sbUser = null;
}

async function sbForgotPassword(email) {
  if (!sb) throw new Error('Supabase is not configured. Run scripts/sync-env.ps1 first.');
  const redirectTo = (location.protocol.startsWith('http')) ? location.origin + location.pathname + '#/reset' : undefined;
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) throw error;
  return true;
}

async function sbUpdatePassword(password) {
  if (!sb) throw new Error('Supabase is not configured. Run scripts/sync-env.ps1 first.');
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw error;
  return true;
}

async function sbMarkNotificationsRead() {
  if (!sbActive()) return;
  S.unread = 0;
  try {
    await sb.from('sl_notifications').update({ is_read: true }).eq('user_id', S.sbUser.id).eq('is_read', false);
  } catch (e) { console.warn('Supabase sync failed', e); }
}

let _rtChannel = null;
function sbSubscribeNotifications() {
  if (!sb || !sbActive() || _rtChannel) return;
  try {
    _rtChannel = sb.channel('sl-notifications-' + S.sbUser.id)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'sl_notifications', filter: 'user_id=eq.' + S.sbUser.id }, (payload) => {
        const msg = payload.new && payload.new.message;
        if (!msg) return;
        if (S.notes[0] && S.notes[0].t === msg && Date.now() - (S._lastNotifyAt || 0) < 4000) return; // own insert, already shown by notify()
        S.notes.unshift({ t: msg, w: 'Just now' });
        S.unread = (S.unread || 0) + 1;
        if (S.user && typeof render === 'function') render();
      })
      .subscribe();
  } catch (e) { console.warn('Realtime subscribe failed', e); }
}
function sbUnsubscribeNotifications() {
  if (sb && _rtChannel) { try { sb.removeChannel(_rtChannel); } catch (e) { console.warn('Supabase sync failed', e); } _rtChannel = null; }
}

async function sbUploadResumeFile(file) {
  if (!sbActive() || !file) return null;
  const safe = String(file.name || 'resume').replace(/[^\w.\-]+/g, '_');
  const path = S.sbUser.id + '/' + Date.now() + '_' + safe;
  const { error } = await sb.storage.from('resumes').upload(path, file, { upsert: true, contentType: file.type || undefined });
  if (error) throw error;
  S.storagePath = path;
  return path;
}

async function sbDownloadResume() {
  if (!sbActive() || !S.storagePath) { toast('No uploaded file stored in Supabase yet.'); return; }
  try {
    const { data, error } = await sb.storage.from('resumes').createSignedUrl(S.storagePath, 120);
    if (error || !data || !data.signedUrl) throw error || new Error('No URL');
    window.open(data.signedUrl, '_blank', 'noopener');
  } catch (e) {
    console.warn('Resume download failed', e);
    toast('Could not download file from Supabase Storage.');
  }
}

async function sbCallEdge(fnName, body, extraHeaders) {
  if (!sb) throw new Error('Supabase client not loaded');
  await sbGetSession();
  const headers = Object.assign({ 'Content-Type': 'application/json' }, extraHeaders || {});
  if (S.sbSession && S.sbSession.access_token) {
    headers.Authorization = 'Bearer ' + S.sbSession.access_token;
  } else {
    headers.apikey = SUPABASE_ANON_KEY;
  }
  const res = await fetch(`${SUPABASE_URL}/functions/v1/${fnName}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json.message || json.error || `HTTP ${res.status}`);
    err.code = json.error || String(res.status);
    throw err;
  }
  return json;
}

async function sbSaveProfile() {
  if (!sbActive() || !S.user) return;
  const p = priCalc();
  const custom = ROLES.custom || null;
  try {
    await sb.from('sl_profiles').upsert({
      id: S.sbUser.id,
      full_name: S.user.name || '',
      email: S.user.email || '',
      phone: S.user.phone || '',
      college: S.user.college || '',
      branch: S.user.branch || '',
      year_of_passing: S.user.year || '',
      target_role_id: S.role || 'se',
      custom_role_name: custom ? String(custom.name || '').replace(' · Custom', '') : '',
      custom_role_keywords: custom && Array.isArray(custom.kw) ? custom.kw : [],
      pri_ats: p.c.ats,
      pri_test: p.c.test,
      pri_code: p.c.code,
      pri_interview: p.c.interview,
      pri_overall: p.pri,
      weekly_goals: Array.isArray(S.goals) ? S.goals : [true, true, false, false],
      updated_at: new Date().toISOString(),
    });
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveResume(isBuilder) {
  if (!sbActive()) return null;
  try {
    const payload = {
      user_id: S.sbUser.id,
      file_name: S.file || 'Resume.txt',
      file_size: S.size || '1 KB',
      content: S.text || '',
      is_builder: Boolean(isBuilder),
      builder_data: isBuilder && S.rb ? S.rb : null,
      updated_at: new Date().toISOString(),
    };
    if (S.storagePath) payload.storage_path = S.storagePath;
    const { data: existing } = await sb
      .from('sl_resumes')
      .select('id')
      .eq('user_id', S.sbUser.id)
      .order('updated_at', { ascending: false })
      .limit(1);
    if (existing && existing[0]) {
      await sb.from('sl_resumes').update(payload).eq('id', existing[0].id);
      return existing[0].id;
    }
    const { data } = await sb.from('sl_resumes').insert(payload).select('id').single();
    return data ? data.id : null;
  } catch (e) {
    console.warn('Supabase sync failed', e);
    return null;
  }
}

async function sbSaveAtsReport(ats, resumeId) {
  if (!sbActive() || !ats) return;
  try {
    await sb.from('sl_ats_reports').insert({
      user_id: S.sbUser.id,
      resume_id: resumeId || null,
      role_id: S.role || 'se',
      role_name: (ats.role && ats.role.name) || S.role || 'Software Engineer',
      overall_score: ats.overall || 0,
      section_scores: ats.parts || {},
      matched_keywords: ats.hits || [],
      missing_keywords: ats.miss || [],
      suggestions: ats.sug || [],
      job_match: ats.job || {},
    });
    sbSaveProfile();
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveLessonDone(courseId, lessonIndex) {
  if (!sbActive()) return;
  try {
    await sb.from('sl_course_progress').upsert({
      user_id: S.sbUser.id,
      course_id: courseId,
      lesson_index: lessonIndex,
      completed_at: new Date().toISOString(),
    }, { onConflict: 'user_id,course_id,lesson_index' });
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveQuizAttempt(result) {
  if (!sbActive() || !result) return;
  try {
    await sb.from('sl_quiz_attempts').insert({
      user_id: S.sbUser.id,
      course_id: S.cid || 'java',
      course_name: result.course || 'Java Programming',
      score: result.score || 0,
      total: result.total || 0,
      time_taken_sec: result.time || 0,
      final_theta: Math.round((result.theta || 1000) * 100) / 100,
      answers: (result.answers || []).map((a) => ({
        topic: a.q && a.q.t,
        question: a.q && a.q.q,
        options: a.q && a.q.o,
        correct: a.q && a.q.a,
        explanation: a.q && a.q.e,
        difficulty: a.d,
        ok: a.ok,
        picked: a.picked,
      })),
    });
    sbSaveProfile();
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveAptitude(topic, score, total, percentage) {
  if (!sbActive()) return;
  try {
    await sb.from('sl_aptitude_attempts').insert({
      user_id: S.sbUser.id,
      topic,
      score,
      total,
      percentage,
    });
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveCoding(sub) {
  if (!sbActive()) return;
  try {
    await sb.from('sl_coding_submissions').insert({
      user_id: S.sbUser.id,
      problem_id: sub.problem_id,
      level: sub.level,
      language: sub.language,
      code: sub.code,
      passed_tests: sub.passed_tests,
      total_tests: sub.total_tests,
      time_complexity: sub.time_complexity,
      space_complexity: sub.space_complexity,
      score: sub.score,
      all_passed: sub.all_passed,
    });
    sbSaveProfile();
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveGD(gdState, scores) {
  if (!sbActive()) return;
  try {
    const topicObj = (typeof GDT !== 'undefined' && GDT[gdState.ti]) ? GDT[gdState.ti] : { t: 'Group Discussion' };
    await sb.from('sl_gd_attempts').insert({
      user_id: S.sbUser.id,
      topic: topicObj.t,
      messages: gdState.m || [],
      score: scores.sc,
      participation_score: scores.part,
      content_score: scores.cont,
      structure_score: scores.str,
      completed: true,
    });
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveInterview(ivState) {
  if (!sbActive()) return;
  try {
    await sb.from('sl_interview_sessions').insert({
      user_id: S.sbUser.id,
      messages: (ivState.m || []).map((m) => ({ b: m.b ? 1 : 0, h: String(m.h || '').replace(/<audio[\s\S]*?<\/audio>/g, '') })),
      scores: ivState.sc || [],
      avg_score: S.pri.interview || 0,
      completed: Boolean(ivState.done),
    });
    sbSaveProfile();
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveChat(role, content) {
  if (!sbActive() || !content) return;
  try {
    await sb.from('sl_chat_messages').insert({
      user_id: S.sbUser.id,
      role: role === 'assistant' ? 'assistant' : 'user',
      content: String(content).slice(0, 8000),
    });
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbAddNotification(message) {
  if (!sbActive() || !message) return;
  try {
    await sb.from('sl_notifications').insert({
      user_id: S.sbUser.id,
      message,
    });
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSaveVoiceSession(entry) {
  if (!sbActive() || !entry) return;
  try {
    await sb.from('sl_voice_sessions').insert({
      user_id: S.sbUser.id,
      mode: entry.mode || 'interpreter',
      source_lang: entry.source_lang || 'en-IN',
      target_lang: entry.target_lang || 'hi-IN',
      source_text: String(entry.source_text || '').slice(0, 4000),
      translated_text: String(entry.translated_text || '').slice(0, 4000),
    });
  } catch (e) { console.warn('Supabase sync failed', e); }
}

async function sbSubmitContact(name, email, message) {
  if (!sb) throw new Error('Supabase is not configured. Run scripts/sync-env.ps1 first.');
  const { error } = await sb.from('sl_contact_messages').insert({ name, email, message });
  if (error) throw error;
  return true;
}

async function sbLoadUserState() {
  if (!sbActive()) return;
  const uid = S.sbUser.id;
  try {
    const [profRes, resRes, progRes, aptRes, codeRes, gdRes, ivRes, chatRes, noteRes, quizRes, voiceRes] = await Promise.all([
      sb.from('sl_profiles').select('*').eq('id', uid).maybeSingle(),
      sb.from('sl_resumes').select('*').eq('user_id', uid).order('updated_at', { ascending: false }).limit(1),
      sb.from('sl_course_progress').select('course_id, lesson_index').eq('user_id', uid),
      sb.from('sl_aptitude_attempts').select('topic, score, total, percentage, created_at').eq('user_id', uid).order('created_at', { ascending: false }).limit(20),
      sb.from('sl_coding_submissions').select('problem_id, language, passed_tests, total_tests, score, all_passed, created_at').eq('user_id', uid).order('created_at', { ascending: false }).limit(30),
      sb.from('sl_gd_attempts').select('score').eq('user_id', uid).order('created_at', { ascending: false }).limit(1),
      sb.from('sl_interview_sessions').select('avg_score, completed').eq('user_id', uid).order('created_at', { ascending: false }).limit(1),
      sb.from('sl_chat_messages').select('role, content').eq('user_id', uid).order('created_at', { ascending: true }).limit(40),
      sb.from('sl_notifications').select('message, created_at, is_read').eq('user_id', uid).order('created_at', { ascending: false }).limit(20),
      sb.from('sl_quiz_attempts').select('*').eq('user_id', uid).order('created_at', { ascending: false }).limit(1),
      sb.from('sl_voice_sessions').select('*').eq('user_id', uid).order('created_at', { ascending: false }).limit(20),
    ]);

    if (profRes.data) {
      const p = profRes.data;
      Object.assign(S.user, {
        name: p.full_name || S.user.name,
        phone: p.phone || '',
        college: p.college || '',
        branch: p.branch || '',
        year: p.year_of_passing || '',
      });
      if (p.custom_role_name && Array.isArray(p.custom_role_keywords) && p.custom_role_keywords.length) {
        ROLES.custom = { name: p.custom_role_name + ' · Custom', kw: p.custom_role_keywords };
      }
      if (p.target_role_id && ROLES[p.target_role_id]) S.role = p.target_role_id;
      if (typeof p.pri_code === 'number') S.pri.code = p.pri_code;
      if (typeof p.pri_interview === 'number') S.pri.interview = p.pri_interview;
      if (Array.isArray(p.weekly_goals) && p.weekly_goals.length) S.goals = p.weekly_goals;
    }

    if (resRes.data && resRes.data[0]) {
      const r = resRes.data[0];
      if (r.content) {
        S.text = r.content;
        S.file = r.file_name || S.file;
        S.size = r.file_size || S.size;
      }
      if (r.builder_data && typeof r.builder_data === 'object') {
        if (!S.rb) S.rb = {};
        Object.assign(S.rb, r.builder_data, { _i: 1, _owner: S.user && S.user.email });
      }
      if (r.storage_path) S.storagePath = r.storage_path;
    }
    S.ats = analyze(S.text, S.role);

    if (Array.isArray(progRes.data)) {
      S.done = {};
      S.st = {};
      COURSES.forEach((c) => { c.p = 0; });
      progRes.data.forEach((row) => {
        S.done[row.course_id + ':' + row.lesson_index] = 1;
        S.st[row.course_id] = 1;
      });
      COURSES.forEach((c) => {
        const d = Object.keys(S.done).filter((x) => x.startsWith(c.id + ':')).length;
        const tot = (LESSONS_BY[c.id] || []).length;
        if (tot) c.p = Math.min(100, Math.round((d / tot) * 100));
      });
    }

    if (Array.isArray(aptRes.data)) {
      S.ap = {};
      S.aptHist = aptRes.data;
      aptRes.data.forEach((row) => {
        if (S.ap[row.topic] == null) S.ap[row.topic] = row.percentage;
      });
    }

    if (Array.isArray(codeRes.data)) {
      S.cs = {};
      S.codeHist = codeRes.data;
      codeRes.data.forEach((row) => {
        if (row.all_passed) S.cs[row.problem_id] = Math.max(S.cs[row.problem_id] || 0, row.score);
      });
      const vals = Object.values(S.cs);
      if (vals.length) S.pri.code = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    }

    if (Array.isArray(voiceRes.data)) {
      S.voiceLog = voiceRes.data;
    }

    if (gdRes.data && gdRes.data[0]) {
      S.gd.score = gdRes.data[0].score || 0;
    }

    if (ivRes.data && ivRes.data[0] && ivRes.data[0].completed) {
      S.pri.interview = ivRes.data[0].avg_score || S.pri.interview;
    }

    if (Array.isArray(chatRes.data) && chatRes.data.length) {
      S.chat = chatRes.data.map((m) => ({
        b: m.role === 'assistant' ? 1 : 0,
        h: m.role === 'assistant' ? (typeof fmtAI === 'function' ? fmtAI(m.content) : esc(m.content)) : esc(m.content),
      }));
    }

    if (Array.isArray(noteRes.data) && noteRes.data.length) {
      S.notes = noteRes.data.map((n) => ({
        t: n.message,
        w: new Date(n.created_at).toLocaleDateString(),
      }));
      S.unread = noteRes.data.filter((n) => !n.is_read).length;
    }

    if (quizRes.data && quizRes.data[0]) {
      const q = quizRes.data[0];
      S.result = {
        score: q.score,
        total: q.total,
        time: q.time_taken_sec || 0,
        theta: Number(q.final_theta) || 1000,
        course: q.course_name,
        answers: (Array.isArray(q.answers) ? q.answers : []).map((a) => ({
          q: { t: a.topic || 'Quiz', q: a.question || a.topic || 'Quiz question', o: Array.isArray(a.options) && a.options.length ? a.options : ['Option'], a: typeof a.correct === 'number' ? a.correct : 0, e: a.explanation || '' },
          picked: a.picked,
          ok: a.ok,
          d: a.difficulty,
        })),
      };
    }

    if (S.route) render();
  } catch (e) { console.warn('Supabase sync failed', e); }
}
