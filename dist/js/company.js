/* company.js - Company-wise preparation with real logos & Groq-powered live prep guide generator */
const COMPANIES=[
 {n:'TCS',domain:'tcs.com',r:['Online aptitude test (quant, verbal, reasoning)','Programming logic / coding','Technical interview','Managerial and HR'],f:['Aptitude','Basic coding','DBMS and OOP','Communication'],go:['aptitude','coding']},
 {n:'Infosys',domain:'infosys.com',r:['Online test: reasoning, maths, verbal, pseudocode','Technical interview','HR interview'],f:['Logical reasoning','Pseudocode','Puzzles','Core CS basics'],go:['aptitude','interview']},
 {n:'Wipro',domain:'wipro.com',r:['Online test: aptitude, written communication, coding','Technical interview','Business / HR discussion'],f:['Aptitude','Essay writing','Coding basics','Projects'],go:['aptitude','gd']},
 {n:'Zoho',domain:'zoho.com',r:['Written round on programming and output prediction','Programming rounds (logic problems)','Advanced programming / app task','Technical HR'],f:['Problem solving','Strong programming','DSA basics','Clean code'],go:['coding','interview']},
 {n:'Cognizant',domain:'cognizant.com',r:['Aptitude and logical reasoning test','Coding test','Technical and HR interview'],f:['Aptitude','Coding','Communication','Projects'],go:['aptitude','coding']},
 {n:'Accenture',domain:'accenture.com',r:['Cognitive and technical MCQ assessment','Coding round','Communication assessment','Interview'],f:['Aptitude','Networking and cloud basics','Spoken English','Group discussion'],go:['gd','interview']},
 {n:'Amazon',domain:'amazon.com',r:['Online assessment (2 DSA + work style)','2-3 Technical DSA / System Design rounds','Bar Raiser & Leadership Principles'],f:['DSA','Graphs & DP','System Design','Leadership Principles'],go:['coding','interview']},
 {n:'Microsoft',domain:'microsoft.com',r:['Online coding assessment','Technical rounds (DSA + CS fundamentals)','Design & Hiring Manager round'],f:['Trees & Graphs','Problem Solving','OOP & OS','Clean Code'],go:['coding','interview']},
 {n:'Google',domain:'google.com',r:['Online coding assessment','Technical DSA rounds','Googleyness & Leadership round'],f:['Algorithms','Dynamic Programming','Complexity','Communication'],go:['coding','interview']}
];
const NAMES={aptitude:'Aptitude',coding:'Coding',interview:'Mock Interview',gd:'GD Practice'};
S.compPrep=S.compPrep||{};
S.compActive=S.compActive||null;
S.compBusy=false;

async function generateCompanyPrep(name){
  const n=String(name||'').trim();
  if(!n){toast('Enter a company name');return;}
  S.compActive=n;S.compBusy=true;render();
  try{
    const txt=await aiText('',[{role:'user',content:`Company: ${n}\nTarget Role: ${(ROLES[S.role]&&ROLES[S.role].name)||'Software Engineer'}\nProvide realistic campus placement prep tips, 5 interview questions with round & hint, and a concise 4-step study plan. Return JSON only.`}],'company_prep');
    const j=parseJSON(txt);
    if(j&&(Array.isArray(j.questions)||Array.isArray(j.tips))){
      S.compPrep[n]=j;
      toast('Prep guide generated for '+n);
    }else throw new Error('Invalid format');
  }catch(e){
    console.warn('company_prep failed',e);
    toast('Configure GROQ_API_KEY in Supabase secrets (or Profile) for live company guides.');
  }
  S.compBusy=false;if(S.route==='company')render();
}

P.company=()=>{
  const activeGuide=S.compActive&&S.compPrep[S.compActive];
  return shell('company',`
  <div class="row" style="justify-content:space-between;flex-wrap:wrap">
    <div><h1>Company Prep</h1><p class="muted">Live hiring rounds, real company profiles, and on-demand Groq interview prep guides for any company.</p></div>
  </div>
  <div class="card row" style="flex-wrap:wrap;gap:10px">
    <input id="comp-search" placeholder="Generate live prep guide for any company (e.g. Flipkart, Deloitte, Oracle)..." style="flex:1;min-width:240px;padding:10px 12px;border:1.5px solid var(--border);border-radius:10px;background:var(--bg)">
    <button class="btn p" data-act="compgen">${S.compBusy?'Generating…':'Generate Guide'}</button>
  </div>
  ${S.compBusy?`<div class="card"><p class="muted">Building live interview guide for <b>${esc(S.compActive)}</b> using Groq Llama 3.3 70B…</p></div>`:''}
  ${activeGuide?`<div class="card" style="border-color:var(--primary)">
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;margin-bottom:10px">
      <h3 style="margin:0">${esc(S.compActive)} · Live Interview Guide</h3>
      <button class="btn o sm" data-act="compclose">Close</button>
    </div>
    ${activeGuide.tips&&activeGuide.tips.length?`<div style="margin-bottom:12px"><b class="small">Key Tips</b><ul style="padding-left:18px;margin-top:4px">${activeGuide.tips.map(t=>`<li class="small">${esc(t)}</li>`).join('')}</ul></div>`:''}
    ${activeGuide.questions&&activeGuide.questions.length?`<div style="margin-bottom:12px"><b class="small">Likely Interview Questions</b><div style="display:grid;gap:8px;margin-top:6px">${activeGuide.questions.map(q=>`<div style="padding:10px;border-radius:10px;background:var(--bg);border:1px solid var(--border)"><div class="row" style="justify-content:space-between"><b class="small">${esc(q.q)}</b><span class="chip b">${esc(q.round||'Round')}</span></div><div class="small muted" style="margin-top:4px">Hint: ${esc(q.hint||'')}</div></div>`).join('')}</div></div>`:''}
    ${activeGuide.studyPlan&&activeGuide.studyPlan.length?`<div><b class="small">Study Plan</b><ol style="padding-left:18px;margin-top:4px">${activeGuide.studyPlan.map(s=>`<li class="small">${esc(s)}</li>`).join('')}</ol></div>`:''}
  </div>`:''}
  <div class="cgrid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">
    ${COMPANIES.map(c=>`<div class="card">
      <div class="row" style="margin-bottom:12px">
        ${brandLogo(c.domain,c.n,42)}
        <div><h3 style="margin:0">${esc(c.n)}</h3><div class="small muted">${esc(c.domain)}</div></div>
      </div>
      <div class="small muted" style="margin-bottom:6px">Typical rounds</div>
      <ol style="padding-left:18px;font-size:13px;margin-bottom:12px">${c.r.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
      <div class="kw" style="margin-bottom:12px">${c.f.map(x=>`<span class="hit">${esc(x)}</span>`).join('')}</div>
      <div class="row" style="flex-wrap:wrap">
        <button class="btn p sm" data-act="compgenpick" data-n="${esc(c.n)}">Live Questions</button>
        ${c.go.map(g=>`<button class="btn o sm" data-go="${g}">${NAMES[g]}</button>`).join('')}
      </div>
    </div>`).join('')}
  </div>`);
};

document.addEventListener('click',e=>{
  const t=e.target.closest('[data-act]');if(!t)return;
  if(t.dataset.act==='compgen')generateCompanyPrep((document.getElementById('comp-search')||{}).value);
  else if(t.dataset.act==='compgenpick')generateCompanyPrep(t.dataset.n);
  else if(t.dataset.act==='compclose'){S.compActive=null;render();}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.id==='comp-search')generateCompanyPrep(e.target.value);
});
