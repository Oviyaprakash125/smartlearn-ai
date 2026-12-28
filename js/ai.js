/* ai.js - Token-optimized Groq client with rate limiting, TTL caching & daily usage meter */
const aiCfg = () => { try { return JSON.parse(localStorage.getItem('sl_ai') || '{}'); } catch (e) { return {}; } };

const CACHEABLE_MODES = new Set(['translate', 'code_hint', 'company_prep']);
const CLIENT_RATE_TIMESTAMPS = [];
const CLIENT_MAX_PER_MIN = 16;

function _todayKey() { return new Date().toISOString().slice(0, 10); }
function aiUsage() {
  try {
    const raw = JSON.parse(localStorage.getItem('sl_ai_usage') || '{}');
    if (raw.day !== _todayKey()) return { day: _todayKey(), tokens: 0, requests: 0, cacheHits: 0 };
    return raw;
  } catch (e) { return { day: _todayKey(), tokens: 0, requests: 0, cacheHits: 0 }; }
}
function _trackUsage(tokens, isCacheHit) {
  try {
    const u = aiUsage();
    if (isCacheHit) u.cacheHits = (u.cacheHits || 0) + 1;
    else { u.requests = (u.requests || 0) + 1; u.tokens = (u.tokens || 0) + (Number(tokens) || 0); }
    localStorage.setItem('sl_ai_usage', JSON.stringify(u));
  } catch (e) {}
}

function _cacheGet(key) {
  try {
    const c = JSON.parse(localStorage.getItem('sl_ai_cache') || '{}');
    const hit = c[key];
    if (hit && Date.now() < hit.exp) return hit.val;
  } catch (e) {}
  return null;
}
function _cacheSet(key, val, ttlMs) {
  try {
    const c = JSON.parse(localStorage.getItem('sl_ai_cache') || '{}');
    const keys = Object.keys(c);
    if (keys.length > 40) keys.slice(0, keys.length - 30).forEach(k => delete c[k]);
    c[key] = { val, exp: Date.now() + (ttlMs || 3600_000) };
    localStorage.setItem('sl_ai_cache', JSON.stringify(c));
  } catch (e) {}
}

function _checkClientRate() {
  const now = Date.now();
  while (CLIENT_RATE_TIMESTAMPS.length && now - CLIENT_RATE_TIMESTAMPS[0] > 60_000) CLIENT_RATE_TIMESTAMPS.shift();
  if (CLIENT_RATE_TIMESTAMPS.length >= CLIENT_MAX_PER_MIN) return false;
  CLIENT_RATE_TIMESTAMPS.push(now);
  return true;
}

const parseJSON = (txt) => {
  try {
    const clean = String(txt || '').replace(/```json\s*/gi, '').replace(/```/g, '').trim();
    const s = clean.indexOf('{'), e = clean.lastIndexOf('}');
    if (s >= 0 && e > s) return JSON.parse(clean.slice(s, e + 1));
    return JSON.parse(clean);
  } catch (e) { return null; }
};

const aiContext = (extra) => {
  const pri = (typeof priCalc === 'function') ? priCalc().pri : null;
  const roleObj = (typeof ROLES !== 'undefined' && ROLES[S.role]) ? ROLES[S.role] : null;
  return Object.assign({
    studentName: (typeof uname === 'function') ? uname() : 'Student',
    targetRole: roleObj ? roleObj.name : S.role,
    pri,
    atsScore: S.ats ? S.ats.overall : null,
  }, extra || {});
};

