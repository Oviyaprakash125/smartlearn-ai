const P={};

const pubNav=(on)=>`<div class="land-nav"><span data-go="landing" class="logo-wrap" style="cursor:pointer">${logo()}</span><nav>${[['landing','Home'],['pcourses','Courses'],['about','About'],['contact','Contact']].map(n=>`<a class="${n[0]===on?'on':''}" data-go="${n[0]}">${n[1]}</a>`).join('')}</nav><button class="btn o sm" data-act="theme" aria-label="Toggle theme" title="Toggle theme">${ic('sun',16)}</button>${S.user?`<button class="btn p sm" data-go="dashboard">Go to Dashboard</button><button class="btn o sm" data-act="logout">Logout</button>`:`<button class="btn o sm" data-go="login">Login</button><button class="btn p sm" data-go="signup">Sign Up</button>`}</div>`;

P.pcourses=()=>`<div>${pubNav('pcourses')}<div class="pub"><h1>Explore Courses</h1><p class="muted" style="margin-bottom:8px">Learn each subject like a dedicated course from its primary open-source website — detailed narrated video lectures (minimum 1 minute each), long website-sourced notes, worked examples and adaptive quizzes.</p>
<div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:22px"><span class="chip p">${COURSES.length} complete courses</span><span class="chip g">${COURSES.reduce((a,c)=>a+(LESSONS_BY[c.id]||[]).length,0)} narrated lessons · ≥ 1:00 each</span><span class="chip b">Official docs + freeCodeCamp + MDN + Khan Academy + GeeksforGeeks</span></div>
<div class="cgrid">${COURSES.map(c=>{const cs=typeof courseSrc==='function'?courseSrc(c.id):null;return `<div class="card">${cLogo(c)}<b style="font-size:16px">${c.n}</b><p class="small muted" style="margin:6px 0 10px">${c.d}</p>${cs?`<div class="src-mini"><span class="small muted">Primary source</span><a href="${esc(cs.primary.u)}" target="_blank" rel="noopener noreferrer">${esc(cs.primary.n)} ↗</a></div>`:''}<div class="row small muted" style="margin:10px 0 14px"><span>${(LESSONS_BY[c.id]||[]).length} lessons</span><span>·</span><span>≥ 1 min video each</span></div>
<div class="row" style="gap:8px"><button class="btn p sm grow" data-go="sources" data-cid="${c.id}">Course guide</button><button class="btn o sm grow" data-go="${S.user?'course':'login'}" data-cid="${c.id}">${S.user?'Open course':'Login to enroll'}</button></div></div>`;}).join('')}</div></div></div>`;

P.about=()=>`<div>${pubNav('about')}<div class="pub"><h1>About SmartLearn</h1><p class="muted" style="max-width:720px;margin-bottom:22px">SmartLearn is a full-stack placement preparation platform uniting algorithmic ATS resume scoring, Sphere Engine coding practice, adaptive quizzes, real-time voice interpretation, and mock interviews under one Placement Readiness Index (PRI).</p>
<div class="modgrid" style="margin-bottom:26px">${[['ATS Engine','Structured resume parsing, section scoring, keyword gap analysis, and metric-driven rewrites.'],['Adaptive Quizzes','Elo-rated CAT-style assessment with live Groq-generated questions for any subject.'],['Sphere Engine Lab','Medium-level SPOJ classic problems in Python, Java, C++, C, and JS with complexity review.'],['Voice Interpreter','Real-time Web Speech + Whisper transcription and multilingual spoken interpretation.']].map(m=>`<div class="card"><b>${m[0]}</b><p class="small muted" style="margin-top:6px">${m[1]}</p></div>`).join('')}</div>
<div class="card"><h3>Full-Stack Architecture</h3><p class="small muted">Backed by Supabase Auth, Postgres with Row-Level Security, Storage, Realtime notifications, and Edge Functions powered by Groq Llama 3.3 70B, Llama 3.1 8B Instant, and Whisper Large v3 Turbo.</p></div></div></div>`;

P.contact=()=>`<div>${pubNav('contact')}<div class="pub" style="max-width:640px"><h1>Contact us</h1><p class="muted">Questions about the platform? Send us a message.</p><div class="card fld" style="margin-top:18px"><label for="cn">Name</label><input id="cn"><label for="ce">Email</label><input id="ce" type="email"><label for="cm">Message</label><textarea id="cm" rows="5"></textarea><div class="err" id="cerr"></div><button class="btn p" style="width:100%" data-act="contact">Send message</button></div></div></div>`;

P.signup=()=>`<div class="login-wrap"><div class="login"><div class="l"><div style="width:84px;height:84px;border-radius:22px;background:rgba(255,255,255,.18);display:grid;place-items:center">${ic('cap',46)}</div><h2 style="font-size:26px">Join SmartLearn</h2><p style="opacity:.85">Create your account to start learning and track your placement readiness.</p></div>
<div class="r fld"><h2 style="font-size:24px;text-align:center">Sign Up</h2><label for="sn">Full name</label><input id="sn" autocomplete="name"><label for="se">Email</label><input id="se" type="email" autocomplete="email"><label for="sp">Password (min 6 characters)</label><input id="sp" type="password" autocomplete="new-password"><label for="sc">Confirm password</label><input id="sc" type="password" autocomplete="new-password"><div class="err" id="serr"></div>
<button class="btn p" style="width:100%" data-act="signup">Create account</button><p class="small muted" style="text-align:center;margin-top:14px">Already have an account? <a style="color:var(--primary);font-weight:600;cursor:pointer" data-go="login">Login</a></p><p class="small" style="text-align:center;margin-top:6px"><a style="color:var(--muted);cursor:pointer" data-go="landing">‹ Back to home</a></p></div></div></div>`;

