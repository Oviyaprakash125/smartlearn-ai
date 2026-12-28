/* ===== MODULE 2: IRT (2PL) / CAT + ELO ADAPTIVE QUIZ ENGINE ===== */
const IRT_PARAM={1:{b:-1.0,a:1.0},2:{b:0.0,a:1.2},3:{b:1.1,a:1.4}};
function irtP(theta,d){const p=IRT_PARAM[d]||IRT_PARAM[2];return 1/(1+Math.exp(-p.a*(theta-p.b)));}
function irtInfo(theta,d){const p=IRT_PARAM[d]||IRT_PARAM[2],pr=irtP(theta,d);return p.a*p.a*pr*(1-pr);}
function updateIRT(theta,d,ok,infoSum){
  const p=IRT_PARAM[d]||IRT_PARAM[2],pr=irtP(theta,d);
  const grad=p.a*((ok?1:0)-pr);
  const info=Math.max(0.15,irtInfo(theta,d));
  const nextInfo=infoSum+info;
  // Bounded damped Newton-Raphson step for stable CAT ability estimation
  const nextTheta=clamp(theta+grad/Math.max(1.2,nextInfo*0.55),-3,3);
  return {theta:nextTheta,infoSum:nextInfo,se:Math.round((1/Math.sqrt(Math.max(0.5,nextInfo)))*100)/100};
}
function startQuiz(){
  const b=curBank();
  S.quiz={n:0,total:Math.min(15,b.length),level:2,theta:1000,irt:0,infoSum:0.6,se:1.29,used:[],cur:null,answers:[],t0:Date.now(),picked:null,course:curCourse().n};
  S.result=null;S.review=false;pickQ();
}
function pickQ(){
  const q=S.quiz;
  const pool=curBank().filter(b=>!q.used.includes(b.id));
  if(!pool.length)return;
  // Maximum Fisher Information CAT item selection
  let best=pool[0],bestI=-1;
  for(const item of pool){
    const info=irtInfo(q.irt,item.d)+(item.d===q.level?0.03:0)+Math.random()*0.015;
    if(info>bestI){bestI=info;best=item;}
  }
  q.cur=best;q.level=best.d;q.used.push(best.id);
}
function ensureResult(){
  if(S.result)return;
  if(S.quiz&&S.quiz.answers.length>=S.quiz.total){finishQuiz();return;}
  /* No fabricated result: P.result renders a "take a quiz first" screen when S.result is null. */
}
function friendlyAuthError(err){
  const m=String((err&&err.message)||err||'');
  if(/not confirmed|email.*confirm/i.test(m))return 'Please confirm your email first (check your inbox for the link), then log in.';
  if(/invalid login credentials/i.test(m))return 'Invalid email or password.';
  if(/already registered|already exists/i.test(m))return 'This email is already registered. Login instead.';
  if(/password.*6|at least 6/i.test(m))return 'Password must be at least 6 characters.';
  if(/rate limit|too many/i.test(m))return 'Too many attempts. Wait a minute and try again.';
  return m||'Authentication failed. Please try again.';
}
function templateResumeFor(u){
  const nm=(u&&u.name)||'Student';
  return SAMPLE_RESUME.replace(/Sonika Sharma/g,nm).replace(/sonikasharma@gmail\.com/g,(u&&u.email)||'').replace(/linkedin\.com\/in\/sonikasharma/g,'linkedin.com/in/'+nm.toLowerCase().replace(/[^a-z0-9]+/g,''));
}
async function extractResumeText(file){
  const name=(file.name||'').toLowerCase();
  if(name.endsWith('.txt'))return await file.text();
  if(name.endsWith('.pdf')){
    if(!window.pdfjsLib)throw new Error('PDF library failed to load. Check your connection, or paste the resume text manually.');
    pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;
    const pages=[];
    for(let i=1;i<=pdf.numPages;i++){const pg=await pdf.getPage(i);const tc=await pg.getTextContent();pages.push(tc.items.map(it=>it.str).join(' '));}
    const t=pages.join('\n').trim();
    if(!t)throw new Error('No selectable text found in this PDF (it may be a scanned image). Paste the text manually below.');
    return t;
  }
  if(name.endsWith('.docx')){
    if(!window.mammoth)throw new Error('Word library failed to load. Check your connection, or paste the resume text manually.');
    const r=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});
    if(!r.value||!r.value.trim())throw new Error('No text found in this document. Paste the resume text manually below.');
    return r.value;
  }
  if(name.endsWith('.doc'))throw new Error('Legacy .doc files are not supported. Save as .docx or .pdf, or paste the text manually.');
  throw new Error('Unsupported file type. Use PDF, DOCX or TXT.');
}
async function analyzeAndSave(text){
  S.text=text;
  const roleSel=document.getElementById('role');if(roleSel)S.role=roleSel.value;
  if(!String(S.text||'').trim()){S.ats=emptyAts(S.role);render();toast('Paste or upload resume text first.');return;}
  let savedByEdge=false;
  if(typeof sbActive==='function'&&sbActive()&&typeof sbCallEdge==='function'){
    try{
      const role=ROLES[S.role]||ROLES.se;
      S.ats=await sbCallEdge('ats-analyze',{text:S.text,roleId:S.role,roleName:role.name,keywords:role.kw});
      savedByEdge=true;
      if(typeof sbSaveProfile==='function')sbSaveProfile();
    }catch(e){console.warn('ats-analyze edge failed, using local scoring',e);}
  }
  if(!savedByEdge)S.ats=analyze(S.text,S.role);
  if(typeof sbSaveResume==='function')sbSaveResume(false).then(rid=>{if(!savedByEdge&&typeof sbSaveAtsReport==='function')sbSaveAtsReport(S.ats,rid);});
  render();toast('ATS score updated: '+S.ats.overall+'/100');
}
function doSearch(q){
  q=String(q||'').trim().toLowerCase();if(!q)return;
  const hits=[];
  COURSES.forEach(c=>{
    if((c.n+' '+c.d).toLowerCase().includes(q))hits.push({t:c.n,s:'Course',go:'course',cid:c.id});
    (LESSONS_BY[c.id]||[]).forEach((l,i)=>{if(l.t.toLowerCase().includes(q))hits.push({t:l.t,s:c.n+' · Lesson '+(i+1),go:'lecture',cid:c.id,i});});
  });
  MENU.filter(m=>m[0]!=='G').forEach(m=>{if(m[2].toLowerCase().includes(q))hits.push({t:m[2],s:'Page',go:m[0]});});
  PROBS_FOR_SEARCH().forEach(p=>{if(p.t.toLowerCase().includes(q))hits.push({t:p.t,s:'Coding · '+p.lv,go:'coding'});});
  const box=document.getElementById('overlay');
  box.innerHTML=`<div class="modal"><div class="box" style="max-width:460px"><h3 style="font-size:17px;margin-bottom:10px">Results for “${esc(q)}”</h3>${hits.length?hits.slice(0,12).map(h=>`<div class="row" style="padding:9px 0;border-bottom:1px solid var(--border);cursor:pointer" data-go="${h.go}"${h.cid?` data-cid="${h.cid}"`:''}${h.i!=null?` data-i="${h.i}"`:''}><div class="grow"><b class="small">${esc(h.t)}</b><div class="small muted">${esc(h.s)}</div></div><span class="muted">›</span></div>`).join(''):'<p class="muted">No matches. Try a course name, a lesson topic, or “coding”.</p>'}<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn o" data-act="closemodal">Close</button></div></div></div>`;
}
function PROBS_FOR_SEARCH(){try{return (typeof PROBS!=='undefined')?PROBS:[];}catch(e){return[];}}
function finishQuiz(){const q=S.quiz;S.result={score:q.answers.filter(a=>a.ok).length,total:q.total,time:Math.round((Date.now()-q.t0)/1000),answers:q.answers,theta:q.theta,irt:Math.round((q.irt||0)*100)/100,se:q.se||0.8,course:q.course};S.quiz=null;if(typeof sbSaveQuizAttempt==='function')sbSaveQuizAttempt(S.result);}

