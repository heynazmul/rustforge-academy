(async () => {
"use strict";
const original=globalThis.RF_PLAN, lessons=globalThis.RUSTFORGE_ZERO;
const keyLang="rustforge-zero-language", query=new URLSearchParams(location.search).get("lang");
let stored;
try{stored=localStorage.getItem(keyLang);}catch{}
let lang=query==="en"||query==="bn"?query:stored==="en"?"en":"bn";
let languageLoadFailed=false;
if(lang==="en"){
  try { await Promise.all([import("./en.js"),import("../zero/en.js")]); }
  catch { lang="bn";languageLoadFailed=true; }
}
const tr=(bn,en)=>lang==="en"?en:bn;
const en=globalThis.RF_PLAN_EN;
const data=lang==="en"&&en?{
 groups:original.groups.map((g,i)=>({...g,name:en.groups[i]})),
 weeks:original.weeks.map((w,i)=>({...w,title:en.weeks[i][0],goal:en.weeks[i][1],build:en.weeks[i][2],proof:en.weeks[i][3]})),
 resources:original.resources.map(r=>({...r,why:en.resources[r.id][0],use:en.resources[r.id][1]}))
}:original;
const lessonTitle=x=>lang==="en"?(globalThis.RF_EN?.[x.id]?.title??x.title):x.title;
document.documentElement.lang=lang;
const langControls=document.createElement("div");
langControls.className="course-language";
langControls.setAttribute("role","group");
langControls.setAttribute("aria-label",tr("প্ল্যানারের ভাষা","Study plan language"));
for(const [value,label] of [["bn","বাংলা"],["en","English"]]){
  const button=document.createElement("button");
  button.type="button";button.dataset.lang=value;button.lang=value;button.textContent=label;
  langControls.append(button);
}
document.querySelector(".top").append(langControls);
if(languageLoadFailed){
  const notice=document.createElement("p");
  notice.setAttribute("role","status");
  notice.textContent="English text couldn't load. Refresh or continue in বাংলা.";
  document.getElementById("main").prepend(notice);
}
if(lang==="en"){
  document.title="Study plan · RustForge Academy";
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{
    acceptNode:n=>n.parentElement.closest("script,style,pre,code,[data-lang]")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT
  });
  for(let n=walker.nextNode();n;n=walker.nextNode()){
    const value=n.nodeValue.trim(), replacement=en?.staticCopy?.[value];
    if(typeof replacement==="string")n.nodeValue=n.nodeValue.replace(value,replacement);
  }
}
const method=document.createElement("li");
const methodTitle=document.createElement("strong");
methodTitle.textContent=tr("আগে তত্ত্বটা বুঝে নাও।","Start with the concept.");
method.append(methodTitle);
method.append(tr(" কী, কেন, ভেতরে কী হয়। আটকে গেলে পাঠের পাশে দেওয়া নির্দিষ্ট official docs অংশটা পড়ো।"," Explain what it is, why it matters, and what happens. If you get stuck, read the relevant section linked from the lesson."));
document.querySelector(".methods").prepend(method);
for(const b of document.querySelectorAll("[data-lang]")){
  b.setAttribute("aria-pressed",String(b.dataset.lang===lang));
  b.onclick=()=>{if(b.dataset.lang===lang&&!languageLoadFailed)return;try{localStorage.setItem(keyLang,b.dataset.lang);}catch{}const u=new URL(location.href);u.searchParams.set("lang",b.dataset.lang);location.assign(u);};
}
const byId=Object.fromEntries(lessons.map(l=>[l.id,l]));
const src=Object.fromEntries(data.resources.map(r=>[r.id,r]));
const $=id=>document.getElementById(id), bn=new Intl.NumberFormat(lang==="en"?"en":"bn-BD",{useGrouping:false});
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||"null")||fallback;}catch{return fallback;}};
const href=id=>"../zero/index.html?lang="+lang+"#"+id;
const key="rustforge-plan-v1";
const saved=read(key,{});
let pace=[15,30,60].includes(saved.pace)?saved.pace:30;
const notes=saved.notes&&typeof saved.notes==="object"?saved.notes:{};
const progress=read("rustforge-zero-v1",{});
const done=id=>Boolean(progress.checks?.[id]&&progress.recall?.[id]);
const due=id=>Boolean(progress.review?.[id]?.due&&progress.review[id].due<=Date.now());
let filter="all";
$("search").placeholder=tr("যেমন Git, Test, Docker","e.g. Git, Test, Docker");
const save=()=>{try{localStorage.setItem(key,JSON.stringify({pace,notes}));}catch{$("plan-storage").textContent=tr("এই ব্রাউজারে নোট সংরক্ষণ করা যাচ্ছে না। চাইলে নোট ডাউনলোড করো।","This browser could not save your notes. You can still download them.");}};
function recommend(){
  const next=lessons.find(x=>!done(x.id));
  const review=lessons.filter(x=>due(x.id));
  const node=$("recommendation");
  if(!next){
    node.innerHTML=('<h3>'+esc(tr("সব পাঠ শেষ চিহ্নিত হয়েছে","All lessons are marked complete"))+'</h3><p>'+esc(tr("এবার clean checkout থেকে TaskFlow চালিয়ে test, log ও recovery-এর প্রমাণ রাখো।","Run TaskFlow from a clean checkout and keep test, log, and recovery evidence."))+'</p><a class="pill primary" href="')+href("platform-capstone")+('">'+esc(tr("Capstone খোলো","Open the capstone"))+'</a>');
  }else{
    const now=Math.min(next.min,pace), extra=pace-now;
    const todo=next.min>pace
      ? tr("সময় কম? প্রথম ","Short on time? Spend the first ")+bn.format(now)+tr(" মিনিটে ব্যাখ্যা ও উদাহরণ করো। পরীক্ষা বা local setup পরের সেশনে।"," min on the explanation and example. Continue testing or setup next session.")
      : bn.format(now)+tr(" মিনিটে পাঠটা চেষ্টা করো। "," min for the lesson. ")+(extra>=5?tr("বাকি ","Use the next ")+bn.format(extra)+tr(" মিনিটে কোড না দেখে ব্যাখ্যা করো বা নিজের একটা test দাও।"," min to recall the concept or add your own test."):tr("শেষে এক লাইনে কী শিখলে লিখে ফেলো।","Finish with one sentence about what you learned."));
    node.innerHTML='<h3>'+esc(lessonTitle(next))+'</h3><p>'+esc(todo)+'</p><a class="pill primary" href="'+href(next.id)+('">'+esc(tr("আজকের পাঠ খোলো","Open today's lesson"))+'</a>');
  }
  if(review.length){
    node.innerHTML+='<a class="review-link" href="'+href(review[0].id)+('">'+esc(tr("রিভিউ বাকি ","Reviews due: ")))+bn.format(review.length)+(esc(tr("টি · "," · ")))+esc(lessonTitle(review[0]))+'</a>';
  }
  node.innerHTML+=('<small>'+esc(tr("সময় আনুমানিক। Local tool setup আলাদা সময় নিতে পারে।","Times are estimates. Local setup can take extra time."))+'</small>');
}
const options=[{id:"all",name:tr("সবগুলো","All resources")},...data.groups];
$("filters").innerHTML=options.map(g=>'<button type="button" data-filter="'+g.id+'" aria-pressed="'+String(filter===g.id)+'">'+esc(g.name)+'</button>').join("");
function showResources(){
  const q=$("search").value.trim().toLocaleLowerCase();
  const out=data.resources.filter(r=>(filter==="all"||filter===r.group) && (!q||[r.name,r.why,r.use,lessonTitle(byId[r.lesson])].join(" ").toLocaleLowerCase().includes(q)));
  $("resource-count").textContent=bn.format(out.length)+tr("টি resource"," resources");
  $("resource-list").innerHTML=out.length
    ?out.map(r=>'<article class="resource"><div><h3><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.name)+'</a></h3><p>'+esc(r.why)+'</p></div><div>'+esc(r.use)+'<a href="'+href(r.lesson)+('">'+esc(tr("এ সম্পর্কিত পাঠ","Related lesson"))+'</a></div></article>')).join("")
    :"<p>"+esc(tr("মিলল না। অন্য শব্দ লিখে বা filter বদলে দেখো।","No results. Try a different phrase or filter."))+"</p>";
}
$("filters").addEventListener("click",event=>{
  const b=event.target.closest("button[data-filter]");if(!b)return;
  filter=b.dataset.filter;
  for(const button of $("filters").querySelectorAll("button"))button.setAttribute("aria-pressed",String(button===b));
  showResources();
});
$("search").addEventListener("input",showResources);
const current=Math.max(0,data.weeks.findIndex(w=>!w.ids.every(done)));
$("rollup").textContent=bn.format(lessons.filter(x=>done(x.id)).length)+" / "+bn.format(lessons.length)+tr(" পাঠ শেষ"," lessons complete");
$("weeks").innerHTML=data.weeks.map((w,i)=>{
  const noteId="proof-"+i, total=w.ids.filter(done).length;
  return '<details class="week" '+(i===current?"open":"")+'><summary><span class="week-number">'+bn.format(i+1)+'</span><span class="week-title">'+esc(w.title)+'<span>'+bn.format(total)+' / '+bn.format(w.ids.length)+(esc(tr(" পাঠ · "," lessons · ")))+esc(w.goal)+('</span></span></summary><div class="week-inner"><p><strong>'+esc(tr("কী বানাবে:","What to build:"))+'</strong> ')+esc(w.build)+('</p><p><strong>'+esc(tr("পারছ বুঝবে যখন:","Evidence of completion:"))+'</strong> ')+esc(w.proof)+('</p><div class="links" aria-label="'+esc(tr("এই ধাপের পাঠ","Lessons in this stage"))+'">')+w.ids.map(id=>'<a href="'+href(id)+'">'+esc(lessonTitle(byId[id]))+(done(id)?(' <span class="done-label">'+esc(tr("(শেষ)","(complete)"))+'</span>'):'')+'</a>').join("")+('</div><div class="links" aria-label="'+esc(tr("এই ধাপের reference","References for this stage"))+'">')+w.reading.map(id=>'<a href="'+esc(src[id].url)+'" target="_blank" rel="noopener noreferrer">'+esc(src[id].name)+'</a>').join("")+'</div><label for="'+noteId+('">'+esc(tr("নিজের প্রমাণ বা নোট","Your evidence or notes"))+'</label><textarea id="')+noteId+('" rows="2" maxlength="1500" placeholder="'+esc(tr("যেমন: cargo test পাস; পরের বার error case যোগ করব","Example: cargo test passed; add an error case next time"))+'"></textarea></div></details>');
}).join("");
for(let i=0;i<data.weeks.length;i++){
  const box=$("proof-"+i);
  box.value=typeof notes[i]==="string"?notes[i]:"";
  box.addEventListener("input",()=>{notes[i]=box.value;save();});
}
for(const radio of $("pace").querySelectorAll("input")){
  radio.checked=Number(radio.value)===pace;
  radio.addEventListener("change",()=>{pace=Number(radio.value);save();recommend();});
}
$("export").addEventListener("click",()=>{
  const lines=[tr("RustForge · শেখার প্রমাণ","RustForge · Study evidence"),tr("নিজের দেওয়া নোট, স্বয়ংক্রিয় যাচাই নয়।","Self-recorded notes, not automated verification."),""];
  data.weeks.forEach((w,i)=>{lines.push(bn.format(i+1)+". "+w.title,typeof notes[i]==="string"&&notes[i].trim()?notes[i]:tr("নোট নেই","No notes"),"");});
  const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="rustforge-study-notes.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
document.querySelector(".workshop").href=href("first-program");
document.querySelector("footer a").href=tr("../zero/sources.html","../zero/sources-en.html");
recommend();showResources();
})();
