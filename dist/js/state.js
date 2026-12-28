/* ===== STATE ===== */
try{const th=localStorage.getItem('sl_theme');if(th==='dark'||th==='light')document.documentElement.dataset.theme=th;}catch(e){}
const uname=()=>(S.user&&S.user.name)||'Student';
const first=()=>esc(uname().split(' ')[0]);
const slug=()=>uname().toLowerCase().replace(/[^a-z0-9]+/g,'');
const PUBLIC=['landing','login','signup','reset','pcourses','about','contact','sources'];
const WELCOME_NOTES=[];
const emptyAts=(roleId)=>{
  const role=(typeof ROLES!=='undefined'&&ROLES[roleId])?ROLES[roleId]:{name:'Software Engineer · Infosys',kw:[]};
  return {
    overall:0,
    parts:{'Contact Information':0,'Skills Section':0,'Projects':0,'Experience':0,'Education':0,'Formatting':0,'Keywords':0},
    hits:[],miss:role.kw||[],
    job:{overall:0,skills:0,experience:0,education:0,semantic:0,tfidf:0},
    sug:['Upload your PDF, DOCX, or TXT resume to calculate your ATS score.'],
    words:0,gh:false,role,
    similarity:{semantic:0,tfidf:0,rule:0,fused:0}
  };
};
const S={cid:'java',user:null,route:'landing',ats:null,role:'se',text:'',file:'No resume uploaded',size:'—',
  quiz:null,result:null,goals:[false,false,false,false],lec:{i:0,t:0,play:false},
  chat:[],st:{},done:{},ap:{},cs:{},cc:{},gd:{score:0},notes:[],unread:0,
  iv:null,gdr:null,aptT:'Percentages',aptA:[],aptD:false,sim:{code:null,interview:null},rb:null,storagePath:null,lastAudio:null,
  voiceLog:[],voiceMode:'interpreter',voiceSrc:'en-IN',voiceTgt:'hi-IN',voiceAutoSpeak:true,voiceBusy:false,
  sbUser:null,sbSession:null,
  pri:{code:0,interview:0},timer:null,lt:null,review:false,revised:null};
S.ats=emptyAts(S.role);

/* Clear every user-scoped value (called on login/logout and auth-state changes) */
function resetUserState(){
  S.st={};S.done={};S.ap={};S.cs={};S.cc={};S.gd={score:0};
  S.notes=[];S.unread=0;S.iv=null;S.gdr=null;
  S.aptA=[];S.aptD=false;S.aptT='Percentages';S.sim={code:null,interview:null};
  S.role='se';S.goals=[false,false,false,false];S.quiz=null;S.result=null;S.review=false;
  S.text='';S.file='No resume uploaded';S.size='—';S.ats=emptyAts('se');
  S.rb=null;S.storagePath=null;S.lastAudio=null;S.chat=[];S.voiceLog=[];
  S.codeHist=[];S.aptHist=[];
  S.pri={code:0,interview:0};
  COURSES.forEach(c=>{c.p=0;});
}

const IC={
 home:'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7"/><path d="M12 17h.01"/>',
 bot:'<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4"/>',
 out:'<path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M16 8l4 4-4 4M20 12H9"/>',
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',pause:'<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
 bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 check:'<path d="M5 12l5 5 9-10"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
 star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.2 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 note:'<path d="M5 3h11l4 4v14H5z"/><path d="M9 11h7M9 15h7"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'
};
const ic=(n,s)=>`<svg class="i" viewBox="0 0 24 24"${s?` style="width:${s}px;height:${s}px"`:''}>${IC[n]||''}</svg>`;
const logo=()=>`<div class="logo"><div class="mk">${ic('cap',18)}</div><div>SmartLearn<small>Placement Prep Platform</small></div></div>`;
const cLogo=(c,sz)=>{
  const s=sz||40;
  const img=c.logo?`<img src="${c.logo}" data-fb="${c.logoFb||''}" alt="${esc(c.n)}" loading="lazy" onerror="if(this.dataset.fb&&this.src!==this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb='';}else{this.style.display='none';this.nextElementSibling.style.display='grid';}">`:'';
  return `<div class="cicon cicon-img" style="width:${s}px;height:${s}px;margin:0;flex:none">${img}<span class="cicon-fb" style="display:${c.logo?'none':'grid'}">${c.s}</span></div>`;
};
const brandLogo=(domain,name,sz)=>`<div class="clogo" style="width:${sz||40}px;height:${sz||40}px"><img src="https://www.google.com/s2/favicons?domain=${domain}&sz=128" data-fb="https://logo.clearbit.com/${domain}" alt="${esc(name)}" loading="lazy" onerror="if(this.dataset.fb&&this.src!==this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb='';}else{this.parentElement.textContent='${esc((name||'C').slice(0,2).toUpperCase())}';this.parentElement.classList.add('clogo-fb');}"></div>`;