P.landing=()=>`<div>${pubNav('landing')}
<section class="hero"><div><h1>Industry-Ready<br>Placement <b>Platform</b></h1><p>Full-stack coding lab, adaptive quizzes, real-time voice interpreter, ATS resume scoring, and a single Placement Readiness Index built for engineering students.</p>
<div class="row"><button class="btn p" data-go="${S.user?'dashboard':'signup'}">Get Started</button><button class="btn o" data-go="pcourses">Explore Courses</button></div></div>
<div class="mock"><div class="scr"><div class="row" style="justify-content:space-between"><b>Platform Stack</b><span class="chip g">Live Backend</span></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px">
  ${[['Java','java/java-original.svg'],['Python','python/python-original.svg'],['C++','cplusplus/cplusplus-original.svg'],['React','react/react-original.svg'],['PostgreSQL','postgresql/postgresql-original.svg'],['Linux','linux/linux-original.svg']].map(([n,p])=>`<div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px;display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${p}" alt="${n}" style="width:22px;height:22px">${n}</div>`).join('')}
</div>
<div class="row" style="margin-top:14px;justify-content:space-between"><span class="small muted">Sphere Engine · Groq · Supabase</span><span class="chip p">PRI Engine</span></div>
</div></div></section>
<section class="feat" style="grid-template-columns:repeat(3,1fr)">${[['Sphere Engine Lab','Medium SPOJ classics in 5 languages with complexity review.','code','--primary-soft','--primary'],['Voice Interpreter','Live multilingual speech-to-speech & Whisper transcription.','mic','--amber-soft','#b7791f'],['Resume & Job Match','ATS scoring, keyword gap analysis & metric rewrites.','file','--blue-soft','--blue']].map(f=>`<div class="card"><div class="ic" style="background:var(${f[3]});color:${f[4].startsWith('#')?f[4]:`var(${f[4]})`}">${ic(f[2],22)}</div><b>${f[0]}</b><div class="small muted">${f[1]}</div></div>`).join('')}</section>
<section class="mods"><h2>Core Modules, One Readiness Index</h2><div class="modgrid">${[['ATS Engine','Structured resume parser + keyword match + Groq metric rewrite tips.'],['Adaptive Quiz','Elo-rated question engine with fresh topic quizzes generated on demand.'],['Coding Sandbox','18 classic Sphere Engine problems in Python, Java, C++, C & JS.'],['Mock Interview','Multi-turn voice-enabled interviews with structured rubric scoring.']].map(m=>`<div class="card"><b>${m[0]}</b><p class="small muted" style="margin-top:6px">${m[1]}</p></div>`).join('')}</div></section></div>`;

P.login=()=>`<div class="login-wrap"><div class="login"><div class="l"><div style="width:84px;height:84px;border-radius:22px;background:rgba(255,255,255,.18);display:grid;place-items:center">${ic('cap',46)}</div><h2 style="font-size:26px">Welcome Back!</h2><p style="opacity:.85">Login to continue your preparation.</p></div>
<div class="r fld"><h2 style="font-size:24px;text-align:center">Login</h2><label for="em">Email</label><input id="em" type="email" autocomplete="off"><label for="pw">Password</label><input id="pw" type="password" autocomplete="off"><div class="small" style="text-align:right;margin:8px 0;color:var(--primary);cursor:pointer;font-weight:600" data-act="forgot">Forgot Password?</div><div class="err" id="lerr"></div>
<button class="btn p" style="width:100%" data-act="login">Login</button><p class="small muted" style="text-align:center;margin-top:14px">Don't have an account? <a style="color:var(--primary);font-weight:600;cursor:pointer" data-go="signup">Sign Up</a></p><p class="small" style="text-align:center;margin-top:6px"><a style="cursor:pointer;color:var(--muted)" data-go="landing">‹ Back to home</a></p></div></div></div>`;

P.reset=()=>`<div class="login-wrap"><div class="login"><div class="l"><div style="width:84px;height:84px;border-radius:22px;background:rgba(255,255,255,.18);display:grid;place-items:center">${ic('lock',46)}</div><h2 style="font-size:26px">Set a new password</h2><p style="opacity:.85">This page opens from the reset link in your email.</p></div>
<div class="r fld"><h2 style="font-size:24px;text-align:center">Reset Password</h2><label for="npw">New password (min 6 characters)</label><input id="npw" type="password" autocomplete="new-password"><label for="npc">Confirm new password</label><input id="npc" type="password" autocomplete="new-password"><div class="err" id="rerr"></div>
<button class="btn p" style="width:100%" data-act="resetpw">Update password</button><p class="small muted" style="text-align:center;margin-top:14px">Remembered it? <a style="color:var(--primary);font-weight:600;cursor:pointer" data-go="login">Back to Login</a></p></div></div></div>`;