async function aiText(system, msgs, mode, extraCtx) {
  const c = aiCfg();
  const useMode = mode || 'assistant';
  // Trim history aggressively client-side to save tokens
  const trimmedMsgs = (Array.isArray(msgs) ? msgs : []).slice(-6).map(m => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: String(m.content || '').slice(0, 3500),
  }));

  const cacheKey = CACHEABLE_MODES.has(useMode)
    ? `${useMode}:${extraCtx && extraCtx.targetLang || ''}:${trimmedMsgs.map(m => m.content).join('|').slice(0, 200)}`
    : null;
  if (cacheKey) {
    const cached = _cacheGet(cacheKey);
    if (cached) { _trackUsage(0, true); return cached; }
  }

  if (!_checkClientRate()) {
    toast('Rate limit: max 16 AI calls/min. Wait a few seconds.');
    throw new Error('rate_limited');
  }

  // 1. Prefer Supabase Edge Function (server secret GROQ_API_KEY + model routing + server rate limiting)
  if (typeof sbCallEdge === 'function' && (typeof sbActive === 'function' ? sbActive() : !!S.sbSession)) {
    try {
      const headers = {};
      if (c.key) {
        headers['x-ai-key'] = c.key;
        headers['x-ai-provider'] = c.provider || 'groq';
      }
      if (c.model) headers['x-groq-model'] = c.model;
      const res = await sbCallEdge('ai-chat', {
        mode: useMode,
        messages: trimmedMsgs,
        system: system || undefined,
        context: aiContext(extraCtx),
      }, headers);
      if (res && typeof res.text === 'string' && res.text.trim()) {
        _trackUsage(res.usage && res.usage.total_tokens || 0, false);
        if (cacheKey) _cacheSet(cacheKey, res.text, useMode === 'company_prep' ? 86400_000 : 3600_000);
        return res.text;
      }
    } catch (e) {
      if (e && e.code === 'RATE_LIMITED') { toast(e.message || 'Rate limit reached'); throw e; }
      console.warn('ai-chat edge failed, falling back', e);
      if (!c.key) throw new Error('nokey');
    }
  }

  // 2. Direct browser fallback if user saved their own key in Profile
  if (!c.key) throw new Error('nokey');
  const provider = (c.provider || 'groq').toLowerCase();
  if (provider === 'groq') {
    const model = c.model || ((useMode === 'translate' || useMode === 'voice_turn' || useMode === 'code_hint' || useMode === 'gd') ? 'llama-3.1-8b-instant' : 'llama-3.3-70b-versatile');
    const maxTok = useMode === 'quiz_gen' ? 2600 : useMode === 'apt_gen' ? 950 : 650;
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + c.key },
      body: JSON.stringify({
        model, max_tokens: maxTok,
        messages: [{ role: 'system', content: system || 'You are a concise engineering placement mentor.' }, ...trimmedMsgs],
      }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error((j.error && j.error.message) || r.status);
    const out = (j.choices && j.choices[0] && j.choices[0].message.content) || '';
    _trackUsage(j.usage && j.usage.total_tokens || 0, false);
    if (cacheKey && out) _cacheSet(cacheKey, out, useMode === 'company_prep' ? 86400_000 : 3600_000);
    return out;
  }
  if (provider === 'gemini') {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(c.key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system || 'You are a concise placement mentor.' }] },
        contents: trimmedMsgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error((j.error && j.error.message) || r.status);
    const out = (j.candidates && j.candidates[0] && j.candidates[0].content.parts.map(p => p.text || '').join('')) || '';
    _trackUsage(0, false);
    return out;
  }
  if (provider === 'openai') {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + c.key },
      body: JSON.stringify({ model: 'gpt-4o-mini', max_tokens: 650, messages: [{ role: 'system', content: system || 'You are a concise placement mentor.' }, ...trimmedMsgs] }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error((j.error && j.error.message) || r.status);
    _trackUsage(j.usage && j.usage.total_tokens || 0, false);
    return (j.choices && j.choices[0] && j.choices[0].message.content) || '';
  }
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': c.key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 800, system, messages: trimmedMsgs }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error((j.error && j.error.message) || r.status);
  _trackUsage(0, false);
  return j.content.map(x => x.text || '').join('');
}

async function aiTranscribeBlob(blob, lang) {
  if (!_checkClientRate()) { toast('Rate limit reached. Wait a few seconds.'); throw new Error('rate_limited'); }
  const c = aiCfg();
  const fd = new FormData();
  fd.append('file', blob, 'speech.webm');
  if (lang) fd.append('language', lang);
  if (typeof SUPABASE_URL === 'string' && SUPABASE_URL && (typeof sbActive === 'function' ? sbActive() : !!S.sbSession)) {
    const headers = {};
    if (S.sbSession && S.sbSession.access_token) headers.Authorization = 'Bearer ' + S.sbSession.access_token;
    else if (typeof SUPABASE_ANON_KEY === 'string' && SUPABASE_ANON_KEY) headers.apikey = SUPABASE_ANON_KEY;
    if (c.key && (c.provider || 'groq') === 'groq') headers['x-ai-key'] = c.key;
    const res = await fetch(`${SUPABASE_URL}/functions/v1/ai-transcribe`, { method: 'POST', headers, body: fd });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || j.message || 'Transcription failed');
    return j.text || '';
  }
  if (c.key && (c.provider || 'groq') === 'groq') {
    fd.append('model', 'whisper-large-v3-turbo');
    const res = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + c.key },
      body: fd,
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error((j.error && j.error.message) || 'Transcription failed');
    return j.text || '';
  }
  throw new Error('NO_TRANSCRIBE_KEY');
}