/* ===== RENDER / ROUTER ===== */
const app=document.getElementById('app');

function startSession(u,isNew){
  S.user=u;resetUserState();
  const fn=(u.name||'Student').split(' ')[0];
  S.chat=[{b:1,h:"Hi "+esc(fn)+". Ask me anything about your courses, coding problems, resume, or placement prep."}];
  toast(isNew?'Account created. Welcome, '+fn+'!':'Welcome back, '+fn+'!');
  go('dashboard');
}
async function doLogin(){
  const em=document.getElementById('em').value.trim().toLowerCase(),pw=document.getElementById('pw').value,er=document.getElementById('lerr');
  if(!em||!pw){er.textContent='Enter your email and password.';return;}
  if(typeof sbSignIn!=='function'||!sb){er.textContent='Supabase is not configured. Run scripts/sync-env.ps1, then serve the app with: python -m http.server 8000';return;}
  er.textContent='Signing in...';
  try{
    const data=await sbSignIn(em,pw);
    const name=(data.user&&data.user.user_metadata&&data.user.user_metadata.full_name)||em.split('@')[0];
    er.textContent='';
    startSession({name,email:em},false);
    await sbLoadUserState();
    if(typeof sbSubscribeNotifications==='function')sbSubscribeNotifications();
  }catch(err){
    er.textContent=friendlyAuthError(err);
  }
}
async function doSignup(){
  const g=id=>document.getElementById(id).value,n=g('sn').trim(),em=g('se').trim().toLowerCase(),pw=g('sp'),pc=g('sc'),er=document.getElementById('serr');
  if(n.length<2){er.textContent='Enter your full name.';return;}
  if(!/^\S+@\S+\.\S+$/.test(em)){er.textContent='Enter a valid email address.';return;}
  if(pw.length<6){er.textContent='Password must be at least 6 characters.';return;}
  if(pw!==pc){er.textContent='Passwords do not match.';return;}
  if(typeof sbSignUp!=='function'||!sb){er.textContent='Supabase is not configured. Run scripts/sync-env.ps1, then serve the app with: python -m http.server 8000';return;}
  er.textContent='Creating account...';
  try{
    const data=await sbSignUp(n,em,pw);
    er.textContent='';
    if(!data.session){toast('Account created! Please check your email to confirm, then log in.');go('login');return;}
    startSession({name:n,email:em},true);
    await sbSaveProfile();
    if(typeof sbSubscribeNotifications==='function')sbSubscribeNotifications();
  }catch(err){
    er.textContent=friendlyAuthError(err);
  }
}
async function doForgot(){
  const emEl=document.getElementById('em'),er=document.getElementById('lerr');
  const em=emEl?emEl.value.trim().toLowerCase():'';
  if(!/^\S+@\S+\.\S+$/.test(em)){er.textContent='Type your email above, then click Forgot Password.';return;}
  if(typeof sbForgotPassword!=='function'){er.textContent='Supabase is not configured.';return;}
  er.textContent='Sending reset email...';
  try{await sbForgotPassword(em);er.textContent='';toast('Password reset email sent to '+em+'. Open it in this browser, then set a new password.');}
  catch(err){er.textContent=friendlyAuthError(err);}
}
async function doResetPw(){
  const pw=document.getElementById('npw').value,pc=document.getElementById('npc').value,er=document.getElementById('rerr');
  if(pw.length<6){er.textContent='Password must be at least 6 characters.';return;}
  if(pw!==pc){er.textContent='Passwords do not match.';return;}
  if(typeof sbUpdatePassword!=='function'){er.textContent='Supabase is not configured.';return;}
  er.textContent='Updating password...';
  try{
    await sbUpdatePassword(pw);
    const sess=await sbGetSession();
    if(sess&&sess.user){startSession({name:(sess.user.user_metadata&&sess.user.user_metadata.full_name)||sess.user.email.split('@')[0],email:sess.user.email},false);await sbLoadUserState();}
    toast('Password updated. You are signed in.');
  }catch(err){er.textContent=friendlyAuthError(err);}
}