const STEPS=[['landing','Landing Page'],['login','Student Login'],['dashboard','Student Dashboard'],['course','Course Page'],['lecture','Video Lecture + Notes'],['quiz','Adaptive Quiz'],['result','Quiz Result'],['assistant','Study Assistant'],['builder','Resume Builder'],['ats','ATS Resume Checker'],['jobs','Job Match'],['coding','Coding Practice'],['interview','Mock Interview'],['pri','Placement Readiness (PRI)']];

/* ===== HELPERS ===== */
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200);}
const pct=(n,of)=>Math.round(n/of*100);
const colorFor=v=>v>=75?'c-g':v>=50?'c-a':'c-r';
const bar=(v,c)=>`<div class="bar"><i class="${c||colorFor(v)}" style="width:${v}%"></i></div>`;
function ring(v,size,sw,col){const r=(size-sw)/2,c=2*Math.PI*r;return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--border)" stroke-width="${sw}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c*v/100} ${c}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`;}
function gauge(v,col){const r=70,c=Math.PI*r;return `<svg width="190" height="110" viewBox="0 0 190 110"><path d="M25 95 A70 70 0 0 1 165 95" fill="none" stroke="var(--border)" stroke-width="14" stroke-linecap="round"/><path d="M25 95 A70 70 0 0 1 165 95" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c*v/100} ${c}"/></svg>`;}
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
function weakList(){
  /* Real attempts only: latest quiz topics + aptitude topics. Empty until the student attempts something. */
  const l=[];
  if(S.result&&Array.isArray(S.result.answers)){const m={};S.result.answers.forEach(a=>{if(!a.q||!a.q.t)return;m[a.q.t]=m[a.q.t]||{s:0,of:0};m[a.q.t].of++;if(a.ok)m[a.q.t].s++;});
    Object.entries(m).forEach(([t,v])=>l.push({t:t+' ('+(S.result.course||'Quiz')+')',s:v.s,of:v.of}));}
  Object.entries(S.ap||{}).forEach(([t,pct])=>{if(pct<100)l.push({t,s:pct,of:100});});
  return l.sort((a,b)=>a.s/a.of-b.s/b.of);
}
function priCalc(ov){
  const test=S.result?clamp(Math.round(55+(S.result.theta-850)/3.0),0,100):0;
  const code=(ov&&typeof ov.code==='number')?ov.code:S.pri.code;
  const interview=(ov&&typeof ov.interview==='number')?ov.interview:S.pri.interview;
  const c={ats:S.ats?S.ats.overall:0,test,code,interview};
  const w={ats:.30,test:.25,code:.25,interview:.20};
  const pri=Math.round(c.ats*w.ats+c.test*w.test+c.code*w.code+c.interview*w.interview);
  return {c,w,pri};
}

/* ===== NAV ===== */
const MENU=[['dashboard','home','Dashboard'],['G','LEARN'],['course','book','My Courses'],['quiz','help','Quizzes'],['assistant','bot','Study Assistant'],['G','PLACEMENT PREP'],['builder','note','Resume Builder'],['ats','file','ATS Checker'],['jobs','brief','Job Match'],['aptitude','help','Aptitude Practice'],['coding','code','Coding Practice'],['gd','users','GD Practice'],['interview','mic','Mock Interview'],['company','brief','Company Prep'],['G','ANALYTICS'],['pri','target','Placement Readiness']];
function shell(route,body,title){
  const nav=MENU.map(m=>m[0]==='G'?`<div class="grp">${m[1]}</div>`:`<a class="${m[0]===route||(m[0]==='courses'&&['course','lecture'].includes(route))?'on':''} ${m[0]==='soon'?'soon':''}" data-go="${m[0]}">${ic(m[1])}${m[2]}</a>`).join('');
  return `<div class="shell"><aside class="side">${logo()}${nav}<a data-act="logout" style="margin-top:8px">${ic('out')}Logout</a>
  </aside>
  <div class="main"><header class="top"><div class="search">${ic('search')}<input id="globsearch" placeholder="Search courses, lessons, practice... (Enter)" aria-label="Search"></div><div class="grow"></div>
    <button class="ibtn" data-act="theme" aria-label="Toggle theme" title="Toggle theme" style="width:36px;height:36px">${ic('sun',18)}</button>
    <button class="ibtn" data-act="bell" aria-label="Notifications" style="position:relative;width:36px;height:36px">${ic('bell',18)}${S.unread?`<b class="badge-dot">${S.unread}</b>`:''}</button>
  <div class="row" data-go="profile" style="cursor:pointer" title="Edit profile"><div class="av">${esc(uname()[0].toUpperCase())}</div><div><b>${esc(uname())}</b><div class="small muted">Student</div></div></div></header>
  <div class="page">${body}</div></div></div>`;
}