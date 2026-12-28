/* voice.js - Real-time Voice Interpreter & Spoken Tutor (Web Speech API + Groq Whisper + Groq Llama 3.1 8B Instant) */
const VOICE_LANGS=[
  ['en-IN','English (India)'],['en-US','English (US)'],['hi-IN','Hindi'],['ta-IN','Tamil'],
  ['te-IN','Telugu'],['kn-IN','Kannada'],['ml-IN','Malayalam'],['bn-IN','Bengali'],
  ['es-ES','Spanish'],['fr-FR','French'],['de-DE','German'],['ja-JP','Japanese'],['ar-SA','Arabic']
];
const vName=code=>(VOICE_LANGS.find(l=>l[0]===code)||['','English'])[1];

let _vRec=null,_vMr=null,_vChunks=[],_vListening=false;

async function voiceInterpret(text){
  const src=String(text||'').trim();
  if(!src){toast('Speak or type text first');return;}
  S.voiceBusy=true;render();
  try{
    let out='';
    if(S.voiceMode==='tutor'){
      out=await aiText('',[{role:'user',content:src}],'voice_turn',{targetLang:vName(S.voiceTgt)});
    }else{
      out=await aiText('',[{role:'user',content:src}],'translate',{sourceLang:vName(S.voiceSrc),targetLang:vName(S.voiceTgt)});
    }
    const entry={mode:S.voiceMode,source_lang:S.voiceSrc,target_lang:S.voiceTgt,source_text:src,translated_text:out,created_at:new Date().toISOString()};
    S.voiceLog.unshift(entry);
    if(typeof sbSaveVoiceSession==='function')sbSaveVoiceSession(entry);
    if(S.voiceAutoSpeak)speak(out,S.voiceMode==='tutor'?S.voiceSrc:S.voiceTgt);
  }catch(e){
    console.warn('voice error',e);
    toast('Configure GROQ_API_KEY in Supabase secrets (or Profile) to run Voice Interpreter.');
  }
  S.voiceBusy=false;if(S.route==='voice')render();
}

async function voiceToggleLive(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(_vListening){
    _vListening=false;
    if(_vRec)try{_vRec.stop();}catch(e){}
    if(_vMr&&_vMr.state!=='inactive')try{_vMr.stop();}catch(e){}
    render();return;
  }
  if(SR){
    _vListening=true;render();
    _vRec=new SR();
    _vRec.lang=S.voiceSrc;
    _vRec.interimResults=true;
    _vRec.continuous=false;
    _vRec.onresult=ev=>{
      let t='';for(const r of ev.results)t+=r[0].transcript;
      const el=document.getElementById('v-in');if(el)el.value=t;
    };
    _vRec.onend=()=>{
      _vListening=false;_vRec=null;
      const el=document.getElementById('v-in');
      if(el&&el.value.trim())voiceInterpret(el.value.trim());
      else if(S.route==='voice')render();
    };
    _vRec.onerror=()=>{_vListening=false;_vRec=null;toast('Could not capture speech. Allow mic access or use Upload Audio.');if(S.route==='voice')render();};
    _vRec.start();
    return;
  }
  // Fallback: record audio and send to Groq Whisper
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true});
    _vChunks=[];
    _vMr=new MediaRecorder(st);
    _vMr.ondataavailable=e=>_vChunks.push(e.data);
    _vMr.onstop=async()=>{
      st.getTracks().forEach(x=>x.stop());
      const blob=new Blob(_vChunks,{type:'audio/webm'});
      toast('Transcribing with Groq Whisper…');
      try{
        const txt=await aiTranscribeBlob(blob,S.voiceSrc);
        const el=document.getElementById('v-in');if(el)el.value=txt;
        if(txt.trim())await voiceInterpret(txt.trim());
      }catch(err){toast('Whisper transcription unavailable. Check GROQ_API_KEY.');}
    };
    _vListening=true;_vMr.start();render();
  }catch(e){toast('Allow microphone access to use Voice Interpreter');}
}

async function voiceUploadAudio(file){
  if(!file)return;
  S.voiceBusy=true;render();
  try{
    const txt=await aiTranscribeBlob(file,S.voiceSrc);
    if(txt.trim()){
      const el=document.getElementById('v-in');if(el)el.value=txt;
      S.voiceBusy=false;
      await voiceInterpret(txt.trim());
      return;
    }
    toast('No speech detected in audio file');
  }catch(e){
    console.warn('whisper upload failed',e);
    toast('Audio transcription failed. Ensure GROQ_API_KEY is configured in Supabase secrets.');
  }
  S.voiceBusy=false;if(S.route==='voice')render();
}

