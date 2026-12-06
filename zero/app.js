(() => {
"use strict";
const data = globalThis.RUSTFORGE_ZERO;
const coaching = globalThis.RF_COACH ?? {};
const theoryByLesson = globalThis.RF_THEORY ?? {};
const english = globalThis.RF_EN ?? {};
const el = (id) => document.getElementById(id);
const key = "rustforge-zero-v1";
const map = Object.fromEntries(data.map(x => [x.id, x]));
const intervals = [1,3,7];
const day = 86400000;
const languageKey="rustforge-zero-language";
const validLang=v=>v==="bn"||v==="en";
const queryLang=new URLSearchParams(location.search).get("lang");
let storedLang;
try{storedLang=localStorage.getItem(languageKey);}catch{}
let lang=validLang(queryLang)?queryLang:validLang(storedLang)?storedLang:"bn";
const tr=(bn,en)=>lang==="en"?en:bn;
const numerals={bn:new Intl.NumberFormat("bn-BD",{useGrouping:false}),en:new Intl.NumberFormat("en",{useGrouping:false})};
const bn={format:n=>numerals[lang].format(n)};
const titleOf=x=>lang==="en"?(english[x.id]?.title??x.title):x.title;
const staticLabels=[...document.querySelectorAll("[data-en]")].map(node=>[node,node.textContent,node.dataset.en]);
function syncLanguage(){
  document.documentElement.lang=lang;
  for(const [node,bnText,enText] of staticLabels)node.textContent=tr(bnText,enText);
  el("course-sidebar").setAttribute("aria-label",tr("কোর্সের সূচিপত্র","Course outline"));
  el("outline").setAttribute("aria-label",tr("পাঠ","Lessons"));
  document.querySelector(".lesson-plan-link").href="../plan/index.html?lang="+lang;
  el("course-sources").href=tr("./sources.html","./sources-en.html");
  for(const b of document.querySelectorAll("[data-lang]"))b.setAttribute("aria-pressed",String(b.dataset.lang===lang));
}
function switchLanguage(next){
  if(!validLang(next)||lang===next)return;
  lang=next;
  try{localStorage.setItem(languageKey,lang);}catch{}
  const url=new URL(location.href);url.searchParams.set("lang",lang);
  history.replaceState(history.state,"",url.pathname+url.search+url.hash);
  syncLanguage();render();
}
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
const phase = n => n<2 ? tr("১ · হাতে-কলমে শুরু","1 · Start here") : n<8 ? tr("২ · Rust-এর ভিত্তি","2 · Rust foundations") : n<15 ? tr("৩ · ছোট প্রজেক্টের প্রস্তুতি","3 · Build a mini project") : n<20 ? tr("৪ · ওয়েব ও Laravel Rust","4 · Web and Laravel Rust") : tr("৫ · Platform Engineering","5 · Platform Engineering");
const norm = s => s.replace(/\r\n/g,"\n").trimEnd();
function outline() {
  const total=data.filter(x=>finished(x.id)).length;
  el("progress").max=data.length; el("progress").value=total;
  el("progress").setAttribute("aria-label",tr("কোর্সের অগ্রগতি","Course progress"));
  el("progress-text").textContent=bn.format(total)+" / "+bn.format(data.length)+tr(" পাঠ শেষ"," lessons complete");
  let old="";
  el("outline").innerHTML=data.map((x,i)=>{
    const heading=phase(i);
    const header=old===heading?"":"<h3>"+heading+"</h3>"; old=heading;
    return header+'<a href="#'+x.id+'" '+(x.id===active?'aria-current="page"':'')+ '><span>'+(finished(x.id)?"✓":bn.format(i+1))+'</span>'+escape(titleOf(x))+(due(x.id)?('<small class="delayed">'+escape(tr("রিভিউ","Review"))+'</small>'):'')+'</a>';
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
  if(!safeSave()) status(tr("এই browser-এ progress সংরক্ষণ বন্ধ আছে।","Progress can't be saved in this browser."));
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
  if(!code.trim() || code.length>30000){ status(tr("১ থেকে ৩০,০০০ অক্ষরের মধ্যে Rust কোড লিখো।","Enter 1 to 30,000 characters of Rust code.")); return; }
  if(job) return;
  const c=new AbortController(); job=c;
  el("run").disabled=el("check").disabled=true;
  editor.readOnly=true;
  result(tr("Rust compiler চলছে…","Running the Rust compiler…"));
  status(check?tr("Exercise-এর ফল মিলিয়ে দেখছি।","Checking your exercise."):tr("তোমার কোড চালানো হচ্ছে।","Running your code."));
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
    result([v.stdout,v.stderr].filter(Boolean).join("\n") || tr("(কোনো output নেই)","(No output)"),v.success?"good":"bad");
    if(check && hasPassed(x,v)){
      state.checks[x.id]=true; status(tr("Exercise পাস। ","Exercise passed. ")+(state.recall[x.id]?tr("পাঠ শেষ!","Lesson complete!"):tr("মনে করে উত্তর দাও, তারপর পাঠ শেষ।","Answer the recap to finish the lesson."))); update();
    }else if(check && v.success){
      status(tr("ফলটা এখনও মেলেনি। চাওয়া ফল ","Not quite. Expected ")+(x.out.startsWith("@tests:")?tr("অন্তত ","at least ")+x.out.split(":")[1]+tr(" passing tests।"," passing tests."):JSON.stringify(x.out)+tr("।",".")));
    }else{
      status(v.success?tr("Run সফল। Exercise যাচাই করতে Check চাপো।","Run succeeded. Press Check to verify the exercise."):tr("Compiler বা test ব্যর্থ। নিচের output পড়ে ঠিক করে আবার চেষ্টা করো।","Compilation or a test failed. Read the output below, edit, and try again."));
    }
  }catch(err){
    if(job!==c||active!==x.id) return;
    status(tr("Rust Playground-এর সঙ্গে সংযোগ হলো না।","Couldn't connect to Rust Playground."));
    result(tr("Retry করো, অথবা নিচে Rust Playground খুলে কোড চালাও। API কাজ না করলে পাঠের progress অনুমান করে দেওয়া হয় না।","Try again or open Rust Playground below. An unavailable compiler does not mark the lesson complete."),"bad");
  }finally{
    clearTimeout(timer);
    if(job===c){job=null;el("run").disabled=el("check").disabled=false;editor.readOnly=false;}
  }
}
function render() {
  if(job){job.abort();job=null;}
  const slug=location.hash.slice(1);
  active=map[slug]?slug:data[0].id;
  const base=map[active], i=data.indexOf(base);
  const en=lang==="en"?english[active]:null;
  const x=en?{...base,title:en.title,goal:en.goal,parts:en.parts,task:en.task,example:en.example,hints:en.hints,quiz:[...en.quiz,base.quiz[2]],steps:en.steps,proof:en.proof,commands:base.commands?.split("\n").map(line=>line.startsWith("#")&&/[\u0980-\u09FF]/.test(line)?"# Change spec.replicas to 2 in web.yaml.":line).join("\n")}:base;
  const [q,choices,correct]=x.quiz;
  if(slug===active){state.last=active;safeSave();}
  document.title=x.title+" · RustForge Academy";
  const lab=x.starter===undefined
    ? ('<section class="lab doc-lab"><span class="eyebrow">'+escape(tr("LOCAL LAB / নিজে যাচাই","LOCAL LAB / SELF-CHECK"))+'</span><h2>'+escape(tr("এবার হাতে-কলমে","Try it locally"))+'</h2><ol>')+x.steps.map(s=>"<li>"+inline(s)+"</li>").join("")+'</ol><pre>'+escape(x.commands)+'</pre><label class="local-check"><input id="local-pass" type="checkbox" '+(state.checks[x.id]?"checked":"")+'> '+escape(x.proof)+('</label><p class="storage-note">'+escape(tr("এটি নিজের করা যাচাই; সাইট তোমার কম্পিউটারে test চালায় না।","This is a self-check. The site does not run tests on your computer."))+'</p><p id="status" role="status"></p></section>')
    : ('<section class="lab" aria-label="'+escape(tr("Rust অনুশীলন","Rust exercise"))+'"><div class="terminal-head"><span>')+(x.out.startsWith("@tests:")?"lib.rs / TESTS":"main.rs")+('</span><span>RUST / STABLE</span></div><textarea id="editor" aria-label="'+escape(tr("Rust কোড","Rust code"))+'" spellcheck="false" autocorrect="off" autocapitalize="off"></textarea><div class="lab-actions"><button class="primary" id="run"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11L13 8z"/></svg> Run <span>'+escape(tr("· চালাও","· execute"))+'</span></button><button id="check">Check <span>'+escape(tr("· মিলিয়ে দেখো","· verify"))+'</span></button><button id="reset">'+escape(tr("আগের কোড","Reset code"))+'</button></div><div class="lab-output"><h2>OUTPUT</h2><p id="status" role="status">')+(state.checks[x.id]?(escape(tr("আগে এই exercise পাস করেছ।","You passed this exercise earlier."))):(escape(tr("Run দিয়ে শুরু করো।","Start with Run."))))+('</p><pre id="output" tabindex="0" aria-label="Compiler output"></pre></div><div class="lab-foot">'+escape(tr("Run / Check চাপলে কেবল editor-এর কোড Rust Playground-এ যায়। API key বা ব্যক্তিগত তথ্য লিখো না।","Run and Check send the editor code to Rust Playground. Do not enter secrets or personal information."))+' <a id="playground" href="https://play.rust-lang.org/" target="_blank" rel="noopener noreferrer">'+escape(tr("Playground-এ খোলো","Open in Playground"))+'</a></div></section>');
  const ex=x.example;
  const originalConcept=Object.hasOwn(theoryByLesson,x.id)?theoryByLesson[x.id]:null;
  const concept=originalConcept&&en?{...originalConcept,label:en.theory[0],core:en.theory[1],how:en.theory[2],trap:en.theory[3],focus:en.theory[4]}:originalConcept;
  const theory=concept
    ? ('<section class="theory" aria-labelledby="theory-title"><h2 id="theory-title">'+escape(tr("তত্ত্ব: ","Theory: ")))+escape(concept.label)+'</h2><p>'+inline(concept.core)+('</p><details class="theory-detail"><summary>'+escape(tr("কীভাবে কাজ করে এবং কোথায় ভুল হয়","How it works and a common mistake"))+'</summary><p><strong>'+escape(tr("ভেতরে যা হয়:","What happens:"))+'</strong> ')+inline(concept.how)+('</p><p><strong>'+escape(tr("যেটা গুলিয়ে ফেলি:","Common mix-up:"))+'</strong> ')+inline(concept.trap)+('</p></details><aside class="theory-source" aria-label="'+escape(tr("এই পাঠের অফিসিয়াল সূত্র","Official source for this lesson"))+'"><strong>'+escape(tr("এখন যে অংশটা পড়বে","Read this section next"))+'</strong><a href="')+escape(concept.source)+'" target="_blank" rel="noopener noreferrer">'+escape(concept.read)+'</a><p>'+escape(concept.focus)+'</p></aside></section>'
    : '';
  const example=('<section class="example"><div class="example-title"><h2>'+escape(tr("উদাহরণ: ","Example: ")))+escape(ex[0])+'</h2></div><p>'+escape(ex[1])+'</p><pre class="example-code">'+escape(ex[2])+('</pre><div class="example-result"><strong>'+escape(tr("কী হবে?","What happens?"))+'</strong><code>')+escape(ex[3])+'</code></div></section>';
  const originalGuide=Object.hasOwn(coaching,x.id)?coaching[x.id]:null;
  const guide=originalGuide&&en?{...originalGuide,scenario:en.guess[0],question:en.guess[1],choices:en.guess[2],why:en.guess[3],steps:en.steps}:originalGuide;
  const prediction=guide
    ? ('<form class="prediction" id="prediction"><h2>'+escape(tr("এবার ফলটা আগে বলো","Predict the result"))+'</h2><p>')+inline(guide.scenario)+'</p><fieldset><legend>'+inline(guide.question)+'</legend><div class="guess-options">'+guide.choices.map((choice,j)=>'<label><input type="radio" name="guess" value="'+j+'" required '+(state.predicted[x.id]===true&&j===guide.answer?'checked':'')+'> <span>'+inline(choice)+'</span></label>').join("")+('</div></fieldset><button type="submit">'+escape(tr("আন্দাজ মিলিয়ে দেখো","Check your prediction"))+'</button><output id="prediction-result" role="status">')+(state.predicted[x.id]===true?(escape(tr("মিলেছে। ","Correct. ")))+inline(guide.why):'')+'</output></form>'
    : '';
  const steps=guide?'<ol class="guided-steps">'+guide.steps.map(step=>'<li>'+inline(step)+'</li>').join("")+'</ol>':'';
  const expected=x.starter===undefined ? '' : ('<details class="expected"><summary>'+escape(tr("কাঙ্ক্ষিত ফল দেখো","Show expected result"))+'</summary><pre>')+escape(x.out.startsWith("@tests:")?x.out.split(":")[1]+" tests passed":x.out)+'</pre></details>';
  const hints=x.hints?('<details class="hints"><summary>'+escape(tr("আটকে গেছ? ইঙ্গিত দেখো","Stuck? Try a hint"))+'</summary><ol>')+x.hints.map(h=>"<li>"+inline(h)+"</li>").join("")+('</ol><details><summary>'+escape(tr("সমাধানের উদাহরণ দেখো","Show a reference solution"))+'</summary><pre class="hint-code">')+escape(x.solution)+'</pre></details></details>':'';
  const recall=('<section class="closure" id="recall"><form class="recall" id="quiz"><h2>'+escape(tr("মনে আছে? একবার মিলিয়ে নাও","Can you recall it?"))+'</h2><fieldset><legend>')+inline(q)+'</legend>'+choices.map((v,j)=>'<label><input required type="radio" name="answer" value="'+j+'"> '+inline(v)+'</label>').join("")+('</fieldset><button type="submit">'+escape(tr("উত্তর যাচাই","Check answer"))+'</button><output id="quiz-result" role="status">')+(state.recall[x.id]?tr("আগে ঠিক উত্তর দিয়েছ।","You answered correctly earlier."):"")+('</output></form><details class="notebook"><summary>'+escape(tr("নিজের ভাষায় নোট রাখো","Take a note in your own words"))+'</summary><label for="note">'+escape(tr("আজ কী শিখলে? কোন জায়গায় আটকে গিয়েছিলে?","What did you learn? Where did you get stuck?"))+'</label><textarea id="note" rows="3"></textarea><p class="storage-note">'+escape(tr("কোড, নোট ও অগ্রগতি এই browser-এ থাকে।","Code, notes, and progress stay in this browser."))+'</p></details><a class="doc-link" href="')+escape(x.docs)+('" target="_blank" rel="noopener noreferrer">'+escape(tr("অফিসিয়াল docs","Official docs"))+'</a></section>');
  el("lesson").innerHTML=
    '<header class="intro"><div class="breadcrumb">'+phase(i)+'</div><h1>'+escape(x.title)+'</h1><p>'+escape(x.goal)+('</p><div class="lesson-meta"><span>'+escape(tr("পাঠ ","Lesson ")))+bn.format(i+1)+' / '+bn.format(data.length)+'</span><span>'+bn.format(x.min)+(escape(tr(" মিনিট"," min"))+'</span><span>')+(x.starter===undefined?(escape(tr("নিজের কম্পিউটারে","On your computer"))):(escape(tr("ব্রাউজারেই প্র্যাকটিস","Practice in the browser"))))+'</span></div></header>'+
    '<div class="columns"><article class="read" id="explain">'+theory+('<section class="explanation"><h2>'+escape(tr("এক মিনিটে উদাহরণের প্রস্তুতি","Before the example"))+'</h2>')+x.parts.map(p=>"<p>"+inline(p)+"</p>").join("")+'</section>'+example+prediction+
    ('<section class="challenge"><h2>'+escape(tr("এবার তুমি করে দেখো","Now try it"))+'</h2><p>')+inline(x.task)+'</p>'+steps+('<a class="practice-link" href="#practice" id="jump-practice">'+escape(tr("অনুশীলনে যাও ","Go to practice ")))+arrow+'</a>'+expected+hints+'</section></article>'+
    '<div id="practice" class="practice" tabindex="-1">'+lab+'</div>'+recall+'</div>'+
    ('<nav class="below" aria-label="'+escape(tr("আগের ও পরের পাঠ","Previous and next lessons"))+'">')+(i?'<a class="pill" href="#'+data[i-1].id+('">'+escape(tr("← আগের পাঠ","← Previous lesson"))+'</a>'):'')+(i+1<data.length?'<a class="pill primary" href="#'+data[i+1].id+('">'+escape(tr("পরের পাঠ ","Next lesson ")))+arrow+'</a>':'<a class="pill primary" href="../starter-kits.html">Starter Workshop '+arrow+'</a>')+'</nav>';
  el("jump-practice").onclick=e=>{e.preventDefault();el("practice").focus();el("practice").scrollIntoView({block:"nearest"});};
  outline();
  const predictForm=el("prediction");
  if(predictForm) predictForm.onsubmit=e=>{
    e.preventDefault();
    const choice=new FormData(e.currentTarget).get("guess"), feedback=el("prediction-result");
    if(choice===null)return;
    if(Number(choice)!==guide.answer){
      feedback.textContent=tr("এবার মিলল না। ওপরের উদাহরণ দেখে আরেকবার ভাবো।","Not yet. Look at the example and try again.");
      feedback.dataset.state="retry";
      return;
    }
    state.predicted[x.id]=true;
    const saveOK=safeSave();
    feedback.innerHTML=tr("মিলেছে। ","Correct. ")+inline(guide.why);
    feedback.dataset.state="correct";
    if(!saveOK) feedback.append(tr(" এই ব্রাউজারে উত্তর সংরক্ষণ করা যায়নি।"," This answer couldn't be saved in this browser."));
  };
  const note=el("note");
  note.value=typeof state.notes[x.id]==="string"?state.notes[x.id]:"";
  note.oninput=()=>{state.notes[x.id]=note.value.slice(0,25000);safeSave();};
  el("quiz").onsubmit=(e)=>{
    e.preventDefault();
    const answer=new FormData(e.currentTarget).get("answer");
    if(answer===null||Number(answer)!==correct){el("quiz-result").textContent=tr("এবার মিলল না। পাঠের ব্যাখ্যাটা দেখে আবার চেষ্টা করো।","Not yet. Read the explanation and try again.");return;}
    state.recall[x.id]=true;
    if(!state.review[x.id]||due(x.id)){
      const n=state.review[x.id]?.step??0;
      state.review[x.id]={step:n+1,due:intervals[n]?Date.now()+day*intervals[n]:0};
    }
    el("quiz-result").textContent=state.checks[x.id]?tr("সঠিক। পাঠ শেষ!","Correct. Lesson complete!"):tr("সঠিক। পাশের exercise বা local checkpoint শেষ করো।","Correct. Finish the exercise or local checkpoint.");
    update();
  };
  if(x.starter===undefined){
    el("local-pass").onchange=(e)=>{state.checks[x.id]=e.target.checked;status(e.target.checked?tr("Local checkpoint সংরক্ষিত।","Local checkpoint saved."):tr("Checkpoint সরানো হয়েছে।","Checkpoint cleared."));update();};
  }else{
    const editor=el("editor");
    editor.value=typeof state.work[x.id]==="string"?state.work[x.id]:x.starter;
    editor.oninput=()=>{state.work[x.id]=editor.value.slice(0,30000);safeSave();};
    el("playground").onclick=()=>{el("playground").href="https://play.rust-lang.org/?version=stable&mode=debug&edition=2021&code="+encodeURIComponent(editor.value.slice(0,30000));};
    el("run").onclick=()=>compile(false);
    el("check").onclick=()=>compile(true);
    el("reset").onclick=()=>{if(editor.readOnly)return; if(editor.value!==x.starter&&!window.confirm(tr("এই exercise-এর edit মুছে starter code ফিরিয়ে আনবে?","Discard your edits and restore the starter code?")))return; editor.value=x.starter;delete state.work[x.id];safeSave();result("");status(tr("Starter code ফিরেছে। আগের completion অক্ষত।","Starter code restored. Earlier completion is unchanged."));};
  }
}
el("resume").onclick=()=>{const id=location.hash ? state.last : resumeAt;location.hash=id;el("main").focus();};
addEventListener("hashchange",()=>{render();if(matchMedia("(max-width: 650px)").matches) el("mobile-outline").open=false;el("main").focus(); window.scrollTo(0,0);});
if(matchMedia("(max-width: 650px)").matches) el("mobile-outline").open=false;
for(const b of document.querySelectorAll("[data-lang]"))b.addEventListener("click",()=>switchLanguage(b.dataset.lang));
syncLanguage();
render();
})();