const fmtAI = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
const plain = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();

function _typewrite(el, html, speedMs) {
  if (!el) return;
  const parts = String(html || '').match(/(<[^>]+>|[^<\s]+|\s+)/g) || [];
  let i = 0, out = '';
  el.classList.add('typing-cur');
  const tick = () => {
    if (i >= parts.length) { el.innerHTML = html; el.classList.remove('typing-cur'); return; }
    // Append a few tokens per frame for crisp, readable streaming
    const step = 2;
    for (let k = 0; k < step && i < parts.length; k++, i++) out += parts[i];
    el.innerHTML = out;
    const msgs = document.getElementById('msgs');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
    setTimeout(tick, speedMs || 18);
  };
  tick();
}

function ask(q) {
  if (!q.trim()) return;
  S.chat.push({ h: esc(q) });
  if (typeof sbSaveChat === 'function') sbSaveChat('user', q);
  S.typing = true;
  render();
  const hist = S.chat.slice(-6).map(m => ({ role: m.b ? 'assistant' : 'user', content: plain(m.h) }));
  while (hist.length && hist[0].role !== 'user') hist.shift();
  aiText('', hist, 'assistant')
    .then(txt => ({ raw: txt, h: fmtAI(txt) }))
    .catch(e => {
      if (e && e.message === 'rate_limited') return { raw: 'Rate limited', h: 'Rate limit reached (16 calls/min). Please pause a moment.' };
      const hit = KB.find(k => k.k.test(q));
      const ans = hit
        ? hit.a
        : 'To unlock live answers powered by Groq, ensure <code>GROQ_API_KEY</code> is set in Supabase Edge Function secrets, or add your own key in <a data-go="profile" style="color:var(--primary);cursor:pointer;font-weight:700">Profile → Settings</a>.';
      return { raw: plain(ans), h: ans };
    })
    .then(({ raw, h }) => {
      S.typing = false;
      S.chat.push({ b: 1, h, stream: true });
      if (typeof sbSaveChat === 'function') sbSaveChat('assistant', raw);
      if (S.route === 'assistant') {
        render();
        const nodes = document.querySelectorAll('#msgs .m.b');
        const last = nodes[nodes.length - 1];
        if (last) {
          S.chat[S.chat.length - 1].stream = false;
          _typewrite(last, h, 20);
        }
      }
    });
}

let _VOICES = [];
function _loadVoices() {
  try { _VOICES = speechSynthesis.getVoices() || []; } catch (e) { _VOICES = []; }
}
if (typeof speechSynthesis !== 'undefined') {
  _loadVoices();
  try { speechSynthesis.addEventListener('voiceschanged', _loadVoices); } catch (e) {}
}
function bestVoices(langPrefix) {
  if (!_VOICES.length) _loadVoices();
  const full = String(langPrefix || 'en-GB').toLowerCase();
  const lp = full.split('-')[0];
  const score = v => {
    const n = (v.name || '').toLowerCase();
    const vl = (v.lang || '').toLowerCase();
    let s = 0;
    if (vl === full) s += 70;
    else if (vl.startsWith(lp)) s += 45;
    if (full === 'en-gb' && (vl.startsWith('en-gb') || /uk|british/.test(n))) s += 40;
    if (/natural|neural|online/.test(n)) s += 45;
    if (/google/.test(n)) s += 30;
    if (/sonia|libby|ryan|serena|daniel|kate|martha|pallavi|valluvar|aria|jenny|samantha|enhanced|premium/.test(n)) s += 25;
    if (/microsoft (david|zira|mark)/.test(n)) s -= 20;
    if (!v.localService) s += 8;
    return s;
  };
  return [..._VOICES].sort((a, b) => score(b) - score(a));
}
function getSavedVoiceName() { try { return localStorage.getItem('sl_voice_name') || ''; } catch (e) { return ''; } }
function setSavedVoiceName(n) { try { localStorage.setItem('sl_voice_name', n || ''); } catch (e) {} }

