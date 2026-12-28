/* coding.js - Curated Sphere Engine / SPOJ Medium-Level Problems (multi-language + Groq code review & hints) */
const LANGS=[
  ['python','Python','https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg'],
  ['java','Java','https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg'],
  ['cpp','C++','https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg'],
  ['c','C','https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg'],
  ['js','JavaScript','https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg']
];
const J0={python:71,java:62,cpp:54,c:50,js:63};

const PROBS=[
  {
    id:'TEST',code:'TEST',lv:'Medium',cat:'Basics / IO',
    t:'Life, the Universe, and Everything',
    d:'Your program is to use the brute-force approach in order to find the Answer to Life, the Universe, and Everything. Rewrite small numbers from input to output. Stop processing input after reading in the number 42. All numbers at input are integers of one or two digits.',
    cons:'Each line contains one integer (0..99). Stop at 42.',
    T:[
      ['1\n2\n88\n42\n99','1\n2\n88'],
      ['10\n20\n42\n50','10\n20'],
      ['42\n1\n2','']
    ]
  },
  {
    id:'ADDREV',code:'ADDREV',lv:'Medium',cat:'Math',
    t:'Adding Reversed Numbers',
    d:'The first line contains t (number of test cases). Each of the next t lines contains two positive integers. Reverse each integer (dropping leading zeroes), add them, and print the reversed sum (dropping leading zeroes).',
    cons:'1 <= t <= 10000; positive integers.',
    T:[
      ['3\n24 1\n4358 754\n305 794','34\n1998\n1'],
      ['2\n120 30\n500 500','24\n1']
    ]
  },
  {
    id:'FCTRL',code:'FCTRL',lv:'Medium',cat:'Number Theory',
    t:'Factorial Trailing Zeroes',
    d:'For any positive integer N, Z(N) is the number of zeros at the end of the decimal form of N!. Given T test cases, each containing a positive integer N, print Z(N) on its own line.',
    cons:'1 <= T <= 100000; 1 <= N <= 10^9.',
    T:[
      ['6\n3\n60\n100\n1024\n23456\n8735373','0\n14\n24\n253\n5861\n2183837'],
      ['3\n5\n25\n125','1\n6\n31']
    ]
  },
  {
    id:'PRIME1',code:'PRIME1',lv:'Medium',cat:'Sieve / Primes',
    t:'Prime Generator',
    d:'Generate all prime numbers between two given numbers! Input starts with t (test cases). Next t lines contain m and n (1 <= m <= n <= 10^9, n - m <= 100000). For each test case print all primes p with m <= p <= n, one per line, separated by a blank line.',
    cons:'1 <= t <= 10; n - m <= 100000.',
    T:[
      ['2\n1 10\n3 5','2\n3\n5\n7\n\n3\n5'],
      ['1\n10 20','11\n13\n17\n19']
    ]
  },
  {
    id:'SAMER08F',code:'SAMER08F',lv:'Medium',cat:'Math / Formula',
    t:'Feynman Squares',
    d:'Given an N x N grid of squares, how many distinct squares of all sizes can be formed? Input contains several lines, each with an integer N (1 <= N <= 100), ending with 0 (do not print output for 0).',
    cons:'1 <= N <= 100. Terminated by 0.',
    T:[
      ['2\n1\n8\n0','5\n1\n204'],
      ['3\n4\n5\n0','14\n30\n55']
    ]
  },
  {
    id:'NSTEPS',code:'NSTEPS',lv:'Medium',cat:'Patterns',
    t:'Number Steps',
    d:'Numbers are placed along two diagonals: y = x and y = x - 2 starting from (0,0) -> 0, (1,1) -> 1, (2,0) -> 2, (3,1) -> 3, (2,2) -> 4, etc. Given N test cases with coordinates x, y, print the number at (x, y) or "No Number".',
    cons:'0 <= x, y <= 10000.',
    T:[
      ['3\n4 2\n6 6\n3 4','6\n12\nNo Number'],
      ['4\n0 0\n1 1\n2 0\n5 3','0\n1\n2\n7']
    ]
  },
  {
    id:'AE00',code:'AE00',lv:'Medium',cat:'Combinatorics',
    t:'Rectangles',
    d:'Byteman has N unit squares. How many distinct rectangles (rotations considered identical) can he form using at most N squares? Input is a single integer N (1 <= N <= 10000).',
    cons:'1 <= N <= 10000.',
    T:[
      ['6','8'],
      ['1','1'],
      ['10','14']
    ]
  },
  {
    id:'LASTDIG',code:'LASTDIG',lv:'Medium',cat:'Modular Exp',
    t:'The Last Digit',
    d:'Given t test cases, each with integers a and b (0 <= a <= 20, 0 <= b <= 2147483000), print the last digit of a^b (0^0 = 1).',
    cons:'1 <= t <= 30; use fast modular exponentiation.',
    T:[
      ['2\n3 10\n6 2','9\n6'],
      ['4\n2 0\n7 3\n9 2\n5 100','1\n3\n1\n5']
    ]
  },
  {
    id:'CANDY',code:'CANDY',lv:'Medium',cat:'Greedy',
    t:'Candy I',
    d:'Given packets of candies, determine the minimum number of candy moves required so all packets have the same number of candies. If impossible, output -1. Input has multiple blocks: N, then N integers; terminates with -1.',
    cons:'1 <= N <= 10000. Terminates with -1.',
    T:[
      ['5\n1\n1\n1\n1\n6\n2\n3\n4\n-1','4\n-1'],
      ['3\n10\n20\n30\n-1','10']
    ]
  },
  {
    id:'FASHION',code:'FASHION',lv:'Medium',cat:'Greedy / Sorting',
    t:'Fashion Shows',
    d:'Given t test cases, each has N men and N women with hotness ratings on two lines. Pair them one-to-one to maximize the sum of products of each pair\'s ratings.',
    cons:'1 <= N <= 1000.',
    T:[
      ['2\n2\n1 1\n3 2\n3\n2 3 2\n1 3 2','5\n15'],
      ['1\n4\n1 2 3 4\n4 3 2 1','30']
    ]
  },
  {
    id:'ACODE',code:'ACODE',lv:'Medium',cat:'Dynamic Prog.',
    t:'Alphacode',
    d:'Letters A-Z are encoded as 1-26. Given a string of digits (ending with a line containing just "0"), count how many valid letter decodings exist for each string. Watch out for "0" (only valid as 10 or 20).',
    cons:'Length up to 5000. Terminated by 0.',
    T:[
      ['25114\n1111111111\n3333333333\n0','6\n89\n1'],
      ['10\n20\n120\n0','1\n1\n1']
    ]
  },
  {
    id:'COINS',code:'COINS',lv:'Medium',cat:'DP / Memoization',
    t:'Bytelandian Gold Coins',
    d:'A Bytelandian coin of value n can be exchanged for coins of values floor(n/2), floor(n/3), and floor(n/4), or sold directly for n dollars. Given one coin value n per line until EOF, print the maximum dollars obtainable.',
    cons:'0 <= n <= 10^9.',
    T:[
      ['12\n2','13\n2'],
      ['24\n100','27\n120']
    ]
  },
  {
    id:'ONP',code:'ONP',lv:'Medium',cat:'Stack / Parsing',
    t:'Transform the Expression',
    d:'Transform the algebraic expression with brackets into RPN (Reverse Polish Notation / postfix). Operators: +, -, *, /, ^ (priority order). Given t followed by t expressions.',
    cons:'1 <= t <= 100; length <= 400.',
    T:[
      ['3\n(a+(b*c))\n((a+b)*(z+x))\n((a+t)*((b+(a+c))^(c+d)))','abc*+\nab+zx+*\nat+bac++cd+^*'],
      ['1\n(x+(y*z))','xyz*+']
    ]
  },
  {
    id:'TOANDFRO',code:'TOANDFRO',lv:'Medium',cat:'Strings / Matrix',
    t:'To and Fro',
    d:'A message is written into a grid with C columns row by row alternating left-to-right and right-to-left, then read column by column top-to-bottom. Given C and the ciphertext (ending with 0), recover the original message.',
    cons:'2 <= C <= 20. Terminated by 0.',
    T:[
      ['5\ntoioynnkpheleaigshareconhtomesnlewx\n3\nttyohhieneesiaabss\n0','theresnoplacelikehomeonasnowynightx\nthisistheeasyoneab'],
      ['2\nabdc\n0','acbd']
    ]
  },
  {
    id:'PALIN',code:'PALIN',lv:'Medium',cat:'Strings / Greedy',
    t:'The Next Palindrome',
    d:'Given t test cases, each containing a positive integer K, output the smallest palindrome strictly greater than K.',
    cons:'K can have many digits (handle as string for large inputs).',
    T:[
      ['2\n808\n2133','818\n2222'],
      ['3\n99\n123\n12921','101\n131\n13031']
    ]
  },
  {
    id:'STAMPS',code:'STAMPS',lv:'Medium',cat:'Greedy / Sorting',
    t:'Stamps',
    d:'Raymond needs S stamps and has F friends, each willing to lend a given number of stamps. Find the minimum number of friends he needs to borrow from to get at least S stamps. Print "Scenario #i:" followed by the count or "impossible", then a blank line.',
    cons:'1 <= t <= 100.',
    T:[
      ['3\n100 6\n13 17 42 9 23 57\n99 6\n13 17 42 9 23 57\n1000 3\n100 200 300','Scenario #1:\n3\n\nScenario #2:\n2\n\nScenario #3:\nimpossible'],
      ['1\n10 2\n6 6','Scenario #1:\n2']
    ]
  },
  {
    id:'EIGHTS',code:'EIGHTS',lv:'Medium',cat:'Math / Pattern',
    t:'Triple Fat Ladies',
    d:'Find the k-th positive integer whose cube ends in 888. First line has t, followed by t lines each with k (1 <= k <= 2*10^12).',
    cons:'1 <= k <= 2 * 10^12.',
    T:[
      ['1\n1','192'],
      ['3\n1\n2\n3','192\n442\n692']
    ]
  },
  {
    id:'HANGOVER',code:'HANGOVER',lv:'Medium',cat:'Simulation / Math',
    t:'Hangover',
    d:'How many cards n are needed to achieve an overhang of at least c? The overhang of n cards is 1/2 + 1/3 + ... + 1/(n+1). Input has float c per line until 0.00. Output "n card(s)".',
    cons:'0.01 <= c <= 5.20. Terminated by 0.00.',
    T:[
      ['1.00\n3.71\n0.04\n5.19\n0.00','3 card(s)\n61 card(s)\n1 card(s)\n273 card(s)'],
      ['0.50\n0.00','1 card(s)']
    ]
  }
];

