/* apt.js - Aptitude practice with Groq dynamic question generation + Supabase history */
const APT={
'Percentages':[{q:'What is 25% of 240?',o:['40','60','80','100'],a:1,e:'240 × 25/100 = 60'},{q:'A price rises from 80 to 100. What is the percentage increase?',o:['20%','25%','30%','125%'],a:1,e:'(100−80)/80 = 25%'},{q:'If 40% of x is 60, what is x?',o:['100','120','150','240'],a:2,e:'x = 60 × 100/40 = 150'}],
'Time & Work':[{q:'A can finish a job in 10 days and B in 15 days. Working together, how many days?',o:['5','6','7','8'],a:1,e:'1/10 + 1/15 = 1/6, so 6 days'},{q:'12 men finish a job in 8 days. How many days will 16 men take?',o:['4','5','6','7'],a:2,e:'12 × 8 = 96 man-days; 96/16 = 6'},{q:'A pipe fills a tank in 6 h and another empties it in 12 h. With both open, how long to fill?',o:['8 h','10 h','12 h','18 h'],a:2,e:'1/6 − 1/12 = 1/12, so 12 hours'}],
'Logical Reasoning':[{q:'Find the next number: 2, 6, 12, 20, ?',o:['28','30','32','36'],a:1,e:'Differences are 4, 6, 8, so next difference is 10: 30'},{q:'If CAT = 24 (3+1+20), what is DOG?',o:['24','26','28','30'],a:1,e:'D+O+G = 4+15+7 = 26'},{q:'All roses are flowers. Some flowers fade. "Some roses fade" is…',o:['Definitely true','Definitely false','Cannot be determined','Meaningless'],a:2,e:'The flowers that fade may not be roses'}]
};
const mcq=(q,v,u,i)=>{const o=[v,v+2,v+5,v+10];const k=i%4;[o[0],o[k]]=[o[k],o[0]];return{q,o:o.map(x=>x+u),a:k,e:'Answer: '+v+u};};
[[15,200],[30,150],[45,80],[12,250],[60,90],[5,640]].forEach(([p,n],i)=>APT['Percentages'].push(mcq(`What is ${p}% of ${n}?`,p*n/100,'',i)));
[[12,24],[20,30],[6,3],[15,10],[40,60],[18,9]].forEach(([a,b],i)=>APT['Time & Work'].push(mcq(`A takes ${a} days and B takes ${b} days. Together, how many days?`,a*b/(a+b),' days',i)));
[[3,4],[5,6],[7,3],[2,9],[10,5],[4,8]].forEach(([s,d],i)=>APT['Logical Reasoning'].push(mcq(`Next term: ${[0,1,2,3].map(k=>s+k*d).join(', ')}, ?`,s+4*d,'',i)));
const gen=(name,f)=>APT[name]=(APT[name]||[]).concat(Array.from({length:6},(_,i)=>{const [q,v,u]=f(i+1);return mcq(q,v,u,i);}));
gen('Profit & Loss',n=>[`Cost price is ${n*100}. Selling at 20% profit, what is the selling price?`,n*120,'']);
gen('Averages',n=>[`Average of ${n}, ${n+4} and ${n+8}?`,n+4,'']);
gen('Speed & Distance',n=>[`A car covers ${n*120} km in ${n*2} hours. Speed?`,60,' km/h']);
gen('Simple Interest',n=>[`Simple interest on ${n*1000} at 5% for 2 years?`,n*100,'']);

S.aptT='Percentages';S.aptA=[];S.aptD=false;S.aptHist=S.aptHist||[];S.aptBusy=false;

async function aptGenerateFresh(){
  S.aptBusy=true;render();
  try{
    const txt=await aiText('',[{role:'user',content:`Generate 5 fresh campus-placement aptitude MCQs on "${S.aptT}". Double check every calculation. Return ONLY a JSON array: [{"q":"...","o":["...","...","...","..."],"a":0,"e":"step by step explanation"}]`}],'apt_gen');
    const s=txt.indexOf('['),e=txt.lastIndexOf(']');
    if(s>=0&&e>s){
      const arr=JSON.parse(txt.slice(s,e+1));
      if(Array.isArray(arr)&&arr.length){
        APT[S.aptT]=arr.map(x=>({q:String(x.q),o:(x.o||[]).slice(0,4).map(String),a:Math.max(0,Math.min(3,+x.a||0)),e:String(x.e||'')}));
        S.aptA=[];S.aptD=false;
        toast('Generated '+arr.length+' fresh '+S.aptT+' questions');
      }
    }
  }catch(err){
    console.warn('apt_gen failed',err);
    toast('Configure GROQ_API_KEY in Supabase secrets (or Profile) to generate fresh questions.');
  }
  S.aptBusy=false;if(S.route==='aptitude')render();
}