P.voice=()=>{
  const latest=(S.voiceLog||[])[0];
  return shell('voice',`
  <div class="row" style="justify-content:space-between;flex-wrap:wrap">
    <div><h1>Voice Interpreter</h1><p class="muted">Real-time speech-to-speech translation &amp; spoken interview coach powered by Web Speech API, Groq Whisper &amp; Llama 3.1 8B Instant.</p></div>
    <div class="plist">
      <button class="${S.voiceMode==='interpreter'?'on':''}" data-act="vmode" data-m="interpreter">Translate Mode</button>
      <button class="${S.voiceMode==='tutor'?'on':''}" data-act="vmode" data-m="tutor">Spoken Coach</button>
    </div>
  </div>
  <div class="two" style="grid-template-columns:1.1fr .9fr;align-items:start">
    <div class="card">
      <h3>Live Speech Console</h3>
      <div class="row" style="flex-wrap:wrap;gap:10px;margin-bottom:14px">
        <div class="grow" style="min-width:160px"><label class="small muted" for="v-src">Speak Language</label><select id="v-src" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--border);background:var(--bg);margin-top:4px">${VOICE_LANGS.map(l=>`<option value="${l[0]}" ${l[0]===S.voiceSrc?'selected':''}>${l[1]}</option>`).join('')}</select></div>
        ${S.voiceMode==='interpreter'?`<button class="btn o sm" data-act="vswap" style="margin-top:18px" title="Swap languages">⇄</button><div class="grow" style="min-width:160px"><label class="small muted" for="v-tgt">Target Language</label><select id="v-tgt" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--border);background:var(--bg);margin-top:4px">${VOICE_LANGS.map(l=>`<option value="${l[0]}" ${l[0]===S.voiceTgt?'selected':''}>${l[1]}</option>`).join('')}</select></div>`:''}
      </div>
      <div style="text-align:center;padding:22px;border-radius:14px;background:var(--bg);border:1px dashed var(--border);margin-bottom:14px">
        <button class="v-mic ${_vListening?'on':''}" data-act="vlive" aria-label="Start or stop live voice">${ic('mic',32)}</button>
        <div class="small" style="margin-top:10px;font-weight:700">${_vListening?'Listening… speak now (click to stop)':S.voiceBusy?'Processing with Groq…':'Tap microphone to speak'}</div>
        <div class="row" style="justify-content:center;margin-top:10px;flex-wrap:wrap">
          <input type="file" id="v-audio" accept="audio/*" class="hide">
          <button class="btn o sm" data-act="vupload">${ic('upload',14)} Transcribe Audio (Whisper)</button>
          <label class="small row" style="cursor:pointer"><input type="checkbox" id="v-auto" ${S.voiceAutoSpeak?'checked':''}> Auto-speak output</label>
        </div>
      </div>
      <label class="small muted" for="v-in">Transcript / Input</label>
      <textarea class="rt" id="v-in" rows="3" style="min-height:90px;font-family:inherit;font-size:13.5px" placeholder="${S.voiceMode==='interpreter'?'Speak or type text to translate...':'Ask an interview or technical question aloud...'}"></textarea>
      <div class="row" style="margin-top:10px">
        <button class="btn p" data-act="vsend" ${S.voiceBusy?'disabled':''}>${S.voiceMode==='interpreter'?'Interpret & Speak':'Ask Coach'}</button>
        ${latest?`<button class="btn o sm" data-act="vreplay">Replay Last Output</button>`:''}
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:16px">
      <div class="card">
        <h3>Latest Output</h3>
        ${latest?`<div style="padding:12px;border-radius:10px;background:var(--primary-soft);margin-bottom:10px"><div class="small muted">${esc(vName(latest.source_lang))} · ${latest.mode==='tutor'?'Question':'Original'}</div><b>${esc(latest.source_text)}</b></div>
        <div style="padding:12px;border-radius:10px;background:var(--green-soft)"><div class="small muted">${latest.mode==='tutor'?'Coach Response':esc(vName(latest.target_lang))}</div><div style="font-size:15px;font-weight:600;margin-top:4px">${esc(latest.translated_text)}</div></div>`:'<p class="muted small">Your live interpretation or spoken coach reply will appear here.</p>'}
      </div>
      <div class="card">
        <h3>Session History</h3>
        ${(S.voiceLog||[]).length?`<div style="display:grid;gap:8px;max-height:280px;overflow:auto">${S.voiceLog.slice(0,12).map(x=>`<div style="padding:9px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)"><div class="row" style="justify-content:space-between"><span class="chip ${x.mode==='tutor'?'p':'b'}">${x.mode==='tutor'?'Coach':esc(vName(x.source_lang).split(' ')[0]+' → '+vName(x.target_lang).split(' ')[0])}</span><button class="small" style="color:var(--primary);font-weight:600" data-act="vspeak" data-t="${esc(x.translated_text)}" data-l="${x.mode==='tutor'?x.source_lang:x.target_lang}">▶ Play</button></div><div class="small muted" style="margin-top:4px">${esc(x.source_text)}</div><div class="small" style="font-weight:600;margin-top:2px">${esc(x.translated_text)}</div></div>`).join('')}</div>`:'<p class="small muted">No voice sessions yet.</p>'}
      </div>
    </div>
  </div>`);
};

document.addEventListener('change',e=>{
  if(e.target.id==='v-src')S.voiceSrc=e.target.value;
  else if(e.target.id==='v-tgt')S.voiceTgt=e.target.value;
  else if(e.target.id==='v-auto')S.voiceAutoSpeak=e.target.checked;
  else if(e.target.id==='v-audio'&&e.target.files[0])voiceUploadAudio(e.target.files[0]);
});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-act]');if(!t)return;
  const a=t.dataset.act;
  if(a==='vmode'){S.voiceMode=t.dataset.m;render();}
  else if(a==='vswap'){const x=S.voiceSrc;S.voiceSrc=S.voiceTgt;S.voiceTgt=x;render();}
  else if(a==='vlive')voiceToggleLive();
  else if(a==='vupload'){const f=document.getElementById('v-audio');if(f)f.click();}
  else if(a==='vsend'){const el=document.getElementById('v-in');voiceInterpret(el?el.value:'');}
  else if(a==='vreplay'){const l=(S.voiceLog||[])[0];if(l)speak(l.translated_text,l.mode==='tutor'?l.source_lang:l.target_lang);}
  else if(a==='vspeak')speak(t.dataset.t,t.dataset.l);
});