function go(r,opts){
  if(!S.user&&!PUBLIC.includes(r)){toast('Please login to continue');r='login';}
  if(opts&&opts.i!=null){S.lec={i:+opts.i,t:0,play:false};}
  if(r==='lecture'&&!opts){S.lec.t=S.lec.t||0;}
  if(r==='quiz'&&S.quiz&&S.quiz.answers.length>=S.quiz.total){finishQuiz();r='result';}
  if(r==='quiz'&&!S.quiz)startQuiz();
  if(r==='quiz'&&S.route!=='quiz'&&S.quiz&&S.quiz.answers.length===0)S.quiz.t0=Date.now();
  document.getElementById('overlay').innerHTML='';
  if(PUBLIC.includes(r)&&S.route!==r){}
  S.route=r;S.review=r==='result'?S.review:false;render();window.scrollTo(0,0);
  try{history.replaceState(null,'','#/'+r)}catch(e){}
}
function render(){
  window.speechSynthesis&&speechSynthesis.cancel();clearInterval(S.timer);clearInterval(S.lt);if(S.lec)S.lec.play=false;
  app.innerHTML=(P[S.route]||P.landing)();
  after();
}
function after(){
  if(S.route==='quiz'){S.timer=setInterval(()=>{const e=document.getElementById('qt');if(e&&S.quiz)e.textContent=fmt((Date.now()-S.quiz.t0)/1000);},1000);}
  if(S.route==='lecture'){lecUpdate();}
  if(S.route==='assistant'){const m=document.getElementById('msgs');if(m)m.scrollTop=m.scrollHeight;}
  if(S.route==='ats'){const f=document.getElementById('rf');if(f)f.onchange=async e=>{const file=e.target.files[0];if(!file)return;S.file=file.name;S.size=Math.max(1,Math.round(file.size/1024))+' KB';S.storagePath=null;toast('Extracting text from '+file.name+'…');
    try{S.text=await extractResumeText(file);}
    catch(err){console.warn(err);toast(err.message||'Could not extract text. Paste the resume text below.');render();return;}
    S.ats=analyze(S.text,S.role);
    if(typeof sbUploadResumeFile==='function'){try{await sbUploadResumeFile(file);}catch(err2){console.warn('Storage upload failed (text still saved)',err2);}}
    if(typeof sbSaveResume==='function')sbSaveResume(false).then(rid=>sbSaveAtsReport(S.ats,rid));
    render();toast('Resume analyzed: '+S.ats.overall+'/100');};}
}
function lessonSecs(L){
  if(!L)return 60;
  if(typeof voiceDuration==='function')return Math.max(60,voiceDuration(L));
  if(!Array.isArray(L.slides))return 60;
  return Math.max(60,L.slides.reduce((sum,s)=>{
    const words=(String(s.h||'')+' '+(s.b||[]).join(' ')).trim().split(/\s+/).filter(Boolean).length;
    const codePause=s.code&&String(s.code).trim()?4:0;
    return sum+Math.max(16,Math.round(words/2.15)+codePause);
  },0));
}
const fmtDur=L=>fmt(lessonSecs(L));
function lecUpdate(){
  const L=curLessons()[S.lec.i];if(!L)return;
  const tot=lessonSecs(L);S.lec.tot=tot;
  if(S.lec.t>=tot){S.lec.t=tot;lessonDone();}
  const seg=(typeof segAt==='function')?segAt(L,S.lec.t):null;
  const sl=seg?seg.slide:Math.min(L.slides.length-1,Math.floor(S.lec.t/Math.max(1,tot)*L.slides.length));
  const sd=L.slides[sl];
  const el=document.getElementById('slide');if(!el)return;
  if(el.dataset.k!==String(sl)){
    el.dataset.k=sl;
    el.classList.remove('slide-anim');void el.offsetWidth;el.classList.add('slide-anim');
    el.innerHTML=`<div><h2>${esc(sd.h)}</h2><ul>${sd.b.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${sd.detail?`<p class="slide-detail">${esc(sd.detail)}</p>`:''}</div>${sd.code?`<pre>${esc(sd.code)}</pre>`:'<div class="slide-empty">Concept overview</div>'}`;
    document.querySelectorAll('#notes li').forEach((li,i)=>li.classList.toggle('on',i===Math.min(sl,L.notes.length-1)||(L.notes.length>L.slides.length&&i===sl*Math.floor(L.notes.length/L.slides.length))));
  }
  const cap=document.getElementById('caption');
  if(cap&&seg){
    const sk=(L._segs||[]).indexOf(seg);
    if(S.lec._seg!==sk){S.lec._seg=sk;cap.textContent=seg.text;}
  }
  const vt=document.getElementById('vt'),vd=document.getElementById('vd'),vp=document.getElementById('vp'),pp=document.getElementById('pp'),sc=document.getElementById('scnt');
  if(vt)vt.textContent=fmt(S.lec.t);
  if(vd)vd.textContent=fmt(tot);
  if(vp)vp.style.width=Math.min(100,S.lec.t/Math.max(1,tot)*100)+'%';
  if(pp)pp.innerHTML=ic(S.lec.play?'pause':'play',18);
  if(sc)sc.textContent=`Slide ${sl+1}/${L.slides.length}`;
}