P.dashboard=()=>{
  const {pri}=priCalc(),a=S.ats||emptyAts(S.role);
  const solved=Object.keys(S.cs||{}).length;
  const probTotal=(typeof PROBS!=='undefined')?PROBS.length:18;
  const hasResume=Boolean(S.text&&S.text.trim());
  const prep=[
    ['Aptitude',apAvg(),'c-p'],
    ['Coding',solved?S.pri.code:0,'c-p'],
    ['Resume ATS',hasResume?a.overall:0,'c-p'],
    ['GD Practice',S.gd.score||0,'c-p'],
    ['Mock Interview',S.iv&&S.iv.done?S.pri.interview:0,'c-p']
  ];
  const learn=COURSES.slice(0,4);
  const acts=[];
  if(S.result)acts.push(['Quiz · '+(S.result.course||'Course'),`${S.result.score}/${S.result.total}`,'Latest']);
  if(Object.keys(S.ap||{}).length)acts.push(['Aptitude Practice',apAvg()+'% avg','Latest']);
  if(solved)acts.push(['Coding Lab',`${solved} solved · ${S.pri.code}/100`,'Latest']);
  if(hasResume)acts.push(['Resume ATS',`${a.overall}/100`,'Active']);
  if(S.iv&&S.iv.done)acts.push(['Mock Interview',`${S.pri.interview}/100`,'Latest']);
  return shell('dashboard',`
  <div class="dash-head">
    <div>
      <h1>Overview</h1>
      <p class="muted">Signed in as ${esc(uname())} · ${(ROLES[S.role]&&ROLES[S.role].name)||'Software Engineer'}</p>
    </div>
    <div class="row" style="flex-wrap:wrap">
      <button class="btn o sm" data-go="ats">${hasResume?'View Resume':'Upload Resume'}</button>
      <button class="btn p sm" data-go="coding">Open Coding Lab</button>
    </div>
  </div>
  <div class="stats">
    <div class="card stat"><div><span class="small muted">Learning Progress</span><b>${learnAvg()}%</b><span class="small muted">${Object.keys(S.done||{}).length} lessons done</span></div></div>
    <div class="card stat"><div><span class="small muted">Placement Readiness</span><b>${pri}</b><span class="small muted">PRI out of 100</span></div></div>
    <div class="card stat"><div><span class="small muted">Problems Solved</span><b>${solved} / ${probTotal}</b><span class="small muted">Sphere Engine SPOJ</span></div></div>
    <div class="card stat"><div><span class="small muted">Resume ATS Score</span><b>${hasResume?a.overall:'—'}</b><span class="small muted">${hasResume?esc(S.file):'No resume uploaded'}</span></div></div>
  </div>
  <div class="dgrid">
    <div class="dmain">
      <div class="two">
        <div class="card">
          <h3>Courses <a data-go="courses">View all</a></h3>
          ${learn.map(c=>`<div class="course-row" data-go="course" data-cid="${c.id}" style="cursor:pointer">
            ${cLogo(c,28)}
            <div class="grow" style="min-width:0">
              <div class="row" style="justify-content:space-between;margin-bottom:5px"><span class="small" style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.n)}</span><span class="small muted">${c.p}%</span></div>
              ${bar(c.p,'c-p')}
            </div>
          </div>`).join('')}
        </div>
        <div class="card">
          <h3>Readiness Breakdown <a data-go="pri">Report</a></h3>
          ${prep.map(p=>`<div class="prow2"><span class="small" style="font-weight:600">${p[0]}</span>${bar(p[1],p[2])}<b class="small">${p[1]}%</b></div>`).join('')}
        </div>
      </div>
      <div class="card">
        <h3>Quick Access</h3>
        <div class="qa">${[['Courses','book','courses'],['Adaptive Quiz','help','quiz'],['Coding Lab','code','coding'],['Study Assistant','bot','assistant'],['Resume Builder','note','builder'],['ATS Checker','file','ats'],['Mock Interview','mic','interview'],['Company Prep','brief','company']].map(q=>`<button data-go="${q[2]}">${ic(q[1],18)}<span>${q[0]}</span></button>`).join('')}</div>
      </div>
      <div class="card">
        <h3>Recent Activity</h3>
        ${acts.length?`<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Module</th><th>Result</th><th>Status</th></tr></thead><tbody>${acts.map(x=>`<tr><td><b>${esc(x[0])}</b></td><td class="small muted">${esc(x[1])}</td><td class="small muted">${esc(x[2])}</td></tr>`).join('')}</tbody></table></div>`:`<p class="small muted" style="padding:12px 0">No activity recorded yet. Start a course, upload your resume, or solve a coding problem to populate your metrics.</p>`}
      </div>
    </div>
    <aside class="dside">
      <div class="card">
        <h3>Resume Status <a data-go="ats">Open</a></h3>
        <div class="row" style="border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:12px">
          ${ic('file',20)}
          <div class="grow" style="min-width:0"><b class="small" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(S.file)}</b><div class="small muted">${hasResume?esc(S.size):'Upload PDF, DOCX, or TXT'}</div></div>
        </div>
        ${hasResume?Object.entries(a.parts).slice(0,5).map(([k,v])=>`<div class="prow2" style="grid-template-columns:96px 1fr 36px;padding:4px 0"><span class="small muted">${k.replace(' Section','').replace(' Information','')}</span>${bar(v,'c-p')}<span class="small">${v}%</span></div>`).join(''):`<p class="small muted" style="margin-bottom:12px">No resume scored yet. Upload yours to see ATS breakdown and vector match.</p>`}
        <button class="btn ${hasResume?'o':'p'} sm" style="width:100%;margin-top:8px" data-go="ats">${hasResume?'Improve Resume':'Upload Resume'}</button>
      </div>
      <div class="card">
        <h3>Placement Readiness</h3>
        <div style="position:relative;height:102px;text-align:center">${gauge(pri,'var(--accent)')}<div style="position:absolute;inset:36px 0 0"><b style="font-size:28px">${pri}</b><span class="small muted"> / 100</span></div></div>
        <p class="small muted" style="text-align:center;margin:4px 0 12px">Weighted score across ATS, quiz, code &amp; interview.</p>
        <button class="btn o sm" style="width:100%" data-go="pri">View Breakdown</button>
      </div>
      <div class="card">
        <h3>Checklist <span class="small muted">${S.goals.filter(Boolean).length}/${S.goals.length}</span></h3>
        ${['Complete one course quiz','Solve 5 aptitude questions','Solve a Sphere Engine problem','Upload and score resume'].map((g,i)=>`<div class="goal ${S.goals[i]?'done':''}" data-act="goal" data-i="${i}"><span class="cb">${S.goals[i]?ic('check',11):''}</span><span>${g}</span></div>`).join('')}
      </div>
    </aside>
  </div>`);
};