let _speakTimer = null, _speakGen = 0;
function _speakChunks(text, max) {
  const cap = max || 185;
  const parts = String(text || '').match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  const out = []; let cur = '';
  parts.forEach(p => {
    p = String(p).trim(); if (!p) return;
    if ((cur + ' ' + p).trim().length > cap) { if (cur) out.push(cur); cur = p; }
    else cur = (cur ? cur + ' ' : '') + p;
  });
  if (cur) out.push(cur);
  return out.flatMap(x => x.length > cap ? (x.match(new RegExp('.{1,' + cap + '}(\\s|$)', 'g')) || [x]) : [x]);
}
const speak = (t, lang, onEnd, rate) => {
  try {
    if (typeof speechSynthesis === 'undefined') { if (onEnd) onEnd(); return; }
    clearTimeout(_speakTimer);
    speechSynthesis.cancel();
    if (speechSynthesis.paused) speechSynthesis.resume();
    const gen = ++_speakGen;
    const text = plain(t).replace(/\s+/g, ' ').trim();
    if (!text) { if (onEnd) onEnd(); return; }
    const desired = lang || 'en-IN';
    const spd = clamp(Number(rate) || 0.96, 0.6, 2.5);
    const saved = getSavedVoiceName();
    const ranked = bestVoices(desired);
    const chosen = (saved && ranked.find(v => v.name === saved)) || ranked.find(v => v.localService) || ranked[0];
    const make = s => {
      const u = new SpeechSynthesisUtterance(s);
      u.lang = desired;
      if (chosen) { u.voice = chosen; u.lang = chosen.lang || desired; }
      u.rate = spd; u.pitch = 1.0; u.volume = 1.0;
      return u;
    };
    const parts = _speakChunks(text);
    // Call speak() synchronously inside the user gesture so browsers never block audio
    parts.forEach((p, i) => {
      const u = make(p);
      const last = i === parts.length - 1;
      if (last && onEnd) u.onend = () => { if (gen === _speakGen) onEnd(); };
      u.onerror = () => {
        if (gen !== _speakGen) return;
        if (u.voice) {
          const fb = make(p); fb.voice = null;
          if (last && onEnd) fb.onend = onEnd;
          speechSynthesis.speak(fb);
        } else if (last && onEnd) onEnd();
      };
      speechSynthesis.speak(u);
    });
  } catch (e) { if (onEnd) onEnd(); }
};

let REC = null, MR = null, CH = [];
async function toggleMic(id, btn) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (REC) { REC.stop(); return; }
  const el = document.getElementById(id), base = el && el.value ? el.value + ' ' : '';
  if (!SR) { toast('Voice input works best in Chrome or Edge'); return; }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    CH = [];
    MR = new MediaRecorder(st);
    MR.ondataavailable = e => CH.push(e.data);
    MR.onstop = () => {
      st.getTracks().forEach(x => x.stop());
      S.lastAudio = URL.createObjectURL(new Blob(CH, { type: 'audio/webm' }));
    };
    MR.start();
  } catch (e) { toast('Allow microphone access to record'); return; }
  REC = new SR();
  REC.lang = 'en-IN';
  REC.interimResults = true;
  REC.continuous = true;
  REC.onresult = ev => { let t = ''; for (const r of ev.results) t += r[0].transcript; if (el) el.value = base + t; };
  REC.onend = () => {
    REC = null;
    if (MR && MR.state !== 'inactive') MR.stop();
    if (btn) btn.classList.remove('rec');
    toast('Recording stopped. Edit the text if needed, then send.');
  };
  REC.start();
  if (btn) btn.classList.add('rec');
  toast('Listening… press the mic again to stop');
}
document.addEventListener('click', e => { const t = e.target.closest('[data-act="mic"]'); if (t) toggleMic(t.dataset.t, t); });