P.aptitude=()=>{
  const Q=APT[S.aptT],sc=S.aptD?Q.filter((q,i)=>S.aptA[i]===q.a).length:0;
  return shell('aptitude',`
  <div class="row" style="justify-content:space-between;flex-wrap:wrap">
    <div><h1>Aptitude Practice</h1><p class="muted">Pick a topic, solve questions, or generate a fresh set via Groq.</p></div>
    <button class="btn o sm" data-act="aptgen" ${S.aptBusy?'disabled':''}>${S.aptBusy?'Generating…':'Generate Fresh Set'}</button>
  </div>
  <div class="plist">${Object.keys(APT).map(k=>`<button class="${k===S.aptT?'on':''}" data-act="apttopic" data-k="${k}">${k}${S.ap[k]!=null?' · '+S.ap[k]+'%':''}</button>`).join('')}</div>
  ${Q.map((q,i)=>`<div class="card"><b>Q${i+1}. ${esc(q.q)}</b><div style="margin-top:10px;display:grid;gap:8px">${q.o.map((o,j)=>{const on=S.aptA[i]===j,cls=S.aptD?(j===q.a?'p':on?'f':''):'';return `<label class="tr ${cls}" style="cursor:pointer;background:${cls?'':on?'var(--primary-soft)':'var(--bg)'}"><span><input type="radio" name="q${i}" data-aq="${i}" value="${j}" ${on?'checked':''} ${S.aptD?'disabled':''}> ${esc(o)}</span></label>`}).join('')}</div>${S.aptD?`<p class="small muted" style="margin-top:8px">Explanation: ${esc(q.e)}</p>`:''}</div>`).join('')}
  <div class="row">${S.aptD?`<span class="chip ${sc===Q.length?'g':'a'}">Score ${sc}/${Q.length}</span><button class="btn o" data-act="apttopic" data-k="${S.aptT}">Try again</button>`:'<button class="btn p" data-act="aptcheck">Check answers</button>'}</div>
  ${(S.aptHist||[]).length?`<div class="card"><h3>Recent Attempts</h3><table class="tbl"><thead><tr><th>Topic</th><th>Score</th><th>Date</th></tr></thead><tbody>${S.aptHist.slice(0,8).map(h=>`<tr><td><b>${esc(h.topic)}</b></td><td><span class="chip ${h.percentage>=75?'g':'a'}">${h.percentage}%</span></td><td class="small muted">${esc(h.created_at?new Date(h.created_at).toLocaleDateString():'Today')}</td></tr>`).join('')}</tbody></table></div>`:''}`);
};

document.addEventListener('change',e=>{const i=e.target.dataset&&e.target.dataset.aq;if(i!=null){S.aptA[+i]=+e.target.value;render();}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;
 if(t.dataset.act==='apttopic'){S.aptT=t.dataset.k;S.aptA=[];S.aptD=false;render();}
 else if(t.dataset.act==='aptgen')aptGenerateFresh();
 else if(t.dataset.act==='aptcheck'){const Q=APT[S.aptT];if(Q.some((q,i)=>S.aptA[i]==null)){toast('Answer all questions first');return;}S.aptD=true;const n=Q.filter((q,i)=>S.aptA[i]===q.a).length;const pctVal=Math.round(n/Q.length*100);S.ap[S.aptT]=pctVal;S.aptHist.unshift({topic:S.aptT,score:n,total:Q.length,percentage:pctVal,created_at:new Date().toISOString()});if(typeof sbSaveAptitude==='function')sbSaveAptitude(S.aptT,n,Q.length,pctVal);notify('Aptitude '+S.aptT+': '+n+'/'+Q.length);render();}});
