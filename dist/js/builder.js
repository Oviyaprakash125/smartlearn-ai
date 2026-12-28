/* builder.js - ATS-friendly Resume Builder (live preview + live ATS score, clean empty defaults) */
function rbDefaults(){return {_i:0,_owner:null,name:'',head:'',email:'',phone:'',linkedin:'',github:'',edu:'',skills:'',projects:'',exp:'',cert:''};}
S.rb=rbDefaults();
function rbInit(){
  const owner=(S.user&&S.user.email)||'';
  if(S.rb&&S.rb._i&&S.rb._owner===owner)return;
  S.rb=rbDefaults();
  const r=S.rb;r._i=1;r._owner=owner;r.name=uname();r.email=owner;
}
function rbText(){
  const r=S.rb,L=s=>String(s||'').split(/\n/).map(x=>x.trim()).filter(Boolean).join('\n'),sec=(h,v)=>String(v||'').trim()?`\n${h}\n${L(v)}\n`:'';
  const top=[r.name,r.head,[r.email,r.phone,r.linkedin,r.github].filter(Boolean).join(' | ')].filter(Boolean).join('\n');
  return (top?top+'\n':'')+sec('EDUCATION',r.edu)+sec('SKILLS',r.skills)+sec('PROJECTS',r.projects)+sec('INTERNSHIPS',r.exp)+sec('CERTIFICATIONS',r.cert);
}
function rbRefresh(){
  const t=rbText(),a=analyze(t,S.role),s=parseResume(t),L=t.split('\n').filter(x=>x.trim());
  let h=L.length?`<h4>${esc(L[0]||'')}</h4><div class="c">${esc(L[1]||'')}</div><div class="c">${esc(L[2]||'')}</div>`:'<p class="muted" style="text-align:center;padding:40px 0">Start filling in your details to see a live preview.</p>';
  Object.entries(s).filter(([k])=>k!=='_top').forEach(([k,v])=>{h+=`<h5>${k.replace(/(SKILL|PROJECT|INTERNSHIP|CERTIFICATION)$/,'$1S')}</h5>`+v.map(x=>`<div>${esc(x)}</div>`).join('')});
  const p=document.getElementById('rbprev'),c=document.getElementById('rbscore');if(!p||!c)return;p.innerHTML=h;
  c.innerHTML=`<div class="jrow"><div class="big" style="font-size:32px;color:var(--text)">${a.overall}</div><div><b>Live ATS score for ${esc(a.role.name.split(' · ')[0])}</b>${bar(a.overall)}<div class="small muted">${(a.sug[0]||'Looks job-ready.')}</div></div></div>`;
}
P.builder=()=>{
  rbInit();const r=S.rb;
  const f=(k,l,n,ph)=>`<label for="rb-${k}">${l}</label>${n?`<textarea id="rb-${k}" data-rb="${k}" rows="${n}" placeholder="${esc(ph||'')}">${esc(r[k])}</textarea>`:`<input id="rb-${k}" data-rb="${k}" value="${esc(r[k])}" placeholder="${esc(ph||'')}">`}`;
  setTimeout(rbRefresh,0);
  return shell('builder',`<h1>Resume Builder</h1><p class="muted">Single-column, ATS-safe format that re-scores as you type and autosaves to Supabase.</p>
  <div class="two"><div class="card fld"><h3>Your details</h3>
  ${f('name','Full name',0,'Your full name')}
  ${f('head','Headline',0,'e.g. Software Engineer | Java, Python, SQL')}
  ${f('email','Email',0,'you@example.com')}
  ${f('phone','Phone',0,'+91 ...')}
  ${f('linkedin','LinkedIn',0,'linkedin.com/in/username')}
  ${f('github','GitHub',0,'github.com/username')}
  ${f('edu','Education',2,'Degree, College, Year, CGPA')}
  ${f('skills','Skills (Group: item, item)',4,'Languages: Java, Python, SQL')}
  ${f('projects','Projects (one per line, add numbers)',4,'Project Name - Built X using Y achieving Z% improvement.')}
  ${f('exp','Internships / experience',3,'Role - Company (Dates) - Key outcomes')}
  ${f('cert','Certifications',2,'Certification name - Issuer (Year)')}</div>
  <div style="display:flex;flex-direction:column;gap:16px"><div class="card" id="rbscore"></div><div class="card"><h3>Live preview</h3><div class="paper" id="rbprev"></div>
  <div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn p" data-act="rbcheck">Check in ATS Checker</button><button class="btn o" data-act="rbdl">Download Word (.docx)</button></div></div></div></div>`);
};
let _rbSaveT=null;
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.rb;if(k){S.rb[k]=e.target.value;rbRefresh();clearTimeout(_rbSaveT);_rbSaveT=setTimeout(()=>{if(typeof sbSaveResume==='function')sbSaveResume(true);},900);}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;
 if(a==='rbcheck'){const txt=rbText();if(!txt.trim()){toast('Add some resume details first');return;}S.text=txt;S.file=(S.rb.name||'Resume').replace(/\s+/g,'_')+'_Resume.txt';S.size=Math.max(1,Math.round(S.text.length/1024))+' KB';S.ats=analyze(S.text,S.role);if(typeof sbSaveResume==='function')sbSaveResume(true).then(rid=>sbSaveAtsReport(S.ats,rid));go('ats');toast('Builder resume loaded. ATS score: '+S.ats.overall);}
 else if(a==='rbdl'){const txt=rbText();if(!txt.trim()){toast('Add some resume details first');return;}saveDocx((S.rb.name||'resume').replace(/\s+/g,'_')+'_Resume.docx',textToDoc(txt));toast('Word resume downloaded');}});
