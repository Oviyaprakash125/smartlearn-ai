/* interview.js - multi-turn mock interview with concept-coverage scoring (stand-in for the LLM evaluator) */
const IVQ=[
 {q:'Tell me about yourself and the project you are proud of.',k:[['project','built','developed'],['react','python','java','node','mongodb','machine learning'],['%','accuracy','users','improved','result'],['team','learned','challenge']]},
 {q:'What is the difference between an array and a linked list? When would you use each?',k:[['contiguous','index','random access'],['pointer','node','next'],['insert','delete','o(1)','o(n)'],['memory','cache','resize']]},
 {q:'What is normalization in DBMS and why do we use it?',k:[['redundan'],['anomal'],['1nf','2nf','3nf','normal form'],['table','dependency','key']]},
 {q:'A deadline is close and your teammate is stuck. What do you do?',k:[['communicat','talk','ask'],['help','pair','support'],['priorit','plan','split','schedule'],['deadline','deliver','manager','update']]},
 {q:'Why should we hire you?',k:[['skill','stack','experience'],['project','built','intern'],['learn','quick','adapt'],['team','communication','company','role']]}];
const ivNew=()=>({i:0,m:[{b:1,h:"Hi "+first()+"! I'm your mock interviewer. Answer in 3–5 sentences, as you would in a real interview.<br><br><b>Q1.</b> "+IVQ[0].q}],sc:[],probe:false,best:0,done:false});
S.iv=null;
function ivScore(ans,q){const a=ans.toLowerCase(),g=q.k.map(x=>x.some(w=>a.includes(w))),cov=g.filter(Boolean).length/g.length,w=ans.trim().split(/\s+/).length;
 return {sc:Math.min(100,Math.round(cov*70+Math.min(30,w*1.2))),hint:q.k.filter((x,i)=>!g[i]).map(x=>x[0])};}
function ivSend(){
 const inp=document.getElementById('ivin'),v=inp.value.trim(),I=S.iv;if(!v||I.done||I.busy)return;inp.value='';
 I.m.push({h:esc(v)+(S.lastAudio?`<br><audio controls src="${S.lastAudio}"></audio>`:'')});S.lastAudio=null;const q=IVQ[I.i];
 I.busy=true;I.m.push({b:1,h:'<span class="muted">Evaluating your answer…</span>'});render();
 const local=ivScore(v,q);
 const finish=llm=>{
  I.busy=false;I.m.pop();
  const use=llm&&llm.sc>0?llm:local;const r={sc:use.sc,hint:local.hint};I.best=Math.max(I.best,r.sc);
  const feedback=(llm&&llm.fb)?`<br>${esc(llm.fb)}`:'';
  if(r.sc<55&&!I.probe){I.probe=true;I.m.push({b:1,h:`Good start, but can you add more detail? Try covering: <b>${r.hint.slice(0,2).map(esc).join(', ')}</b>.${feedback}`});}
  else{I.sc.push(I.best);I.m.push({b:1,h:`Score for this answer: <b>${I.best}/100</b>.`+(r.hint.length&&I.best<85?` To improve, mention: ${r.hint.slice(0,2).map(esc).join(', ')}.`:' Well covered.')+feedback});
   I.i++;I.probe=false;I.best=0;
   if(I.i>=IVQ.length){const avg=Math.round(I.sc.reduce((a,b)=>a+b,0)/I.sc.length);S.pri.interview=avg;I.done=true;
    I.m.push({b:1,h:`<b>Interview complete.</b> Average score: <b>${avg}/100</b>. This is now your interview score in the PRI. ${avg>=75?'Strong, structured answers.':'Practise adding examples and numbers to each answer.'}`});}
   else I.m.push({b:1,h:`<b>Q${I.i+1}.</b> ${IVQ[I.i].q}`});}
  render();if(I.speak)speak(I.m[I.m.length-1].h);if(I.done){if(typeof sbSaveInterview==='function')sbSaveInterview(I);notify('Mock interview score: '+S.pri.interview);}const m=document.getElementById('ivmsgs');if(m)m.scrollTop=m.scrollHeight;
 };
 if(typeof aiText==='function'){
  aiText('You are a strict but supportive campus-placement mock interviewer. Reply ONLY with JSON: {"score":0-100,"feedback":"one short sentence","followUp":"one short follow-up","missing":["concept"]}',[{role:'user',content:`Question: ${q.q}\n\nMy answer: ${v}`}],'interview')
   .then(txt=>{try{const j=JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1));const sc=Math.max(0,Math.min(100,Math.round(+j.score||0)));return sc>0?{sc,fb:String(j.feedback||'')} : null;}catch(e){return null;}})
   .catch(()=>null)
   .then(finish);
 }else finish(null);
}
P.interview=()=>{if(!S.iv)S.iv=ivNew();const I=S.iv;
 return shell('interview',`<h1>Mock Interview</h1><p class="muted">Five questions across project, technical and HR topics. Your average becomes your interview score in the PRI.</p>
 <div class="card chat"><div class="msgs" id="ivmsgs">${I.m.map(m=>`<div class="m ${m.b?'b':'u'}">${m.h}</div>`).join('')}</div>
 <div class="cin"><input id="ivin" placeholder="${I.done?'Interview finished. Press Restart to try again.':'Type your answer...'}" aria-label="Your answer" ${I.done?'disabled':''}><button class="btn o" data-act="mic" data-t="ivin" aria-label="Record answer">${ic('mic')}</button><button class="btn p" data-act="ivsend" aria-label="Send">${ic('send')}</button><button class="btn o" data-act="ivreset">Restart</button></div></div>
 <label class="small"><input type="checkbox" data-act="ivspeak" ${I.speak?'checked':''}> Read questions aloud</label> <span class="small muted">· Press the mic to speak your answer (Chrome or Edge). Each answer is scored by the AI interviewer (Supabase Edge Function) with a local concept-coverage fallback; voice recordings play in this session and the scored transcript is saved to your account.</span></p>`);};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;if(t.dataset.act==='ivsend')ivSend();else if(t.dataset.act==='ivspeak'){S.iv.speak=t.checked;if(t.checked)speak(S.iv.m[S.iv.m.length-1].h);}else if(t.dataset.act==='ivreset'){S.iv=ivNew();render();}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='ivin')ivSend();});
