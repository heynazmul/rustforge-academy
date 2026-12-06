(() => {
"use strict";
const data = globalThis.RUSTFORGE_ZERO;
const coaching = globalThis.RF_COACH ?? {};
const el = (id) => document.getElementById(id);
const key = "rustforge-zero-v1";
const map = Object.fromEntries(data.map(x => [x.id, x]));
const intervals = [1,3,7];
const day = 86400000;
const bn = new Intl.NumberFormat("bn-BD",{useGrouping:false});
const arrow = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
let state = {work:{}, checks:{}, notes:{}, recall:{}, review:{}, predicted:{}, last:data[0].id};
try {
  const s=JSON.parse(localStorage.getItem(key)||"null");
  if(s && typeof s==="object"){
    for(const k of ["work","checks","notes","recall","review","predicted"]){if(s[k] && typeof s[k]==="object" && !Array.isArray(s[k])) state[k]=s[k];}
    if(map[s.last]) state.last=s.last;
  }
} catch {}
const resumeAt=state.last;
let active, job;
const escape = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const inline = (s) => String(s).split("`").map((piece,i) => i%2 ? "<code>"+escape(piece)+"</code>" : escape(piece)).join("");
const safeSave = () => {try{ localStorage.setItem(key,JSON.stringify(state)); return true;}catch{ return false; }};
const finished = id => !!(state.checks[id]&&state.recall[id]);
const due = id => !!(state.review[id]?.due && state.review[id].due<=Date.now());
const phase = n => n<2 ? "১ · হাতে-কলমে শুরু" : n<8 ? "২ · Rust-এর ভিত্তি" : n<15 ? "৩ · ছোট প্রজেক্টের প্রস্তুতি" : n<20 ? "৪ · ওয়েব ও Laravel Rust" : "৫ · Platform Engineering";
const norm = s => s.replace(/\r\n/g,"\n").trimEnd();
function outline() {
  const total=data.filter(x=>finished(x.id)).length;
  el("progress").max=data.length; el("progress").value=total;
  el("progress").setAttribute("aria-label","কোর্সের অগ্রগতি");
  el("progress-text").textContent=bn.format(total)+" / "+bn.format(data.length)+" পাঠ শেষ";
  let old="";
  el("outline").innerHTML=data.map((x,i)=>{
    const heading=phase(i);
    const header=old===heading?"":"<h3>"+heading+"</h3>"; old=heading;
    return header+'<a href="#'+x.id+'" '+(x.id===active?'aria-current="page"':'')+ '><span>'+(finished(x.id)?"✓":bn.format(i+1))+'</span>'+escape(x.title)+(due(x.id)?'<small class="delayed">রিভিউ</small>':'')+'</a>';
  }).join("");
}
function status(msg) {
  el("status").textContent=msg;
}
function result(msg, kind) {
  el("output").textContent=msg;
  el("output").className=kind||"";
}
function update() {
  if(!safeSave()) status("এই browser-এ progress সংরক্ষণ বন্ধ আছে।");
  outline();
}
function hasPassed(x, res) {
  if(!res.success) return false;
  const stdout = typeof res.stdout==="string" ? res.stdout : "";
  if(x.out.startsWith("@tests:")){
    const needed=Number(x.out.split(":")[1]);
    const matches=stdout.match(/test result: ok\.\s+(\d+) passed;\s+0 failed/);
    return !!matches && Number(matches[1])>=needed;
  }
  return norm(stdout)===x.out;
}
async function compile(check) {
  const x=map[active];
  const editor=el("editor"), code=editor.value;
  if(!code.trim() || code.length>30000){ status("১ থেকে ৩০,০০০ অক্ষরের মধ্যে Rust কোড লিখো।"); return; }
  if(job) return;
  const c=new AbortController(); job=c;
  el("run").disabled=el("check").disabled=true;
  editor.readOnly=true;
  result("Rust compiler চলছে…");
  status(check?"Exercise-এর ফল মিলিয়ে দেখছি।":"তোমার কোড চালানো হচ্ছে।");
  const timer=setTimeout(()=>c.abort(),22000);
  try{
    const resp=await fetch("https://play.rust-lang.org/execute",{
      method:"POST",headers:{"Content-Type":"application/json"},credentials:"omit",referrerPolicy:"no-referrer",signal:c.signal,
      body:JSON.stringify({channel:"stable",mode:"debug",edition:"2021",crateType:"bin",tests:x.out.startsWith("@tests:"),code,backtrace:false})
    });
    if(!resp.ok) throw new Error("HTTP "+resp.status);
    const v=await resp.json();
    if(job!==c||active!==x.id) return;
    if(typeof v.success!=="boolean") throw new Error("Unexpected response");
    result([v.stdout,v.stderr].filter(Boolean).join("\n") || "(কোনো output নেই)",v.success?"good":"bad");
    if(check && hasPassed(x,v)){
      state.checks[x.id]=true; status("Exercise পাস। "+(state.recall[x.id]?"পাঠ শেষ!":"মনে করে উত্তর দাও, তারপর পাঠ শেষ।")); update();
    }else if(check && v.success){
      status("ফলটা এখনও মেলেনি। চাওয়া ফল "+(x.out.startsWith("@tests:")?"অন্তত "+x.out.split(":")[1]+" passing tests।":JSON.stringify(x.out)+"।"));
    }else{
      status(v.success?"Run সফল। Exercise যাচাই করতে Check চাপো।":"Compiler বা test ব্যর্থ। নিচের output পড়ে ঠিক করে আবার চেষ্টা করো।");
    }
  }catch(err){
    if(job!==c||active!==x.id) return;
    status("Rust Playground-এর সঙ্গে সংযোগ হলো না।");
    result("Retry করো, অথবা নিচে Rust Playground খুলে কোড চালাও। API কাজ না করলে পাঠের progress অনুমান করে দেওয়া হয় না।","bad");
  }finally{
    clearTimeout(timer);
    if(job===c){job=null;el("run").disabled=el("check").disabled=false;editor.readOnly=false;}
  }
}
function render() {
  if(job){job.abort();job=null;}
  const slug=location.hash.slice(1);
  active=map[slug]?slug:data[0].id;
  const x=map[active], i=data.indexOf(x), [q,choices,correct]=x.quiz;
  if(slug===active){state.last=active;safeSave();}
  document.title=x.title+" · RustForge Academy";
  const lab=x.starter===undefined
    ? '<section class="lab doc-lab"><span class="eyebrow">LOCAL LAB / নিজে যাচাই</span><h2>এবার হাতে-কলমে</h2><ol>'+x.steps.map(s=>"<li>"+inline(s)+"</li>").join("")+'</ol><pre>'+escape(x.commands)+'</pre><label class="local-check"><input id="local-pass" type="checkbox" '+(state.checks[x.id]?"checked":"")+'> '+escape(x.proof)+'</label><p class="storage-note">এটি নিজের করা যাচাই; সাইট তোমার কম্পিউটারে test চালায় না।</p><p id="status" role="status"></p></section>'
    : '<section class="lab" aria-label="Rust অনুশীলন"><div class="terminal-head"><span>'+(x.out.startsWith("@tests:")?"lib.rs / TESTS":"main.rs")+'</span><span>RUST / STABLE</span></div><textarea id="editor" aria-label="Rust কোড" spellcheck="false" autocorrect="off" autocapitalize="off"></textarea><div class="lab-actions"><button class="primary" id="run"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11L13 8z"/></svg> Run <span>· চালাও</span></button><button id="check">Check <span>· মিলিয়ে দেখো</span></button><button id="reset">আগের কোড</button></div><div class="lab-output"><h2>OUTPUT</h2><p id="status" role="status">'+(state.checks[x.id]?'আগে এই exercise পাস করেছ।':'Run দিয়ে শুরু করো।')+'</p><pre id="output" tabindex="0" aria-label="Compiler output"></pre></div><div class="lab-foot">Run / Check চাপলে কেবল editor-এর কোড Rust Playground-এ যায়। API key বা ব্যক্তিগত তথ্য লিখো না। <a id="playground" href="https://play.rust-lang.org/" target="_blank" rel="noopener noreferrer">Playground-এ খোলো</a></div></section>';
  const ex=x.example;
  const example='<section class="example"><div class="example-title"><h2>উদাহরণ: '+escape(ex[0])+'</h2></div><p>'+escape(ex[1])+'</p><pre class="example-code">'+escape(ex[2])+'</pre><div class="example-result"><strong>কী হবে?</strong><code>'+escape(ex[3])+'</code></div></section>';
  const guide=Object.hasOwn(coaching,x.id)?coaching[x.id]:null;
  const prediction=guide
    ? '<form class="prediction" id="prediction"><h2>এবার ফলটা আগে বলো</h2><p>'+inline(guide.scenario)+'</p><fieldset><legend>'+inline(guide.question)+'</legend><div class="guess-options">'+guide.choices.map((choice,j)=>'<label><input type="radio" name="guess" value="'+j+'" required '+(state.predicted[x.id]===true&&j===guide.answer?'checked':'')+'> <span>'+inline(choice)+'</span></label>').join("")+'</div></fieldset><button type="submit">আন্দাজ মিলিয়ে দেখো</button><output id="prediction-result" role="status">'+(state.predicted[x.id]===true?'মিলেছে। '+inline(guide.why):'')+'</output></form>'
    : '';
  const steps=guide?'<ol class="guided-steps">'+guide.steps.map(step=>'<li>'+inline(step)+'</li>').join("")+'</ol>':'';
  const expected=x.starter===undefined ? '' : '<details class="expected"><summary>কাঙ্ক্ষিত ফল দেখো</summary><pre>'+escape(x.out.startsWith("@tests:")?x.out.split(":")[1]+" tests passed":x.out)+'</pre></details>';
  const hints=x.hints?'<details class="hints"><summary>আটকে গেছ? ইঙ্গিত দেখো</summary><ol>'+x.hints.map(h=>"<li>"+inline(h)+"</li>").join("")+'</ol><details><summary>সমাধানের উদাহরণ দেখো</summary><pre class="hint-code">'+escape(x.solution)+'</pre></details></details>':'';
  const recall='<section class="closure" id="recall"><form class="recall" id="quiz"><h2>মনে আছে? একবার মিলিয়ে নাও</h2><fieldset><legend>'+inline(q)+'</legend>'+choices.map((v,j)=>'<label><input required type="radio" name="answer" value="'+j+'"> '+inline(v)+'</label>').join("")+'</fieldset><button type="submit">উত্তর যাচাই</button><output id="quiz-result" role="status">'+(state.recall[x.id]?"আগে ঠিক উত্তর দিয়েছ।":"")+'</output></form><details class="notebook"><summary>নিজের ভাষায় নোট রাখো</summary><label for="note">আজ কী শিখলে? কোন জায়গায় আটকে গিয়েছিলে?</label><textarea id="note" rows="3"></textarea><p class="storage-note">কোড, নোট ও অগ্রগতি এই browser-এ থাকে।</p></details><a class="doc-link" href="'+escape(x.docs)+'" target="_blank" rel="noopener noreferrer">অফিসিয়াল docs</a></section>';
  el("lesson").innerHTML=
    '<header class="intro"><div class="breadcrumb">'+phase(i)+'</div><h1>'+escape(x.title)+'</h1><p>'+escape(x.goal)+'</p><div class="lesson-meta"><span>পাঠ '+bn.format(i+1)+' / '+bn.format(data.length)+'</span><span>'+bn.format(x.min)+' মিনিট</span><span>'+(x.starter===undefined?'নিজের কম্পিউটারে':'ব্রাউজারেই প্র্যাকটিস')+'</span></div></header>'+
    '<div class="columns"><article class="read" id="explain"><section class="explanation"><h2>এক মিনিটে বুঝে নাও</h2>'+x.parts.map(p=>"<p>"+inline(p)+"</p>").join("")+'</section>'+example+prediction+
    '<section class="challenge"><h2>এবার তুমি করে দেখো</h2><p>'+inline(x.task)+'</p>'+steps+'<a class="practice-link" href="#practice" id="jump-practice">অনুশীলনে যাও '+arrow+'</a>'+expected+hints+'</section></article>'+
    '<div id="practice" class="practice" tabindex="-1">'+lab+'</div>'+recall+'</div>'+
    '<nav class="below" aria-label="আগের ও পরের পাঠ">'+(i?'<a class="pill" href="#'+data[i-1].id+'">← আগের পাঠ</a>':'')+(i+1<data.length?'<a class="pill primary" href="#'+data[i+1].id+'">পরের পাঠ '+arrow+'</a>':'<a class="pill primary" href="../starter-kits.html">Starter Workshop '+arrow+'</a>')+'</nav>';
  el("jump-practice").onclick=e=>{e.preventDefault();el("practice").focus();el("practice").scrollIntoView({block:"nearest"});};
  outline();
  const predictForm=el("prediction");
  if(predictForm) predictForm.onsubmit=e=>{
    e.preventDefault();
    const choice=new FormData(e.currentTarget).get("guess"), feedback=el("prediction-result");
    if(choice===null)return;
    if(Number(choice)!==guide.answer){
      feedback.textContent="এবার মিলল না। ওপরের উদাহরণ দেখে আরেকবার ভাবো।";
      feedback.dataset.state="retry";
      return;
    }
    state.predicted[x.id]=true;
    const saveOK=safeSave();
    feedback.innerHTML="মিলেছে। "+inline(guide.why);
    feedback.dataset.state="correct";
    if(!saveOK) feedback.append(" এই ব্রাউজারে উত্তর সংরক্ষণ করা যায়নি।");
  };
  const note=el("note");
  note.value=typeof state.notes[x.id]==="string"?state.notes[x.id]:"";
  note.oninput=()=>{state.notes[x.id]=note.value.slice(0,25000);safeSave();};
  el("quiz").onsubmit=(e)=>{
    e.preventDefault();
    const answer=new FormData(e.currentTarget).get("answer");
    if(answer===null||Number(answer)!==correct){el("quiz-result").textContent="এবার মিলল না। পাঠের ব্যাখ্যাটা দেখে আবার চেষ্টা করো।";return;}
    state.recall[x.id]=true;
    if(!state.review[x.id]||due(x.id)){
      const n=state.review[x.id]?.step??0;
      state.review[x.id]={step:n+1,due:intervals[n]?Date.now()+day*intervals[n]:0};
    }
    el("quiz-result").textContent=state.checks[x.id]?"সঠিক। পাঠ শেষ!":"সঠিক। পাশের exercise বা local checkpoint শেষ করো।";
    update();
  };
  if(x.starter===undefined){
    el("local-pass").onchange=(e)=>{state.checks[x.id]=e.target.checked;status(e.target.checked?"Local checkpoint সংরক্ষিত।":"Checkpoint সরানো হয়েছে।");update();};
  }else{
    const editor=el("editor");
    editor.value=typeof state.work[x.id]==="string"?state.work[x.id]:x.starter;
    editor.oninput=()=>{state.work[x.id]=editor.value.slice(0,30000);safeSave();};
    el("playground").onclick=()=>{el("playground").href="https://play.rust-lang.org/?version=stable&mode=debug&edition=2021&code="+encodeURIComponent(editor.value.slice(0,30000));};
    el("run").onclick=()=>compile(false);
    el("check").onclick=()=>compile(true);
    el("reset").onclick=()=>{if(editor.readOnly)return; if(editor.value!==x.starter&&!window.confirm("এই exercise-এর edit মুছে starter code ফিরিয়ে আনবে?"))return; editor.value=x.starter;delete state.work[x.id];safeSave();result("");status("Starter code ফিরেছে। আগের completion অক্ষত।");};
  }
}
el("resume").onclick=()=>{const id=location.hash ? state.last : resumeAt;location.hash=id;el("main").focus();};
addEventListener("hashchange",()=>{render();if(matchMedia("(max-width: 650px)").matches) el("mobile-outline").open=false;el("main").focus(); window.scrollTo(0,0);});
if(matchMedia("(max-width: 650px)").matches) el("mobile-outline").open=false;
render();
})();