const TPL={
  python:'import sys\n\ndef solve():\n    data = sys.stdin.read().strip().split()\n    if not data:\n        return\n    # Write your solution\n    print()\n\nif __name__ == "__main__":\n    solve()\n',
  java:'import java.util.*;\nimport java.io.*;\n\npublic class Main {\n  public static void main(String[] args) throws Exception {\n    Scanner sc = new Scanner(System.in);\n    // Write your solution\n    \n  }\n}',
  cpp:'#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n  ios::sync_with_stdio(false);\n  cin.tie(nullptr);\n  // Write your solution\n  return 0;\n}',
  c:'#include <stdio.h>\n\nint main() {\n  // Write your solution\n  return 0;\n}',
  js:'// Use readline() for each input line and console.log() to output\nconst lines = [];\nwhile (true) {\n  const l = readline();\n  if (l === null) break;\n  lines.push(l);\n}\n// Write your solution\nconsole.log();'
};

S.cp='TEST';
S.cat='All';
S.cc=S.cc||{};
S.cs=S.cs||{};
S.codeHist=S.codeHist||[];
S.codeAI='';

function astAnalyze(code,lang){
 let c=code.replace(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g,'""');
 c=lang==='python'?c.replace(/#.*/g,''):c.replace(/\/\/.*/g,'');
 let depth=0,loops=0,branches=0,functions=0,recursion=false,logLoop=false;
 const lines=c.split('\n');
 // Detect defined function names and check self-recursion
 const fnNames=new Set();
 for(const m of c.matchAll(/\b(?:def|function)\s+([a-zA-Z_]\w*)|(?:int|long|void|bool|string|auto|double|float)\s+([a-zA-Z_]\w*)\s*\([^;]*\)\s*\{/g)){
   const name=m[1]||m[2];if(name&&name!=='main'&&name!=='solve')fnNames.add(name);
 }
 functions=fnNames.size;
 for(const fn of fnNames){
   const calls=c.match(new RegExp('\\b'+fn+'\\s*\\(','g'))||[];
   if(calls.length>=2)recursion=true;
 }
 if(lang==='python'){
   const lp=[];
   for(const ln of lines){
     if(!ln.trim())continue;
     const ind=ln.match(/^\s*/)[0].length;
     while(lp.length&&lp[lp.length-1]>=ind)lp.pop();
     if(/^\s*(for|while)\b/.test(ln)){loops++;lp.push(ind);depth=Math.max(depth,lp.length);if(/\/\/=\s*2|>>=\s*1|\*\s*2/.test(ln))logLoop=true;}
     else if(/\bfor\b.+\bin\b/.test(ln)){loops++;depth=Math.max(depth,lp.length+1);}
     if(/\b(if|elif|except|and|or)\b/.test(ln))branches++;
   }
 }else{
   const st=[];let pend=false;
   for(const m of c.matchAll(/\b(for|while)\b|\.(forEach|map|filter|reduce|some|every|includes|indexOf|find)\s*\(|[{}]/g)){
     const t=m[0],open=st.filter(Boolean).length;
     if(t==='{'){st.push(pend);pend=false;depth=Math.max(depth,st.filter(Boolean).length);}
     else if(t==='}')st.pop();
     else if(m[1]){loops++;pend=true;}
     else if(lang==='js'){loops++;depth=Math.max(depth,open+1);}
   }
   branches=(c.match(/\b(if|else\s+if|case|catch|\?)\b|&&|\|\|/g)||[]).length;
   logLoop=/\/=\s*2|>>=\s*1|\*=\s*2|\/\s*2\b/.test(c);
 }
 const sorts=/\.sort\s*\(|\bsorted\s*\(|\bsort\s*\(|\bArrays\.sort|\bCollections\.sort/.test(c);
 const memo=/\bmemo\b|\bcache\b|\bdp\b|@lru_cache|@cache/.test(c);
 const time=(recursion&&!memo&&branches>=1)?'O(2^n)':depth>=3?'O(n³)':depth===2?'O(n²)':sorts?'O(n log n)':(depth===1&&logLoop)?'O(log n)':(depth===1||recursion)?'O(n)':'O(1)';
 const space=(/new\s+\w+\s*[\[<(]|\bMap\b|\bSet\b|HashMap|HashSet|ArrayList|vector<|unordered_|\bmap<|\bset<|=\s*\[\s*\]|=\s*\{\s*\}|\bdict\(|\bset\(|\.split\(|\bmalloc\b|\[[^\]]+\bfor\b/.test(c)||recursion)?'O(n)':'O(1)';
 const cyclomatic=1+branches+loops;
 const grade=time==='O(1)'||time==='O(log n)'||time==='O(n)'||time==='O(n log n)'?100:time==='O(n²)'?65:35;
 return {time,space,depth,loops,branches,functions,recursion,cyclomatic,grade};
}

const JSsrc='onmessage=e=>{const outs=e.data.inputs.map(inp=>{const L=inp.split("\\n");let i=0;const out=[],pr=(...a)=>out.push(a.join(" "));try{new Function("readline","console","print",e.data.code)(()=>i<L.length?L[i++]:null,{log:pr},pr)}catch(x){return "ERR: "+x.message}return out.join("\\n")});postMessage({outs})}';
const PYsrc='importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");onmessage=async e=>{try{const py=await loadPyodide(),outs=[];for(const inp of e.data.inputs){py.globals.set("SRC",e.data.code);py.globals.set("INP",inp);outs.push(py.runPython("import sys,io\\nsys.stdin=io.StringIO(INP)\\nsys.stdout=io.StringIO()\\ntry:\\n exec(SRC,{\'__name__\':\'__main__\'})\\nexcept BaseException as ex:\\n print(\'ERR: \'+repr(ex))\\nsys.stdout.getvalue()"))}postMessage({outs})}catch(x){postMessage({err:String(x)})}}';

function work(src,msg,ms,why){return new Promise(res=>{let w;try{w=new Worker(URL.createObjectURL(new Blob([src])));}catch(x){res({err:'Web Workers unavailable. Serve the app over HTTP.'});return;}
 const t=setTimeout(()=>{w.terminate();res({err:why})},ms);w.onmessage=e=>{clearTimeout(t);w.terminate();res(e.data)};w.onerror=e=>{clearTimeout(t);w.terminate();res({err:e.message})};w.postMessage(msg);});}

async function runInputs(lang,code,inputs){
 if(lang==='js')return work(JSsrc,{code,inputs},4000,'Time limit exceeded (4 s). Check for an infinite loop.');
 if(lang==='python')return work(PYsrc,{code,inputs},45000,'Python took too long to load or run. Check your internet connection.');
 const base=(localStorage.getItem('sl_run')||'https://ce.judge0.com').replace(/\/$/,'');
 try{const outs=await Promise.all(inputs.map(async i=>{const r=await fetch(base+'/submissions?base64_encoded=false&wait=true',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source_code:code,language_id:J0[lang],stdin:i})}),j=await r.json();return j.compile_output?'ERR: '+j.compile_output:j.stderr?'ERR: '+j.stderr:(j.stdout||'');}));return {outs};}
 catch(x){return {err:'Could not reach Judge0 runner ('+base+'). Check your internet or configure a runner URL.'};}}

const nm=s=>String(s||'').replace(/\r/g,'').trim().split('\n').map(x=>x.trim()).join('\n');

async function runCode(){
  const p=PROBS.find(x=>x.id===S.cp)||PROBS[0];
  const code=document.getElementById('code').value;
  const o=document.getElementById('cout');
  o.innerHTML='<p class="muted">Running against Sphere Engine test cases…</p>';
  const r=await runInputs(S.lang,code,p.T.map(t=>t[0]));
  if(r.err){o.innerHTML=`<div class="tr f"><span>${esc(r.err)}</span></div>`;return;}
  const ok=r.outs.map((v,i)=>nm(v)===nm(p.T[i][1]));
  const pass=ok.filter(Boolean).length;
  const A=astAnalyze(code,S.lang);
  const cx=A.grade;
  const score=Math.round(pass/ok.length*70+(pass===ok.length?cx*.3:0));
  if(pass===ok.length){
    S.cs[p.id]=Math.max(S.cs[p.id]||0,score);
    const v=Object.values(S.cs);
    S.pri.code=Math.round(v.reduce((a,b)=>a+b,0)/v.length);
  }
  const sub={problem_id:p.id,level:p.lv,language:S.lang,code,passed_tests:pass,total_tests:ok.length,time_complexity:A.time,space_complexity:A.space,score,all_passed:pass===ok.length,created_at:new Date().toISOString()};
  S.codeHist.unshift(sub);
  if(typeof sbSaveCoding==='function')sbSaveCoding(sub);
  if(pass===ok.length)notify('Solved ['+p.code+']: '+p.t+' ('+score+'/100)');
  o.innerHTML=ok.map((k,i)=>`<div class="tr ${k?'p':'f'}"><span>Test ${i+1}: ${k?'Accepted':'Wrong Answer'}</span><span class="small">${k?'':('got “'+esc(nm(r.outs[i]).slice(0,120))+'”, expected “'+esc(nm(p.T[i][1]).slice(0,120))+'”')}</span></div>`).join('')+
  `<div class="row" style="flex-wrap:wrap;margin:10px 0"><span class="chip b">Time ${A.time}</span><span class="chip b">Space ${A.space}</span><span class="chip p">Cyclomatic M=${A.cyclomatic}</span>${A.recursion?'<span class="chip a">Recursion</span>':''}<span class="chip ${score>=80?'g':'a'}">Score ${score}/100</span></div>
  <p class="small muted">AST metrics: ${A.loops} loop(s), ${A.branches} branch(es), nesting depth ${A.depth}, ${pass}/${ok.length} passed. ${pass===ok.length?'PRI Coding score is now <b>'+S.pri.code+'</b>.':''}</p>`;
}

async function codeHint(){
  const p=PROBS.find(x=>x.id===S.cp)||PROBS[0];
  const box=document.getElementById('cai');if(!box)return;
  box.innerHTML='<p class="small muted">Generating hint…</p>';
  try{
    const txt=await aiText('',[{role:'user',content:`Problem: [${p.code}] ${p.t}\n${p.d}\nLanguage: ${S.lang}\nGive one concise algorithmic hint without full code.`}],'code_hint');
    box.innerHTML=`<div class="explain" style="margin:0">${fmtAI(txt)}</div>`;
  }catch(e){
    box.innerHTML=`<div class="explain" style="margin:0">Hint service unavailable right now. Focus on the problem category: <b>${esc(p.cat)}</b> and constraints: ${esc(p.cons)}</div>`;
  }
}

async function codeReview(){
  const p=PROBS.find(x=>x.id===S.cp)||PROBS[0];
  const code=(document.getElementById('code')&&document.getElementById('code').value)||'';
  const box=document.getElementById('cai');if(!box)return;
  box.innerHTML='<p class="small muted">Reviewing code with Groq Llama 3.3 70B…</p>';
  try{
    const txt=await aiText('',[{role:'user',content:`Problem: [${p.code}] ${p.t}\n${p.d}\nLanguage: ${S.lang}\n\nStudent Code:\n\`\`\`${S.lang}\n${code}\n\`\`\`\n\nReview correctness, edge cases, exact Big-O time & space complexity, and optimization tips.`}],'code_review');
    box.innerHTML=`<div class="explain" style="margin:0">${fmtAI(txt)}</div>`;
  }catch(e){
    box.innerHTML=`<div class="explain" style="margin:0">Configure <code>GROQ_API_KEY</code> in Supabase secrets (or Profile) for detailed code reviews.</div>`;
  }
}

P.coding=()=>{
  const cats=['All',...new Set(PROBS.map(x=>x.cat))];
  const filtered=S.cat==='All'?PROBS:PROBS.filter(x=>x.cat===S.cat);
  const p=PROBS.find(x=>x.id===S.cp)||filtered[0]||PROBS[0];
  const k=p.id+':'+S.lang;
  const curLang=LANGS.find(l=>l[0]===S.lang)||LANGS[0];
  const solvedCount=Object.keys(S.cs||{}).length;
  return shell('coding',`
  <div class="row" style="justify-content:space-between;flex-wrap:wrap">
    <div><h1>Coding Practice</h1><p class="muted">Curated Sphere Engine (SPOJ) medium-level classic problems across ${LANGS.length} languages with live evaluation &amp; complexity review.</p></div>
    <div class="row"><span class="chip g">${solvedCount} / ${PROBS.length} Solved</span><span class="chip b">PRI Code: ${S.pri.code}</span></div>
  </div>
  <div class="plist">${cats.map(c=>`<button class="${c===S.cat?'on':''}" data-act="ccat" data-id="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div class="plist">${filtered.map(x=>`<button class="${x.id===p.id?'on':''}" data-act="cpick" data-id="${x.id}"><b>${x.code}</b> · ${esc(x.t)}${S.cs[x.id]!=null?' ✓':''}</button>`).join('')}</div>
  <div class="row" style="flex-wrap:wrap;gap:8px">
    <span class="small muted">Language:</span>
    ${LANGS.map(l=>`<button class="btn ${l[0]===S.lang?'p':'o'} sm" data-act="clang" data-id="${l[0]}"><img src="${l[2]}" alt="${l[1]}" style="width:16px;height:16px">${l[1]}</button>`).join('')}
  </div>
  <div class="two" style="grid-template-columns:1.15fr .85fr;align-items:start">
    <div class="card">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;margin-bottom:8px">
        <h3 style="margin:0"><span class="chip p">${p.code}</span> ${esc(p.t)}</h3>
        <span class="chip a">${esc(p.cat)} · ${p.lv}</span>
      </div>
      <p style="margin-bottom:10px">${esc(p.d)}</p>
      <div class="small muted" style="margin-bottom:10px"><b>Constraints:</b> ${esc(p.cons)}</div>
      <div class="two" style="gap:10px;margin-bottom:12px">
        <div><div class="small muted">Sample Input</div><pre style="background:var(--bg);padding:8px;border-radius:8px;margin-top:4px;font-size:12px;overflow:auto">${esc(p.T[0][0])}</pre></div>
        <div><div class="small muted">Sample Output</div><pre style="background:var(--bg);padding:8px;border-radius:8px;margin-top:4px;font-size:12px;overflow:auto">${esc(p.T[0][1])}</pre></div>
      </div>
      <div class="row" style="justify-content:space-between;margin-bottom:6px">
        <span class="row small muted"><img src="${curLang[2]}" alt="" style="width:16px;height:16px"> Editor (${curLang[1]})</span>
        <span class="small muted">SPOJ / Sphere Engine stdin-stdout</span>
      </div>
      <textarea class="rt code" id="code" data-cc="${k}" spellcheck="false" aria-label="Code editor">${esc(S.cc[k]!=null?S.cc[k]:TPL[S.lang])}</textarea>
      <div class="row" style="margin-top:10px;flex-wrap:wrap">
        <button class="btn p" data-act="crun">Run &amp; Evaluate</button>
        <button class="btn o" data-act="chint">Get Hint</button>
        <button class="btn o" data-act="creview">Review Code</button>
        <button class="btn o sm" data-act="creset">Reset</button>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:16px">
      <div class="card">
        <h3>Judge Results</h3>
        <div id="cout"><p class="muted">Run your program to evaluate against all Sphere Engine test cases.</p></div>
        <p class="small muted" style="margin-top:10px">Python &amp; JavaScript execute in-browser (Pyodide / Web Worker). Java, C++, and C run via Judge0 CE sandbox.</p>
      </div>
      <div class="card">
        <h3>Mentor Feedback &amp; Hints</h3>
        <div id="cai"><p class="small muted">Click <b>Get Hint</b> for a nudge or <b>Review Code</b> for a Groq Llama 3.3 70B complexity &amp; edge-case review.</p></div>
      </div>
      <div class="card">
        <h3>Recent Submissions</h3>
        ${(S.codeHist||[]).length?`<table class="tbl"><thead><tr><th>Problem</th><th>Lang</th><th>Tests</th><th>Status</th></tr></thead><tbody>${S.codeHist.slice(0,6).map(s=>`<tr><td><b>${esc(s.problem_id)}</b></td><td>${esc(s.language)}</td><td>${s.passed_tests}/${s.total_tests}</td><td><span class="chip ${s.all_passed?'g':'r'}">${s.all_passed?'AC':'WA'}</span></td></tr>`).join('')}</tbody></table>`:'<p class="small muted">No submissions yet.</p>'}
      </div>
    </div>
  </div>`);
};

document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.cc;if(k)S.cc[k]=e.target.value;});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-act]');if(!t)return;
  const a=t.dataset.act;
  if(a==='ccat'){S.cat=t.dataset.id;const first=PROBS.find(x=>S.cat==='All'||x.cat===S.cat);if(first)S.cp=first.id;render();}
  else if(a==='cpick'){S.cp=t.dataset.id;render();}
  else if(a==='clang'){S.lang=t.dataset.id;render();}
  else if(a==='crun')runCode();
  else if(a==='chint')codeHint();
  else if(a==='creview')codeReview();
  else if(a==='creset'){delete S.cc[S.cp+':'+S.lang];render();}
});