let _narrateGen=0;
S.lec._taCache=S.lec._taCache||{};
function lecStopAudio(){
  _narrateGen++;
  try{if(typeof speechSynthesis!=='undefined')speechSynthesis.cancel();}catch(e){}
}
function lecPlayFromCurrent(){
  const L=curLessons()[S.lec.i];if(!L)return;
  if(S.lec.t>=S.lec.tot)S.lec.t=0;
  S.lec.play=true;S.lec._paused=false;
  clearInterval(S.lt);
  const seg=typeof segAt==='function'?segAt(L,S.lec.t):null;
  const sk=seg?(L._segs||[]).indexOf(seg):0;
  S.lec._seg=sk;
  narrate(seg||L.slides[0]);
  let last=Date.now();
  S.lt=setInterval(()=>{
    if(!S.lec.play)return;
    const now=Date.now(),dt=(now-last)/1000;last=now;
    const sp=S.lec.speed||1;
    S.lec.t=Math.min(S.lec.tot,S.lec.t+dt*sp);
    if(S.lec.t>=S.lec.tot){
      S.lec.play=false;S.lec._paused=false;clearInterval(S.lt);lecStopAudio();lecUpdate();return;
    }
    const curSeg=typeof segAt==='function'?segAt(L,S.lec.t):null;
    const curSk=curSeg?(L._segs||[]).indexOf(curSeg):-1;
    lecUpdate();
    if(curSeg&&curSk!==S.lec._seg){
      S.lec._seg=curSk;
      narrate(curSeg);
    }
  },250);
  lecUpdate();
}
function lecPause(){
  S.lec.play=false;S.lec._paused=true;
  clearInterval(S.lt);
  lecStopAudio();
  lecUpdate();
}
function lecSeekTo(ratio){
  const L=curLessons()[S.lec.i];if(!L)return;
  const tot=lessonSecs(L);S.lec.tot=tot;
  S.lec.t=Math.max(0,Math.min(tot-0.25,ratio*tot));
  const el=document.getElementById('slide');if(el)el.dataset.k='';
  const seg=typeof segAt==='function'?segAt(L,S.lec.t):null;
  S.lec._seg=seg?(L._segs||[]).indexOf(seg):-1;
  lecUpdate();
  if(S.lec.play){narrate(seg||L.slides[0]);}
}
const narrate=(s,rate)=>{
  const txt=typeof s==='string'?s:(s&&s.text?s.text:((s&&s.h||'')+'. '+((s&&s.b)||[]).join('. ')));
  if(!txt||!txt.trim())return;
  const lang=(S.lec&&S.lec.lang)||'en-GB';
  const spd=S.lec&&S.lec.speed?S.lec.speed*(rate||0.95):0.95;
  const gen=++_narrateGen;
  if(lang==='ta-IN'){
    const cacheKey=S.cid+':'+S.lec.i+':'+(S.lec._seg!=null?S.lec._seg:txt.slice(0,40));
    S.lec._taCache=S.lec._taCache||{};
    const playTa=ta=>{
      if(gen!==_narrateGen||!S.lec.play)return;
      const cap=document.getElementById('caption');if(cap)cap.textContent=ta;
      speak(ta,'ta-IN',null,spd);
    };
    if(S.lec._taCache[cacheKey]){playTa(S.lec._taCache[cacheKey]);return;}
    const cap=document.getElementById('caption');if(cap)cap.textContent='தமிழில் மொழிபெயர்க்கிறது…';
    if(typeof aiText==='function'){
      aiText('',[{role:'user',content:txt}],'translate',{sourceLang:'English',targetLang:'Tamil'})
        .then(ta=>{const out=String(ta||txt).trim();S.lec._taCache[cacheKey]=out;playTa(out);})
        .catch(()=>{playTa(txt);});
      return;
    }
    playTa(txt);return;
  }
  speak(txt,lang,null,spd);
};