P.course=()=>{const c=curCourse(),LS=curLessons(),cs=typeof courseSrc==='function'?courseSrc(c.id):null;return shell('courses',`
 <div class="row"><button class="btn o sm" data-go="dashboard">‹ Back</button><button class="btn o sm" data-go="courses">All courses</button></div>
 <div class="two" style="grid-template-columns:2fr 1fr"><div class="card row" style="gap:18px;align-items:flex-start">${cLogo(c,70)}<div class="grow"><h1>${c.n}</h1><p class="muted" style="margin:4px 0 12px">${c.d}</p>
  <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:14px">${cs?`<span class="chip b">${esc(cs.level)}</span><span class="chip g">${esc(cs.hours)}</span><span class="chip p">Primary: ${esc(cs.primary.n)}</span>`:''}</div>
  <div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn p sm" data-go="lecture" data-i="${nextLesson(c.id)}">${S.st[c.id]?'Resume learning · '+c.p+'%':'Start learning'}</button><button class="btn o sm" data-go="sources" data-cid="${c.id}">Learn from source websites</button>${cs?`<a class="btn o sm" href="${esc(cs.primary.u)}" target="_blank" rel="noopener noreferrer">Open primary site ↗</a>`:''}</div></div></div>
 <div class="card"><h3>Your Progress</h3><b style="font-size:26px">${c.p}%</b>${bar(c.p,'c-g')}<p class="small muted" style="margin-top:12px">Every lesson includes a detailed narrated video lecture of at least <b>1:00</b>, long website-sourced notes and worked examples.</p></div></div>
 <div class="card"><h3>Course Content <span class="small muted" style="font-weight:500">${LS.length} detailed lessons</span></h3>${LS.map((l,i)=>`<div class="lesson"><div><b>${i+1}. ${l.t}</b><div class="small muted">${typeof fmtDur==='function'?fmtDur(l):l.dur} narrated video · ${l.slides.length} slide${l.slides.length>1?'s':''} · ${(l.sources||[]).length} website sources</div></div>
  <button class="ibtn" title="Watch narrated lecture" aria-label="Watch lecture" data-go="lecture" data-i="${i}">${ic('play',14)}</button><button class="ibtn" title="Long notes" aria-label="Notes" data-go="lecture" data-i="${i}">${ic('note',16)}</button><button class="ibtn" title="Quiz" aria-label="Quiz" data-act="startquiz">${ic('help',16)}</button></div>`).join('')}</div>
 ${cs?`<div class="card"><h3>Detailed Course Explanation</h3><div class="overview">${cs.overview.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
 <div class="two" style="margin-top:14px"><div><h4>Prerequisites</h4><ul>${cs.prereqs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h4>What you will be able to do</h4><ul>${cs.outcomes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
 <div class="row" style="margin-top:14px"><button class="btn p sm" data-go="sources" data-cid="${c.id}">View full source learning path</button></div></div>`:''}`);};

P.courses=()=>shell('courses',`<h1>My Courses</h1><div class="cgrid">${COURSES.map(c=>`<div class="card course" data-go="course" data-cid="${c.id}">${cLogo(c)}<b>${c.n}</b><p class="small muted" style="margin:4px 0 12px">${c.d}</p><div class="row"><div class="grow">${bar(c.p,'c-p')}</div><b class="small">${c.p}%</b></div><span class="chip ${S.st[c.id]?'p':'g'}" style="margin-top:10px">${S.st[c.id]?'Resume learning':'Start learning'}</span></div>`).join('')}</div>`);

P.sources=()=>{const c=curCourse(),cs=typeof courseSrc==='function'?courseSrc(c.id):null;if(!cs)return P.courses();
 const back=S.user?'course':'pcourses';
 return (S.user?shell('courses',sourceBody(c,cs,back)):`<div>${pubNav('pcourses')}<div class="pub">${sourceBody(c,cs,back)}</div></div>`);};
function sourceBody(c,cs,back){
 return `<div class="row" style="flex-wrap:wrap;justify-content:space-between;margin-bottom:14px"><button class="btn o sm" data-go="${back}">‹ Back</button><span class="chip b">Detailed course guide · ${esc(cs.level)} · ${esc(cs.hours)}</span></div>
 <div class="card src-hero">${cLogo(c,70)}<div class="grow"><div class="small muted" style="text-transform:uppercase;letter-spacing:1px;font-weight:700">Learn this subject from its primary website</div><h1 style="margin:4px 0">${c.n}</h1><p class="muted">${c.d}</p>
 <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:12px"><a class="btn p sm" href="${esc(cs.primary.u)}" target="_blank" rel="noopener noreferrer">Open ${esc(cs.primary.n)} ↗</a>${S.user?`<button class="btn o sm" data-go="lecture" data-i="${nextLesson(c.id)}">Start Lesson 1 (narrated)</button>`:`<button class="btn o sm" data-go="signup">Sign up to track progress</button>`}</div></div></div>
 <div class="two" style="margin-top:18px"><div class="card"><h3>About this course</h3><div class="overview">${cs.overview.map(p=>`<p>${esc(p)}</p>`).join('')}</div></div>
 <div style="display:flex;flex-direction:column;gap:18px"><div class="card"><h3>Before you start</h3><ul>${cs.prereqs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="card"><h3>Learning outcomes</h3><ul>${cs.outcomes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div></div>
 <div class="card" style="margin-top:18px"><h3>Step-by-step path on ${esc(cs.primary.n)}</h3><p class="small muted">Follow these pages in order alongside the 10 narrated lessons in SmartLearn. Open each link to read the original tutorial and work through its examples.</p>
 <div class="src-grid">${cs.path.map((p,i)=>`<div class="src-step"><span class="step">${i+1}</span><div class="grow"><b>${esc(p.t)}</b><p class="small muted" style="margin:4px 0 8px">${esc(p.d)}</p><a class="src-a" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer">Read on website ↗</a></div></div>`).join('')}</div></div>
 <div class="two" style="margin-top:18px"><div class="card"><h3>More open-source platforms for ${esc(c.n)}</h3><div class="src-grid">${cs.platforms.map(p=>`<div class="src-step"><span class="chip p">${esc(p.t)}</span><div class="grow"><b>${esc(p.n)}</b><p class="small muted" style="margin:4px 0 6px">${esc(p.d)}</p><a class="src-a" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer">Visit platform ↗</a></div></div>`).join('')}</div></div>
 <div><div class="card"><h3>Online quizzes &amp; practice tests</h3><div class="src-grid">${cs.quizLinks.map(p=>`<div class="src-step"><span class="chip g">Quiz</span><div class="grow"><b>${esc(p.n)}</b><p class="small muted" style="margin:4px 0 6px">${esc(p.d)}</p><a class="src-a" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer">Practice ↗</a></div></div>`).join('')}</div></div>
 <div class="card" style="margin-top:18px;background:var(--primary-soft)"><b>Learn inside SmartLearn too</b><p class="small" style="margin:6px 0 12px">${(LESSONS_BY[c.id]||[]).length} narrated video lectures (minimum 1 minute each), detailed website-sourced notes, worked examples and an adaptive quiz with detailed answer explanations.</p><button class="btn p sm" data-go="${S.user?'course':'signup'}" data-cid="${c.id}">${S.user?'Open my course':'Sign up & start'}</button></div></div></div>`;
}

P.lecture=()=>{const L=curLessons()[S.lec.i],c=curCourse(),cs=typeof courseSrc==='function'?courseSrc(c.id):null;lessonStart();const llang=(S.lec&&S.lec.lang)||'en-GB';const voices=(typeof bestVoices==='function')?bestVoices(llang).slice(0,12):[];const savedV=(typeof getSavedVoiceName==='function')?getSavedVoiceName():'';const dur=typeof fmtDur==='function'?fmtDur(L):L.dur;return shell('lecture',`
 <div class="row" style="flex-wrap:wrap;justify-content:space-between"><div class="row"><button class="btn o sm" data-go="course">‹ Back to course</button><h1 style="font-size:20px">${S.lec.i+1}. ${L.t}</h1></div><div class="row" style="gap:6px"><span class="chip g" title="Minimum video length is 1 minute">${ic('play',12)} ${dur} narrated video · min 1:00</span><span class="chip b" id="scnt">Slide 1/${L.slides.length}</span></div></div>
 <div class="lec"><div><div class="player"><div class="tt row" style="justify-content:space-between"><span>${S.lec.i+1}. ${L.t} · Detailed voice explanation</span><div class="row" style="gap:6px;flex-wrap:wrap"><select id="lec-lang" class="p-sel" aria-label="Voiceover language"><option value="en-GB" ${llang==='en-GB'?'selected':''}>British English</option><option value="ta-IN" ${llang==='ta-IN'?'selected':''}>தமிழ் (Tamil)</option></select><select id="lec-speed" class="p-sel" aria-label="Playback speed">${[0.85,1,1.25,1.5,2].map(v=>`<option value="${v}" ${(S.lec.speed||1)===v?'selected':''}>${v}x</option>`).join('')}</select>${voices.length?`<select id="lec-voice" class="p-sel" aria-label="Narrator voice" style="max-width:155px">${voices.map(v=>`<option value="${esc(v.name)}" ${savedV===v.name?'selected':''}>${esc(v.name.replace(/Microsoft |Google |Desktop|Online \(Natural\)/g,'').trim())}</option>`).join('')}</select>`:''}</div></div><div class="slide" id="slide"></div>
  <div class="cap-wrap"><span class="small muted" style="font-weight:700">Live captions</span><div id="caption" class="cap">Press play for the full narrated explanation of this topic.</div></div>
  <div class="ctrl"><button data-act="prevsl" aria-label="Previous slide" class="pbtn">‹</button><button id="pp" data-act="play" aria-label="Play or pause" class="pbtn">${ic('play',18)}</button><button data-act="nextsl" aria-label="Next slide" class="pbtn">›</button><span id="vt" class="small" style="min-width:40px">00:00</span><div class="seek" id="seek" data-act="seek"><i id="vp" style="width:0"></i></div><span id="vd" class="small" style="min-width:40px"></span></div></div>
  <details class="script-box"><summary>Full voice narration script &amp; captions (${(L.script||'').split(/\s+/).filter(Boolean).length} words)</summary><div class="script-text">${esc(L.script||'')}</div></details></div>
 <div style="display:flex;flex-direction:column;gap:18px"><div class="card"><h3>Detailed Study Notes</h3><div class="deep-notes" id="notes">${typeof lessonNotesHtml==='function'?lessonNotesHtml(L,c.id):L.notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div>
  <button class="btn p sm" style="width:100%;margin-top:12px" data-act="notes">Copy full notes</button><button class="btn p sm" style="width:100%;margin-top:8px" data-act="notesdoc">Download notes (Word)</button><button class="btn o sm" style="width:100%;margin-top:8px" data-act="startquiz">Take quiz on this topic</button>
  ${cs?`<a class="btn o sm" style="width:100%;margin-top:8px;display:block;text-align:center" href="${esc(cs.primary.u)}" target="_blank" rel="noopener noreferrer">Study on ${esc(cs.primary.n)} ↗</a>`:''}</div></div></div>
 <div class="card" style="margin-top:18px"><h3>Detailed Course Material · ${esc(L.t)}</h3><div class="mat-list">${L.slides.map((s,i)=>`<div class="mat-item"><h4>${i+1}. ${esc(s.h)}</h4><ul>${(s.b||[]).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>${s.detail?`<p class="small">${esc(s.detail)}</p>`:''}${s.code?`<pre>${esc(s.code)}</pre>`:''}</div>`).join('')}</div></div>
 <div class="two" style="margin-top:18px"><div class="card"><h3>Website Tutorials for this Lesson</h3><div class="src-grid">${(L.sources||[]).map(s=>`<div class="src-step"><span class="chip p">Website</span><div class="grow"><b>${esc(s[0])}</b><div class="small muted">${esc(s[1])}</div><a class="src-a" href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">Open tutorial ↗</a></div></div>`).join('')}${cs?`<div class="src-step"><span class="chip b">Full path</span><div class="grow"><b>${esc(cs.primary.n)} learning path</b><p class="small muted">Step-by-step chapters from the primary course website.</p><button class="src-a" data-go="sources" data-cid="${c.id}">Open course guide →</button></div></div>`:''}</div></div>
 <div class="card"><h3>Online Quizzes &amp; Practice</h3>${cs?`<div class="src-grid">${cs.quizLinks.map(p=>`<div class="src-step"><span class="chip g">Quiz</span><div class="grow"><b>${esc(p.n)}</b><p class="small muted">${esc(p.d)}</p><a class="src-a" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer">Practice ↗</a></div></div>`).join('')}</div>`:'<p class="small muted">Take the adaptive quiz on this course.</p>'}<button class="btn p sm" style="width:100%;margin-top:12px" data-act="startquiz">Start SmartLearn adaptive quiz</button></div></div>`);};

P.quiz=()=>{const q=S.quiz;if(!q){startQuiz();return '';}const c=q.cur,lv={1:'Easy',2:'Medium',3:'Hard'}[c.d];
 return shell('quiz',`<div class="qwrap"><div class="row" style="justify-content:space-between;flex-wrap:wrap;margin-bottom:10px"><div class="small muted">Course: <b>${esc(curCourse().n)}</b></div><button class="btn o sm" data-act="genquiz" ${S.quizBusy?'disabled':''}>${S.quizBusy?'Generating fresh questions…':'Generate Fresh Quiz (Groq)'}</button></div>
 <div class="card"><div class="row" style="justify-content:space-between;flex-wrap:wrap"><b style="color:var(--primary)">Quiz: ${esc(curCourse().n)}</b><span class="small">Question ${q.n+1} / ${q.total}</span><span class="row small">${ic('clock',16)}<b id="qt">${fmt((Date.now()-q.t0)/1000)}</b></span></div>
 <div class="bar" style="margin:12px 0 16px"><i class="c-p" style="width:${(q.n+(q.picked!=null?1:0))/q.total*100}%"></i></div>
 <div class="row small" style="margin-bottom:10px;flex-wrap:wrap"><span class="chip ${c.d===1?'g':c.d===2?'a':'r'}">${lv}</span><span class="chip b">${esc(c.t)}</span><span class="muted">Elo: <b>${Math.round(q.theta)}</b></span><span class="muted">IRT θ: <b>${(q.irt||0).toFixed(2)}</b> (SE ${(q.se||1.29).toFixed(2)})</span></div>
 <h2 style="font-size:19px;margin-bottom:16px">${esc(c.q)}</h2>
 ${c.o.map((o,i)=>{let cl='';if(q.picked!=null){if(i===c.a)cl='ok';else if(i===q.picked)cl='bad';}return `<button class="opt ${cl}" ${q.picked!=null?'disabled':''} data-act="pick" data-i="${i}"><span class="k">${'ABCD'[i]}</span>${esc(o)}</button>`}).join('')}
 ${q.picked!=null?`<div class="explain"><b>${q.picked===c.a?'Correct.':'Not quite.'}</b> ${esc(c.e)}<br><span class="muted">Next question will be ${q.picked===c.a?'harder':'easier'} (adaptive difficulty).</span>${(c.sources&&c.sources.length)?`<div class="small" style="margin-top:8px">Reference: ${c.sources.map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer" class="src-a">${esc(s.n)} ↗</a>`).join(' · ')}</div>`:''}</div>`:'<p class="small muted">Adaptive test: each answer changes the difficulty of the next question. Detailed explanations appear after every answer.</p>'}
 <div class="row" style="justify-content:flex-end"><button class="btn p" ${q.picked==null?'disabled':''} data-act="nextq">${q.n+1>=q.total?'Finish':'Next'}</button></div></div></div>`);};

P.result=()=>{ensureResult();const r=S.result;
 if(!r)return shell('result',`<div class="qwrap"><div class="card" style="text-align:center"><h2 style="font-size:22px;margin-bottom:8px">No quiz result yet</h2><p class="muted">Complete an adaptive quiz first — your score, ability rating and answer review will appear here.</p><div class="row" style="justify-content:center;margin-top:18px;flex-wrap:wrap"><button class="btn p" data-act="startquiz">Take a quiz</button><button class="btn o" data-go="course">Back to Course</button></div></div></div>`);
 const ok=r.score;
 return shell('quiz',`<div class="qwrap"><div class="card" style="text-align:center"><svg class="trophy" viewBox="0 0 120 120"><path d="M38 14h44v30c0 16-10 26-22 26S38 60 38 44z" fill="#f6b500"/><path d="M38 20H22c0 18 6 28 18 30M82 20h16c0 18-6 28-18 30" fill="none" stroke="#f6b500" stroke-width="6"/><rect x="52" y="70" width="16" height="16" fill="#e09a00"/><rect x="38" y="86" width="44" height="12" rx="4" fill="#3a3f7a"/><path d="M60 26l4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3-9.3-4.9-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5z" fill="#fff"/></svg>
 <h2 style="font-size:24px;margin-top:6px">${ok>=r.total*.8?'Great Job, '+first()+'!':ok>=r.total*.5?'Good effort, '+first()+'!':'Keep practicing, '+first()+'!'}</h2><p class="muted">You have completed the ${esc(r.course||'')} quiz.</p><div style="font-size:40px;font-weight:800;color:var(--primary);margin:6px 0">${ok} / ${r.total}</div>
 <div class="tiles"><div><span class="small" style="color:var(--green)">Correct</span><b>${ok}</b></div><div><span class="small" style="color:var(--red)">Incorrect</span><b>${r.total-ok}</b></div><div><span class="small muted">Time Taken</span><b>${fmt(r.time)}</b></div></div>
 <div class="small muted" style="margin-bottom:8px">Difficulty path (adaptive): ${r.answers.map(a=>`<span class="chip ${a.ok?'g':'r'}" style="padding:1px 8px">${'EMH'[a.d-1]}</span>`).join(' ')}</div>
 <div class="small">Elo rating: <b>${Math.round(r.theta)}</b> (start 1000) · IRT θ: <b>${(r.irt!=null?r.irt:((r.theta-1000)/150)).toFixed(2)}</b> (SE ${(r.se!=null?r.se:0.8).toFixed(2)})</div>
 <div class="row" style="justify-content:center;margin-top:18px;flex-wrap:wrap"><button class="btn p" data-act="review">${S.review?'Hide Answers':'Review Answers'}</button><button class="btn o" data-act="startquiz">Retake Quiz</button><button class="btn o" data-go="course">Back to Course</button><button class="btn o" data-go="pri">View PRI</button></div></div>
 ${S.review?`<div class="card" style="margin-top:16px"><h3>Answer review</h3>${r.answers.map((a,i)=>`<div style="padding:10px 0;border-bottom:1px solid var(--border)"><b>${i+1}. ${esc(a.q.q)}</b><div class="small" style="margin-top:4px;color:${a.ok?'var(--green)':'var(--red)'}">Your answer: ${esc(a.q.o[a.picked])}${a.ok?'':` &nbsp;|&nbsp; Correct: ${esc(a.q.o[a.q.a])}`}</div><div class="small muted">${esc(a.q.e)}</div></div>`).join('')}</div>`:''}</div>`);};

P.assistant=()=>shell('assistant',`<h1>Study Assistant</h1><p class="muted" style="margin-top:-8px">Ask any CS, DSA, or placement question. Conversations are saved to Supabase.</p><div class="chat chat-flow"><div class="msgs" id="msgs">${chatHtml()}</div>
 <div class="sug">${['Explain polymorphism in Java','What is normalization?','What is a deadlock?','How is PRI calculated?'].map(s=>`<button data-act="ask" data-q="${s}">${s}</button>`).join('')}</div>
 <div class="cin"><input id="ci" placeholder="Ask any CS, DSA, or placement question..." aria-label="Type your question"><button class="btn o" data-act="mic" data-t="ci" aria-label="Speak question">${ic('mic')}</button><button class="btn p" data-act="send" aria-label="Send">${ic('send')}</button></div></div>`);
function chatHtml(){return S.chat.map(m=>`<div class="m ${m.b?'b':'u'}">${m.h}</div>`).join('')+(S.typing?'<div class="m b dots"><span></span><span></span><span></span></div>':'');}

P.ats=()=>{const a=S.ats,sc=a.overall;
 const prev=(()=>{const s=parseResume(S.text),L=S.text.split(/\r?\n/).filter(x=>x.trim());const hl=t=>{let h=esc(t);a.hits.forEach(k=>{h=h.replace(new RegExp('(^|[^A-Za-z0-9])('+reEsc(esc(k))+')(?![A-Za-z0-9])','gi'),'$1<mark>$2</mark>')});return h};
  let out=`<h4>${esc(L[0]||'')}</h4><div class="c">${esc(L[1]||'')}</div><div class="c">${esc(L[2]||'')}</div>`;
  Object.entries(s).filter(([k])=>k!=='_top').forEach(([k,v])=>{out+=`<h5>${k.replace(/(SKILL|PROJECT|INTERNSHIP|CERTIFICATION|ACHIEVEMENT)$/,'$1S')}</h5>`+v.map(x=>`<div>${hl(x)}</div>`).join('')});return out;})();
 return shell('ats',`<div class="atsh row" style="flex-wrap:wrap"><div style="width:64px;height:64px;border-radius:16px;background:var(--primary);color:#fff;display:grid;place-items:center;font-weight:800;font-size:18px">ATS</div><div class="grow"><h1>ATS Resume Checker</h1><p class="muted">Upload your PDF, DOCX, or TXT resume for instant scoring, keyword matching, and Groq recruiter rewrite tips.</p><div class="row" style="margin-top:8px;flex-wrap:wrap"><span class="chip g">${ic('check',12)} ATS Score</span><span class="chip g">${ic('check',12)} Keyword Analysis</span><span class="chip g">${ic('check',12)} Bullet Rewrites</span><span class="chip g">${ic('check',12)} Job Match</span></div></div></div>
 <div class="dgrid" style="grid-template-columns:1fr 1fr 1.1fr"><div style="display:flex;flex-direction:column;gap:18px">
  <div class="card"><h3>Upload Your Resume <span class="small muted" style="font-weight:500">PDF, DOCX, TXT</span></h3><div class="drop"><span style="color:var(--primary)">${ic('file',30)}</span><div class="grow"><b class="small">${esc(S.file)}</b><div class="small muted">${S.size}</div></div><span style="color:var(--green)">${ic('check',22)}</span></div>
   <input type="file" id="rf" accept=".pdf,.doc,.docx,.txt" class="hide"><div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn p sm" style="flex:1" data-act="upload">${ic('upload',15)} Upload Resume</button>${S.storagePath?`<button class="btn o sm" data-act="dlorig">Download Original</button>`:''}</div>
   <p class="small muted" style="margin-top:10px">Files upload directly to your private Supabase Storage folder (<code>resumes</code> bucket).</p></div>
  <div class="card"><h3>Extracted resume text</h3><textarea class="rt" id="rtxt" aria-label="Resume text">${esc(S.text)}</textarea><div class="row" style="margin-top:10px;flex-wrap:wrap"><label class="small muted" for="role">Target role</label><select id="role" style="padding:7px;border-radius:8px;border:1px solid var(--border);background:var(--surface)">${Object.entries(ROLES).map(([k,v])=>`<option value="${k}" ${k===S.role?'selected':''}>${v.name}</option>`).join('')}</select><button class="btn o sm" data-go="profile">+ My role</button><button class="btn p sm" data-act="analyze">Analyze</button></div></div></div>
 <div style="display:flex;flex-direction:column;gap:18px">
  <div class="card" style="text-align:center;background:var(--green-soft)"><h3 style="justify-content:center">Overall ATS Score</h3><div class="big" style="color:var(--green)">${sc}<span class="muted" style="font-size:24px"> / 100</span></div><div style="margin:8px 0;color:#f59e0b;letter-spacing:3px">${'★'.repeat(Math.round(sc/20))}${'☆'.repeat(5-Math.round(sc/20))}</div><span class="chip g">${sc>=85?'Excellent! ATS friendly':sc>=70?'Good. A few fixes will help':'Needs work'}</span></div>
  <div class="card"><h3>Section-wise Score</h3>${Object.entries(a.parts).map(([k,v])=>`<div class="sec"><span>${k}</span>${bar(v)}<b>${v}%</b></div>`).join('')}</div>
  <div class="card"><h3>Missing Keywords</h3><p class="small muted" style="margin-bottom:10px">Add these for ${esc(a.role.name.split(' · ')[0])} roles:</p><div class="kw">${a.miss.length?a.miss.map(k=>`<span class="miss">+ ${esc(k)}</span>`).join(''):'<span class="hit">No missing keywords</span>'}</div><div class="small muted" style="margin:12px 0 6px">Matched (${a.hits.length}/${a.role.kw.length})</div><div class="kw">${a.hits.slice(0,12).map(k=>`<span class="hit">${esc(k)}</span>`).join('')}</div></div></div>
 <div style="display:flex;flex-direction:column;gap:18px">
  <div class="card"><h3>Resume Preview <button class="btn p sm" data-act="revised">Download Revised</button></h3><div class="paper">${prev}</div></div>
  <div class="card" style="background:var(--blue-soft)"><h3>Job Match &amp; Vector Baseline <span class="small muted">${esc(a.role.name)}</span></h3><div class="two" style="gap:10px;grid-template-columns:repeat(auto-fit,minmax(95px,1fr))">${[['Overall',a.job.overall],['Skills',a.job.skills],['Semantic Cos',a.similarity?a.similarity.semantic:a.job.skills],['TF-IDF Cos',a.similarity?a.similarity.tfidf:a.job.skills]].map(j=>`<div style="background:var(--surface);border-radius:10px;padding:8px"><div class="small muted">${j[0]}</div><b>${j[1]}%</b>${bar(j[1])}</div>`).join('')}</div></div></div></div>
 <div class="card" style="background:var(--amber-soft)"><h3>Suggestions for Improvement <div class="row"><button class="btn o sm" data-act="atsgroq">Get Groq Rewrites</button><button class="btn p sm" data-act="apply">Apply &amp; re-score</button></div></h3><ul class="sg" style="columns:2;column-gap:30px;padding:0">${(a.sug.length?a.sug:['No major issues. Your resume is job-ready.']).map(s=>`<li>${esc(s)}</li>`).join('')}</ul><div id="ats-groq" style="margin-top:12px"></div></div>`);};

P.pri=()=>{const {c,w,pri}=priCalc(S.sim);const items=[['ats','ATS Matcher (Vector + TF-IDF)','file','#2563eb'],['test','Adaptive Engine (IRT/CAT + Elo)','help','#5b3df5'],['code','DSA Sandbox (AST + Cyclomatic)','code','#16a34a'],['interview','Mock Interview (Prompt Chain)','mic','#f59e0b']];
 const lowest=items.slice().sort((x,y)=>c[x[0]]-c[y[0]])[0];
 return shell('pri',`<h1>Placement Readiness Index (PRI)</h1><div class="two"><div class="card" style="text-align:center"><h3 style="justify-content:center">Your PRI</h3><div style="position:relative;height:110px">${gauge(pri,pri>=80?'var(--green)':'var(--amber)')}<div style="position:absolute;inset:38px 0 0"><b id="pri-num" style="font-size:38px">${pri}</b><span class="muted">/100</span></div></div>
 <span class="chip ${pri>=80?'g':'a'}" style="margin-top:8px">${pri>=80?'Placement ready':'Almost placement ready'}</span><p class="muted small" style="margin-top:14px;max-width:340px;margin-inline:auto">PRI = 0.30 × ATS + 0.25 × Test + 0.25 × Code + 0.20 × Interview</p>
 <div class="card" style="margin-top:14px;text-align:left;background:var(--primary-soft)"><b>Gap analytics</b><p class="small" style="margin-top:4px">Lowest component: <b>${lowest[1]}</b> (${c[lowest[0]]}). Raising it by 10 points adds about ${Math.round(10*w[lowest[0]]*10)/10} to your PRI.</p></div></div>
 <div class="card"><h3>Component scores</h3>${items.map(i=>`<div style="padding:8px 0"><div class="row small" style="justify-content:space-between"><span class="row"><span style="color:${i[3]}">${ic(i[2])}</span><b>${i[1]}</b></span><span>${c[i[0]]} <span class="muted">(weight ${w[i[0]]*100}%)</span></span></div>${bar(c[i[0]],'')}</div>`).join('')}
 <hr style="border:0;border-top:1px solid var(--border);margin:14px 0"><b class="small">What-if simulator</b>
 ${[['code','Coding score'],['interview','Interview score']].map(s=>{const v=(S.sim&&S.sim[s[0]]!=null)?S.sim[s[0]]:S.pri[s[0]];return `<div class="row small" style="margin-top:10px"><span style="width:110px">${s[1]}</span><input type="range" min="0" max="100" value="${v}" data-sl="${s[0]}" class="grow" aria-label="${s[1]}"><b id="sv-${s[0]}">${v}</b></div>`;}).join('')}
 <p class="small muted" style="margin-top:10px">Simulator only — it never overwrites your real scores.</p><button class="btn o sm" style="margin-top:10px" data-act="simreset">Reset simulator</button></div></div>`);};
