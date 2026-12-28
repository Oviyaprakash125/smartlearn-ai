/* ats.js - Module 1: Structured ATS Parser + TF-IDF Cosine + Semantic Vector Similarity (FAISS-style Top-K Index) */
const SYN_MAP = {
  js:'javascript', ts:'typescript', py:'python', ml:'machine learning', ai:'artificial intelligence',
  dsa:'data structures algorithms', db:'database sql', dbms:'database sql', rdbms:'sql',
  postgres:'postgresql', mongo:'mongodb', node:'nodejs', express:'expressjs', react:'reactjs',
  next:'nextjs', k8s:'kubernetes', ci:'cicd', cd:'cicd', api:'rest api', restful:'rest api',
  oop:'object oriented programming', oops:'object oriented programming', algo:'algorithms',
  css3:'css', html5:'html', jwt:'jwt authentication', tf:'tensorflow', sklearn:'scikit learn',
  aws:'cloud aws', gcp:'cloud gcp', devops:'docker cicd', fe:'frontend', be:'backend'
};

function normalizeTokens(text){
  const raw = String(text||'').toLowerCase().replace(/[^a-z0-9+#.\s]/g,' ').split(/\s+/).filter(Boolean);
  const out = [];
  for(const tok of raw){
    const clean = tok.replace(/^\.+|\.+$/g,'').replace(/\.js$/,'js');
    if(clean.length < 2) continue;
    out.push(clean);
    if(SYN_MAP[clean]) out.push(...SYN_MAP[clean].split(' '));
  }
  return out;
}

/* Deterministic 128-dim signed feature-hashing vector (lightweight client-side dense embedding approximation) */
function denseEmbed(text, dim=128){
  const vec = new Float64Array(dim);
  const toks = normalizeTokens(text);
  for(const t of toks){
    // Word + character trigram hashing so stems & near-synonyms align in vector space
    const grams = [t];
    if(t.length >= 4){
      for(let i=0;i<=t.length-3;i++) grams.push(t.slice(i,i+3));
    }
    for(const g of grams){
      let h = 2166136261;
      for(let i=0;i<g.length;i++){ h ^= g.charCodeAt(i); h = Math.imul(h, 16777619); }
      const idx = Math.abs(h) % dim;
      const sign = (h & 1) ? 1 : -1;
      vec[idx] += sign * (g === t ? 1.5 : 0.45);
    }
  }
  let norm = 0;
  for(let i=0;i<dim;i++) norm += vec[i]*vec[i];
  norm = Math.sqrt(norm) || 1;
  for(let i=0;i<dim;i++) vec[i] /= norm;
  return vec;
}

function vecCosine(a, b){
  let dot = 0;
  for(let i=0;i<a.length;i++) dot += a[i]*b[i];
  return clamp(dot, 0, 1);
}

/* TF-IDF Cosine Similarity against a role corpus */
function tfidfCosine(docText, targetText, corpusTexts){
  const docs = [docText, targetText, ...(corpusTexts||[])].map(normalizeTokens);
  const df = {};
  for(const d of docs){
    const seen = new Set(d);
    for(const t of seen) df[t] = (df[t]||0) + 1;
  }
  const N = docs.length;
  const toVec = toks => {
    const tf = {};
    for(const t of toks) tf[t] = (tf[t]||0) + 1;
    const v = {};
    let n2 = 0;
    for(const [t,c] of Object.entries(tf)){
      const w = (1 + Math.log(c)) * Math.log((N + 1) / ((df[t]||0) + 1) + 1);
      v[t] = w; n2 += w*w;
    }
    return { v, n: Math.sqrt(n2) || 1 };
  };
  const A = toVec(docs[0]), B = toVec(docs[1]);
  let dot = 0;
  for(const [t,w] of Object.entries(A.v)) if(B.v[t]) dot += w * B.v[t];
  return clamp(dot / (A.n * B.n), 0, 1);
}

/* FAISS-style normalized vector index for Top-K role retrieval */
function vectorIndexSearch(resumeText){
  const rVec = denseEmbed(resumeText);
  const roleEntries = Object.entries(ROLES);
  const corpus = roleEntries.map(([,r]) => r.name + ' ' + r.kw.join(' '));
  return roleEntries.map(([id, r]) => {
    const targetDoc = r.name + ' ' + r.kw.join(' ');
    const dVec = denseEmbed(targetDoc);
    const sem = vecCosine(rVec, dVec);
    const tfidf = tfidfCosine(resumeText, targetDoc, corpus);
    const hits = r.kw.filter(k => hasKw(resumeText, k)).length;
    const rule = r.kw.length ? hits / r.kw.length : 0;
    return {
      id, name: r.name,
      semanticPct: Math.round(sem * 100),
      tfidfPct: Math.round(tfidf * 100),
      rulePct: Math.round(rule * 100),
      composite: Math.round((0.45 * sem + 0.30 * tfidf + 0.25 * rule) * 100)
    };
  }).sort((a,b) => b.composite - a.composite);
}

function parseResume(text){
  const lines=text.split(/\r?\n/).map(l=>l.trim());
  const secs={};let cur='_top';secs[cur]=[];
  lines.forEach(l=>{ if(HEAD.test(l)){cur=l.toUpperCase().replace('TECHNICAL ','').replace('WORK ','').replace(/S$/,'');secs[cur]=secs[cur]||[];} else if(l) secs[cur].push(l);});
  return secs;
}

function analyze(text,roleId){
  const role=ROLES[roleId]||ROLES.se;
  if(!String(text||'').trim()){
    return {
      overall:0,
      parts:{'Contact Information':0,'Skills Section':0,'Projects':0,'Experience':0,'Education':0,'Formatting':0,'Keywords':0},
      hits:[],miss:role.kw,
      job:{overall:0,skills:0,experience:0,education:0,semantic:0,tfidf:0},
      sug:['Upload your PDF, DOCX, or TXT resume to calculate your ATS score.'],
      words:0,gh:false,role,
      similarity:{semantic:0,tfidf:0,rule:0,fused:0}
    };
  }
  const secs=parseResume(text);
  const email=/[\w.+-]+@[\w-]+\.[\w.]+/.test(text), phone=/(\+?\d[\d\s-]{8,})/.test(text), li=/linkedin\.com/i.test(text), gh=/github\.com/i.test(text);
  const contact=(email?40:0)+(phone?40:0)+(li?20:0);
  const skillLines=secs['SKILL']||[];
  const skillTokens=skillLines.flatMap(l=>(l.includes(':')?l.split(':').slice(1).join(':'):l).split(/[,;|]/)).map(s=>s.trim()).filter(Boolean);
  const skills=skillLines.length?clamp(35+3*skillTokens.length,0,100):0;
  const projLines=secs['PROJECT']||[]; const quant=/\d+\s?%|\d+x\b|\b\d{2,}\+?\s(users|records|requests)/i.test(projLines.join(' '));
  const projects=projLines.length?clamp(30+18*Math.min(projLines.length,3)+(quant?14:0),0,100):0;
  const expLines=[...(secs['INTERNSHIPS']||secs['INTERNSHIP']||[]),...(secs['EXPERIENCE']||[])]; const dated=/(19|20)\d\d|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i.test(expLines.join(' '));
  const experience=expLines.length?clamp(40+20*Math.min(expLines.length,3)+(dated?15:0),0,100):0;
  const edLines=(secs['EDUCATION']||[]).join(' ');
  const education=(/b\.?tech|b\.?e\b|m\.?tech|bachelor|master|b\.?sc|m\.?sc/i.test(edLines)?50:0)+(/(19|20)\d\d/.test(edLines)?25:0)+(/cgpa|gpa|%/i.test(edLines)?25:0);
  const words=text.trim().split(/\s+/).filter(Boolean).length; const heads=Object.keys(secs).filter(k=>k!=='_top').length;
  const formatting=(words>=100&&words<=800?40:words>800?20:15)+(heads>=4?30:heads*7)+(dated?20:0);
  const hits=role.kw.filter(k=>hasKw(text,k)), miss=role.kw.filter(k=>!hasKw(text,k));
  const keywords=role.kw.length?Math.round(hits.length/role.kw.length*100):0;

  // Baseline comparison metrics (Vector Similarity Cosine vs TF-IDF Cosine vs Rule Keyword Ratio)
  const targetDoc = role.name + ' ' + role.kw.join(' ');
  const corpus = Object.values(ROLES).map(r => r.name + ' ' + r.kw.join(' '));
  const semCos = vecCosine(denseEmbed(text), denseEmbed(targetDoc));
  const tfidfCos = tfidfCosine(text, targetDoc, corpus);
  const similarity = {
    semantic: Math.round(semCos * 100),
    tfidf: Math.round(tfidfCos * 100),
    rule: keywords,
    fused: Math.round((0.40 * semCos + 0.30 * tfidfCos + 0.30 * (keywords / 100)) * 100)
  };

  const parts={'Contact Information':contact,'Skills Section':skills,'Projects':projects,'Experience':experience,'Education':education,'Formatting':clamp(formatting,0,100),'Keywords':keywords};
  const W={'Contact Information':.10,'Skills Section':.15,'Projects':.15,'Experience':.15,'Education':.10,'Formatting':.10,'Keywords':.25};
  let overall=Object.keys(W).reduce((a,k)=>a+parts[k]*W[k],0);
  // Small semantic bonus/alignment using fused cosine similarity
  overall=Math.round(clamp(overall*0.88 + similarity.fused*0.12, 0, 100));

  const job={overall:Math.round(.40*similarity.fused+.35*experience+.25*education),skills:keywords,experience,education,semantic:similarity.semantic,tfidf:similarity.tfidf};
  const sug=[];
  if(miss.length) sug.push('Add industry relevant keywords ('+miss.slice(0,3).join(', ')+')');
  if(!quant) sug.push('Include measurable achievements in your projects (e.g., improved performance by 30%)');
  if(!gh) sug.push('Add GitHub profile link to showcase your code');
  if(skills<95) sug.push('Highlight key skills in a dedicated skills section');
  if(!/\b(built|developed|implemented|optimized|designed|led|created|improved)\b/i.test(text)) sug.push('Use strong action verbs (Developed, Implemented, Optimized)');
  if(!/certif/i.test(text)) sug.push('Mention certifications (if any)');
  if(experience<80) sug.push('Add more internship / experience bullet points with results');
  if(words>800) sug.push('Keep the resume within 1-2 pages');
  return {overall,parts,hits,miss,job,sug,words,gh,role,similarity};
}

function applySuggestions(text,res){
  let t=text;
  if(res.miss.length){ t=t.replace(/(\nPROJECTS?)/i,'\nAdditional: '+res.miss.join(', ')+'\n$1'); if(!/\nAdditional:/.test(t)) t+='\nAdditional: '+res.miss.join(', '); }
  if(!res.gh) t=t.replace(/(linkedin\.com\/in\/[\w-]+)/i,'$1 | github.com/'+slug());
  return t;
}