/* ===== GUIDE BAR ===== */
function drawGuide(){
  const g=document.getElementById('guide');const idx=STEPS.findIndex(s=>s[0]===S.route);const i=idx<0?-1:idx;
  const prev=i>0?STEPS[i-1][0]:null,next=i>=0&&i<STEPS.length-1?STEPS[i+1][0]:(i<0?'dashboard':null);
  g.innerHTML=`<button data-gd="${prev||''}" ${prev?'':'disabled'} style="${prev?'':'opacity:.4'}">‹ Prev</button><div class="st">${i>=0?`${i+1}/${STEPS.length} · ${STEPS[i][1]}`:''}</div><div class="dots2">${STEPS.map((s,k)=>`<i class="${k===i?'on':''}" data-gd="${s[0]}" title="${s[1]}"></i>`).join('')}</div><button class="n" data-gd="${next||''}" ${next?'':'disabled'} style="${next?'':'opacity:.4'}">Next ›</button>`;
}

/* ===== EVENTS ===== */
/* ask() lives in js/ai.js (powered by Groq via Supabase Edge Function) */
async function generateQuizAI(){
  const c=curCourse();
  S.quizBusy=true;render();
  try{
    const src=typeof courseSrc==='function'?courseSrc(c.id):null;
    const topics=(LESSONS_BY[c.id]||[]).map(l=>l.t).join(', ');
    const txt=await aiText('',[{role:'user',content:`You are a patient placement trainer. Generate 10 fresh adaptive placement MCQs for the course "${c.n}" (${c.d}) following topics: ${topics}. ${src?'Primary reference curriculum: '+src.primary.n+' ('+src.primary.u+').':''} Include a mix of difficulties: d=1 (Easy, 3 questions), d=2 (Medium, 4 questions), d=3 (Hard, 3 questions). Every question must have 4 plausible options and a DETAILED explanation in "e" (2-3 sentences explaining why the correct option is right and why a common distractor is wrong). Return ONLY a JSON array: [{"d":1,"t":"subtopic","q":"question","o":["A","B","C","D"],"a":0,"e":"detailed explanation"}]`}],'quiz_gen');
    const s=txt.indexOf('['),e=txt.lastIndexOf(']');
    if(s>=0&&e>s){
      const arr=JSON.parse(txt.slice(s,e+1));
      if(Array.isArray(arr)&&arr.length>=5){
        BANK_BY[c.id]=arr.map((x,i)=>({id:100+i,d:[1,2,3].includes(+x.d)?+x.d:2,t:String(x.t||c.n),q:String(x.q),o:(x.o||[]).slice(0,4).map(String),a:Math.max(0,Math.min(3,+x.a||0)),e:String(x.e||'')}));
        S.quiz=null;S.result=null;startQuiz();
        toast('Generated '+arr.length+' fresh '+c.n+' questions');
      }else throw new Error('Too few questions');
    }else throw new Error('Invalid JSON');
  }catch(err){
    console.warn('quiz_gen failed',err);
    toast('Configure GROQ_API_KEY in Supabase secrets (or Profile) to generate fresh quizzes.');
  }
  S.quizBusy=false;if(S.route==='quiz')render();
}
async function atsGroqTips(){
  const box=document.getElementById('ats-groq');if(!box)return;
  const txt=(document.getElementById('rtxt')||{}).value||S.text;
  const role=(ROLES[S.role]&&ROLES[S.role].name)||'Software Engineer';
  box.innerHTML='<p class="small muted">Generating tailored resume bullet rewrites via Groq…</p>';
  try{
    const res=await aiText('',[{role:'user',content:`Target Role: ${role}\nMissing Keywords: ${(S.ats&&S.ats.miss||[]).slice(0,8).join(', ')}\n\nResume:\n${txt.slice(0,5000)}`}],'ats');
    const j=parseJSON(res);
    if(j){
      box.innerHTML=`<div class="card" style="background:var(--surface)"><b>Recruiter Summary</b><p class="small" style="margin:4px 0 10px">${esc(j.summary||'')}</p>${Array.isArray(j.rewrites)&&j.rewrites.length?`<b class="small">Bullet Rewrites</b><ul style="padding-left:18px;margin:4px 0 10px">${j.rewrites.map(x=>`<li class="small">${esc(x)}</li>`).join('')}</ul>`:''}${Array.isArray(j.actionItems)&&j.actionItems.length?`<b class="small">Action Items</b><ul style="padding-left:18px;margin:4px 0">${j.actionItems.map(x=>`<li class="small">${esc(x)}</li>`).join('')}</ul>`:''}</div>`;
    }else{
      box.innerHTML=`<div class="card" style="background:var(--surface)"><div class="small">${fmtAI(res)}</div></div>`;
    }
  }catch(err){
    box.innerHTML='<p class="small muted">Configure <code>GROQ_API_KEY</code> in Supabase secrets (or Profile) for Groq rewrite tips.</p>';
  }
}
document.addEventListener('click',e=>{
  const gd=e.target.closest('[data-gd]');if(gd){const r=gd.dataset.gd;if(r)go(r);return;}
  const t=e.target.closest('[data-go],[data-act]');if(!t)return;
  if(t.dataset.go){const r=t.dataset.go;if(t.dataset.cid)S.cid=t.dataset.cid;
    if(r==='soon'||r==='toast'){toast(t.dataset.msg||'This feature is coming soon');return;}
    go(r==='courses'?'courses':r,t.dataset.i!=null?{i:t.dataset.i}:null);return;}
  const a=t.dataset.act,q=S.quiz;
  if(a==='login')doLogin();
  else if(a==='signup')doSignup();
  else if(a==='forgot')doForgot();
  else if(a==='resetpw')doResetPw();
  else if(a==='simreset'){S.sim={code:null,interview:null};render();}
  else if(a==='logout'){if(typeof sbUnsubscribeNotifications==='function')sbUnsubscribeNotifications();if(typeof sbSignOut==='function')sbSignOut();S.user=null;resetUserState();toast('Logged out');go('landing');}
  else if(a==='contact'){const n=document.getElementById('cn').value.trim(),m=document.getElementById('cm').value.trim(),em=document.getElementById('ce').value.trim();const er=document.getElementById('cerr');
    if(!n||!/^\S+@\S+\.\S+$/.test(em)||!m){er.textContent='Enter your name, a valid email and a message.';return;}
    er.textContent='Sending...';
    if(typeof sbSubmitContact==='function'&&sb){sbSubmitContact(n,em,m).then(()=>{toast('Message sent. Thank you, '+n.split(' ')[0]+'!');['cn','ce','cm'].forEach(i=>document.getElementById(i).value='');er.textContent='';}).catch(err=>{console.warn(err);er.textContent='Could not send right now. Please try again in a moment.';});}
    else{er.textContent='Supabase is not configured.';}}
  else if(a==='theme'){const r=document.documentElement;const dark=getComputedStyle(r).getPropertyValue('--bg').trim()==='#0c0f24';r.dataset.theme=dark?'light':'dark';try{localStorage.setItem('sl_theme',r.dataset.theme);}catch(e){}render();}
  else if(a==='goal'){S.goals[+t.dataset.i]=!S.goals[+t.dataset.i];if(typeof sbSaveProfile==='function')sbSaveProfile();render();}
  else if(a==='startquiz'){S.quiz=null;S.result=null;go('quiz');}
  else if(a==='genquiz')generateQuizAI();
  else if(a==='atsgroq')atsGroqTips();
  else if(a==='pick'&&q&&q.picked==null){const i=+t.dataset.i,ok=i===q.cur.a;q.picked=i;q.answers.push({q:q.cur,picked:i,ok,d:q.cur.d});
    const ex=1/(1+Math.pow(10,(DIFF[q.cur.d]-q.theta)/400));q.theta+=32*((ok?1:0)-ex);
    const u=updateIRT(q.irt||0,q.cur.d,ok,q.infoSum||0.6);q.irt=u.theta;q.infoSum=u.infoSum;q.se=u.se;render();}
  else if(a==='nextq'&&q){q.level=clamp(q.level+(q.answers[q.answers.length-1].ok?1:-1),1,3);q.n++;q.picked=null;
    if(q.n>=q.total){finishQuiz();go('result');}else{pickQ();render();}}
  else if(a==='review'){S.review=!S.review;render();}
  else if(a==='play'){if(S.lec.play)lecPause();else lecPlayFromCurrent();}
  else if(a==='prevsl'){const L=curLessons()[S.lec.i],tot=lessonSecs(L),segs=L._segs||[],cur=typeof segAt==='function'?segAt(L,S.lec.t).slide:0,idx=segs.findIndex(s=>s.kind==='slide'&&s.slide===Math.max(0,cur-1));lecSeekTo((idx>=0?segs[idx].start:Math.max(0,S.lec.t-tot/Math.max(1,L.slides.length)))/Math.max(1,tot));}
  else if(a==='nextsl'){const L=curLessons()[S.lec.i],tot=lessonSecs(L),segs=L._segs||[],cur=typeof segAt==='function'?segAt(L,S.lec.t).slide:0,idx=segs.findIndex(s=>s.kind==='slide'&&s.slide===Math.min(L.slides.length-1,cur+1));lecSeekTo((idx>=0?segs[idx].start:Math.min(tot-0.5,S.lec.t+tot/Math.max(1,L.slides.length)))/Math.max(1,tot));}
  else if(a==='seek'){/* handled by pointer drag + click below */}
  else if(a==='notes'){const L=curLessons()[S.lec.i],n=(typeof lessonNotesPlain==='function')?lessonNotesPlain(L,S.cid):L.notes.join('\n');const fb=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([n],{type:'text/plain;charset=utf-8'}));a.download=L.t.replace(/\W+/g,'_')+'_notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('Notes downloaded');};(navigator.clipboard&&navigator.clipboard.writeText(n).then(()=>toast('Detailed notes copied to clipboard'),fb))||fb();}
  else if(a==='ask')ask(t.dataset.q);
  else if(a==='send'){const i=document.getElementById('ci');const v=i.value;i.value='';ask(v);}
  else if(a==='upload'){document.getElementById('rf').click();}
  else if(a==='dlorig'){if(typeof sbDownloadResume==='function')sbDownloadResume();}
  else if(a==='analyze'){analyzeAndSave(document.getElementById('rtxt').value);}
  else if(a==='apply'){const applied=applySuggestions(document.getElementById('rtxt').value,S.ats);analyzeAndSave(applied).then(()=>toast('Suggestions applied. New ATS score: '+S.ats.overall));}
  else if(a==='revised'){showRevised();}
  else if(a==='closemodal'){document.getElementById('overlay').innerHTML='';}
  else if(a==='copyres'){const v=document.getElementById('revtxt').value;(navigator.clipboard&&navigator.clipboard.writeText(v).then(()=>toast('Revised resume copied'),()=>toast('Select the text and copy it manually')))||toast('Select the text and copy it manually');}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'){if(['em','pw'].includes(e.target.id))return doLogin();if(['sn','se','sp','sc'].includes(e.target.id))return doSignup();if(['npw','npc'].includes(e.target.id))return doResetPw();if(e.target.id==='globsearch')return doSearch(e.target.value);}
  if(e.key==='Enter'&&e.target.id==='ci'){const v=e.target.value;e.target.value='';ask(v);}});
