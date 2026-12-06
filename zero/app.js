(() => {
"use strict";
const data = globalThis.RUSTFORGE_ZERO;
const el = (id) => document.getElementById(id);
const key = "rustforge-zero-v1";
const map = Object.fromEntries(data.map(x => [x.id, x]));
const intervals = [1,3,7];
const day = 86400000;
let state = {work:{}, checks:{}, notes:{}, recall:{}, review:{}, last:data[0].id};
try {
  const s=JSON.parse(localStorage.getItem(key)||"null");
  if(s && typeof s==="object"){
    for(const k of ["work","checks","notes","recall","review"]){if(s[k] && typeof s[k]==="object" && !Array.isArray(s[k])) state[k]=s[k];}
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
const phase = n => n<2 ? "01 / START HERE" : n<8 ? "02 / CORE RUST" : n<15 ? "03 / THINK IN RUST" : "04 / LARAVEL RUST";
const norm = s => s.replace(/\r\n/g,"\n").trimEnd();
function outline() {
  const total=data.filter(x=>finished(x.id)).length;
  el("progress").max=data.length; el("progress").value=total;
  el("progress").setAttribute("aria-label","কোর্সের অগ্রগতি");
  el("progress-text").textContent=total+" / "+data.length+" পাঠ শেষ";
  let old="";
  el("outline").innerHTML=data.map((x,i)=>{
    const heading=phase(i);
    const header=old===heading?"":"<h3>"+heading+"</h3>"; old=heading;
    return header+'<a href="#'+x.id+'" '+(x.id===active?'aria-current="page"':'')+ '><span>'+(finished(x.id)?"✓":String(i+1).padStart(2,"0"))+'</span>'+escape(x.title)+(due(x.id)?'<small class="delayed">রিভিউ</small>':'')+'</a>';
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
      status("Output মেলেনি। প্রত্যাশিত ফল "+(x.out.startsWith("@tests:")?"অন্তত "+x.out.split(":")[1]+" passing tests।":JSON.stringify(x.out)+"।"));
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
    : '<section class="lab" aria-label="Rust অনুশীলন"><div class="terminal-head"><span>● '+(x.out.startsWith("@tests:")?"lib.rs / TESTS":"main.rs")+'</span><span>RUST / STABLE</span></div><textarea id="editor" aria-label="Rust কোড" spellcheck="false" autocorrect="off" autocapitalize="off"></textarea><div class="lab-actions"><button class="primary" id="run">▶ Run</button><button id="check">✓ Check</button><button id="reset">Reset exercise</button></div><div class="lab-output"><h2>OUTPUT</h2><p id="status" role="status">'+(state.checks[x.id]?'আগে এই exercise পাস করেছ।':'Run দিয়ে শুরু করো।')+'</p><pre id="output" tabindex="0" aria-label="Compiler output"></pre></div><div class="lab-foot">Run / Check চাপলে কেবল editor-এর কোড Rust Playground-এ যায়। API key বা ব্যক্তিগত তথ্য লিখো না। <a id="playground" href="https://play.rust-lang.org/" target="_blank" rel="noopener noreferrer">Playground-এ খোলো ↗</a></div></section>';
  el("lesson").innerHTML=
    '<div class="intro"><div class="eyebrow">'+phase(i)+' · LESSON '+String(i+1).padStart(2,"0")+' · '+x.min+' MIN</div><h1>'+escape(x.title)+'</h1><p>'+escape(x.goal)+'</p></div>'+
    '<div class="columns"><article class="read"><section><h2>১. আগে বুঝি</h2>'+x.parts.map(p=>"<p>"+inline(p)+"</p>").join("")+'</section>'+
    '<div class="challenge"><strong>২. এবার তুমি</strong><p>'+inline(x.task)+'</p></div>'+
    (x.hints?'<details class="hints"><summary>আটকে গেছ? ধাপে ধাপে hint</summary><ol>'+x.hints.map(h=>"<li>"+inline(h)+"</li>").join("")+'</ol><details><summary>সমাধানের উদাহরণ দেখো</summary><pre class="hint-code">'+escape(x.solution)+'</pre></details></details>':'')+
    '<form class="recall" id="quiz"><strong>৩. মনে করে উত্তর দাও</strong><fieldset><legend>'+inline(q)+'</legend>'+choices.map((v,j)=>'<label><input required type="radio" name="answer" value="'+j+'"> '+inline(v)+'</label>').join("")+'</fieldset><button type="submit">উত্তর যাচাই</button><output id="quiz-result" role="status">'+(state.recall[x.id]?"আগে ঠিক উত্তর দিয়েছ।":"")+'</output></form>'+
    '<details class="notebook"><summary>নিজের ভাষায় লিখে রাখো</summary><label for="note">আজ কী শিখলে? কোন ভুলটা ধরতে পেরেছ?</label><textarea id="note" rows="3" style="min-height:80px"></textarea><p class="storage-note">কোড, নোট ও অগ্রগতি এই browser-এ থাকে।</p></details><a href="'+escape(x.docs)+'" target="_blank" rel="noopener noreferrer">অফিসিয়াল docs ↗</a></article>'+lab+'</div>'+
    '<nav class="below" aria-label="আগের ও পরের পাঠ">'+(i?'<a class="pill" href="#'+data[i-1].id+'">← আগের পাঠ</a>':'')+(i+1<data.length?'<a class="pill primary" href="#'+data[i+1].id+'">পরের পাঠ →</a>':'<a class="pill primary" href="../starter-kits.html">Starter Workshop →</a>')+'</nav>';
  outline();
  const note=el("note");
  note.value=typeof state.notes[x.id]==="string"?state.notes[x.id]:"";
  note.oninput=()=>{state.notes[x.id]=note.value.slice(0,25000);safeSave();};
  el("quiz").onsubmit=(e)=>{
    e.preventDefault();
    if(Number(new FormData(e.currentTarget).get("answer"))!==correct){el("quiz-result").textContent="এবার মিলল না। পাঠের ব্যাখ্যাটা দেখে আবার চেষ্টা করো।";return;}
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