document.addEventListener('input',e=>{const s=e.target.dataset&&e.target.dataset.sl;if(s){S.sim=S.sim||{code:null,interview:null};S.sim[s]=+e.target.value;const sv=document.getElementById('sv-'+s);if(sv)sv.textContent=e.target.value;const pn=document.getElementById('pri-num');if(pn)pn.textContent=priCalc(S.sim).pri;}});
document.addEventListener('change',e=>{
  const s=e.target.dataset&&e.target.dataset.sl;if(s)render();
  if(e.target.id==='lec-lang'){
    const wasPlaying=Boolean(S.lec.play);
    S.lec.lang=e.target.value;S.lec._paused=false;
    if(typeof setSavedVoiceName==='function')setSavedVoiceName('');
    lecStopAudio();
    const vs=document.getElementById('lec-voice');
    if(vs&&typeof bestVoices==='function'){
      vs.innerHTML=bestVoices(S.lec.lang).slice(0,12).map(v=>`<option value="${esc(v.name)}">${esc(v.name.replace(/Microsoft |Google |Desktop|Online \(Natural\)/g,'').trim())}</option>`).join('');
    }
    toast(S.lec.lang==='ta-IN'?'Voiceover: தமிழ் (Tamil)':'Voiceover: British English');
    if(wasPlaying)lecPlayFromCurrent();
  }
  if(e.target.id==='lec-speed'){S.lec.speed=parseFloat(e.target.value)||1;if(S.lec.play){const seg=typeof segAt==='function'?segAt(curLessons()[S.lec.i],S.lec.t):null;narrate(seg||curLessons()[S.lec.i].slides[0]);}toast('Speed: '+S.lec.speed+'x');}
  if(e.target.id==='lec-voice'){if(typeof setSavedVoiceName==='function')setSavedVoiceName(e.target.value);if(S.lec.play){const seg=typeof segAt==='function'?segAt(curLessons()[S.lec.i],S.lec.t):null;narrate(seg||curLessons()[S.lec.i].slides[0]);}toast('Voice updated');}
});
// Smooth pointer drag & click scrubbing on the lecture seek bar
let _seeking=false;
document.addEventListener('pointerdown',e=>{
  const bar=e.target.closest&&e.target.closest('#seek');
  if(!bar)return;
  e.preventDefault();
  _seeking=true;bar.setPointerCapture&&bar.setPointerCapture(e.pointerId);
  const r=bar.getBoundingClientRect();lecSeekTo((e.clientX-r.left)/Math.max(1,r.width));
});
document.addEventListener('pointermove',e=>{
  if(!_seeking)return;
  e.preventDefault();
  const bar=document.getElementById('seek');if(!bar)return;
  const r=bar.getBoundingClientRect();lecSeekTo((e.clientX-r.left)/Math.max(1,r.width));
});
document.addEventListener('pointerup',()=>{_seeking=false;});
document.addEventListener('pointercancel',()=>{_seeking=false;});
// Keyboard shortcuts on lecture player: Space = play/pause, Arrows = -5s / +5s
document.addEventListener('keydown',e=>{
  if(S.route!=='lecture')return;
  const tag=(e.target&&e.target.tagName)||'';
  if(['INPUT','TEXTAREA','SELECT','BUTTON'].includes(tag))return;
  if(e.code==='Space'){e.preventDefault();if(S.lec.play)lecPause();else lecPlayFromCurrent();}
  else if(e.key==='ArrowLeft'){e.preventDefault();lecSeekTo(Math.max(0,(S.lec.t-5)/Math.max(1,S.lec.tot||60)));}
  else if(e.key==='ArrowRight'){e.preventDefault();lecSeekTo(Math.min(1,(S.lec.t+5)/Math.max(1,S.lec.tot||60)));}
});
// Auto-hide sidebar scrollbar: only visible while scrolling or hovering
let _sbT=null;
document.addEventListener('scroll',e=>{
  const el=e.target;
  if(el&&el.classList&&el.classList.contains('side')){
    el.classList.add('scrolling');
    clearTimeout(_sbT);
    _sbT=setTimeout(()=>el.classList.remove('scrolling'),900);
  }
},true);
function showRevised(){
  const t=applySuggestions(document.getElementById('rtxt')?document.getElementById('rtxt').value:S.text,S.ats);const r=analyze(t,S.role);
  document.getElementById('overlay').innerHTML=`<div class="modal"><div class="box"><h3 style="font-size:18px;margin-bottom:6px">Revised resume</h3><p class="small muted" style="margin-bottom:10px">Estimated ATS score after changes: <b style="color:var(--green)">${r.overall}/100</b> (was ${S.ats.overall}). Copy the text into your document.</p><textarea class="rt" id="revtxt" style="min-height:260px">${esc(t)}</textarea><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn o" data-act="closemodal">Close</button><button class="btn o" data-act="revdoc">Download Word</button><button class="btn p" data-act="copyres">Copy text</button></div></div></div>`;
}
window.addEventListener('DOMContentLoaded',async()=>{
  if(sb&&sb.auth&&typeof sb.auth.onAuthStateChange==='function'){
    sb.auth.onAuthStateChange((ev,sess)=>{
      S.sbSession=sess||null;S.sbUser=sess?sess.user:null;
      if(ev==='PASSWORD_RECOVERY')go('reset');
      if(ev==='SIGNED_OUT'&&S.user){S.user=null;resetUserState();go('landing');}
    });
  }
  if(typeof sbGetSession==='function'){
    const sess=await sbGetSession();
    if(sess&&sess.user){
      const em=sess.user.email||'';
      const name=(sess.user.user_metadata&&sess.user.user_metadata.full_name)||em.split('@')[0]||'Student';
      startSession({name,email:em},false);
      await sbLoadUserState();
      if(typeof sbSubscribeNotifications==='function')sbSubscribeNotifications();
      const h=(location.hash||'').replace('#/','');
      if(h==='reset'){go('reset');return;}
      if(P[h]&&!PUBLIC.includes(h))go(h);
      return;
    }
  }
  const h=(location.hash||'').replace('#/','');go(P[h]?h:'landing');
});
if(document.readyState!=='loading'&&!app.innerHTML){const h=(location.hash||'').replace('#/','');go(P[h]?h:'landing');}