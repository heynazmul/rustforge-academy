(() => {
"use strict";
const data=globalThis.RF_PLAN, lessons=globalThis.RUSTFORGE_ZERO;
const byId=Object.fromEntries(lessons.map(l=>[l.id,l]));
const src=Object.fromEntries(data.resources.map(r=>[r.id,r]));
const $=id=>document.getElementById(id), bn=new Intl.NumberFormat("bn-BD",{useGrouping:false});
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||"null")||fallback;}catch{return fallback;}};
const href=id=>"../zero/index.html#"+id;
const key="rustforge-plan-v1";
const saved=read(key,{});
let pace=[15,30,60].includes(saved.pace)?saved.pace:30;
const notes=saved.notes&&typeof saved.notes==="object"?saved.notes:{};
const progress=read("rustforge-zero-v1",{});
const done=id=>Boolean(progress.checks?.[id]&&progress.recall?.[id]);
const due=id=>Boolean(progress.review?.[id]?.due&&progress.review[id].due<=Date.now());
let filter="all";
const save=()=>{try{localStorage.setItem(key,JSON.stringify({pace,notes}));}catch{$("plan-storage").textContent="এই ব্রাউজারে নোট সংরক্ষণ করা যাচ্ছে না। চাইলে নোট ডাউনলোড করো।";}};
function recommend(){
  const next=lessons.find(x=>!done(x.id));
  const review=lessons.filter(x=>due(x.id));
  const node=$("recommendation");
  if(!next){
    node.innerHTML='<h3>সব পাঠ শেষ চিহ্নিত হয়েছে</h3><p>এবার clean checkout থেকে TaskFlow চালিয়ে test, log ও recovery-এর প্রমাণ রাখো।</p><a class="pill primary" href="'+href("platform-capstone")+'">Capstone খোলো</a>';
  }else{
    const now=Math.min(next.min,pace), extra=pace-now;
    const todo=next.min>pace
      ? "সময় কম? প্রথম "+bn.format(now)+" মিনিটে ব্যাখ্যা ও উদাহরণ করো। পরীক্ষা বা local setup পরের সেশনে।"
      : bn.format(now)+" মিনিটে পাঠটা চেষ্টা করো। "+(extra>=5?"বাকি "+bn.format(extra)+" মিনিটে কোড না দেখে ব্যাখ্যা করো বা নিজের একটা test দাও।":"শেষে এক লাইনে কী শিখলে লিখে ফেলো।");
    node.innerHTML='<h3>'+esc(next.title)+'</h3><p>'+esc(todo)+'</p><a class="pill primary" href="'+href(next.id)+'">আজকের পাঠ খোলো</a>';
  }
  if(review.length){
    node.innerHTML+='<a class="review-link" href="'+href(review[0].id)+'">রিভিউ বাকি '+bn.format(review.length)+'টি · '+esc(review[0].title)+'</a>';
  }
  node.innerHTML+='<small>সময় আনুমানিক। Local tool setup আলাদা সময় নিতে পারে।</small>';
}
const options=[{id:"all",name:"সবগুলো"},...data.groups];
$("filters").innerHTML=options.map(g=>'<button type="button" data-filter="'+g.id+'" aria-pressed="'+String(filter===g.id)+'">'+esc(g.name)+'</button>').join("");
function showResources(){
  const q=$("search").value.trim().toLocaleLowerCase();
  const out=data.resources.filter(r=>(filter==="all"||filter===r.group) && (!q||[r.name,r.why,r.use,byId[r.lesson].title].join(" ").toLocaleLowerCase().includes(q)));
  $("resource-count").textContent=bn.format(out.length)+"টি resource";
  $("resource-list").innerHTML=out.length
    ?out.map(r=>'<article class="resource"><div><h3><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.name)+'</a></h3><p>'+esc(r.why)+'</p></div><div>'+esc(r.use)+'<a href="'+href(r.lesson)+'">এ সম্পর্কিত পাঠ</a></div></article>').join("")
    :"<p>মিলল না। অন্য শব্দ লিখে বা filter বদলে দেখো।</p>";
}
$("filters").addEventListener("click",event=>{
  const b=event.target.closest("button[data-filter]");if(!b)return;
  filter=b.dataset.filter;
  for(const button of $("filters").querySelectorAll("button"))button.setAttribute("aria-pressed",String(button===b));
  showResources();
});
$("search").addEventListener("input",showResources);
const current=Math.max(0,data.weeks.findIndex(w=>!w.ids.every(done)));
$("rollup").textContent=bn.format(lessons.filter(x=>done(x.id)).length)+" / "+bn.format(lessons.length)+" পাঠ শেষ";
$("weeks").innerHTML=data.weeks.map((w,i)=>{
  const noteId="proof-"+i, total=w.ids.filter(done).length;
  return '<details class="week" '+(i===current?"open":"")+'><summary><span class="week-number">'+bn.format(i+1)+'</span><span class="week-title">'+esc(w.title)+'<span>'+bn.format(total)+' / '+bn.format(w.ids.length)+' পাঠ · '+esc(w.goal)+'</span></span></summary><div class="week-inner"><p><strong>কী বানাবে:</strong> '+esc(w.build)+'</p><p><strong>পারছ বুঝবে যখন:</strong> '+esc(w.proof)+'</p><div class="links" aria-label="এই ধাপের পাঠ">'+w.ids.map(id=>'<a href="'+href(id)+'">'+esc(byId[id].title)+(done(id)?' <span class="done-label">(শেষ)</span>':'')+'</a>').join("")+'</div><div class="links" aria-label="এই ধাপের reference">'+w.reading.map(id=>'<a href="'+esc(src[id].url)+'" target="_blank" rel="noopener noreferrer">'+esc(src[id].name)+'</a>').join("")+'</div><label for="'+noteId+'">নিজের প্রমাণ বা নোট</label><textarea id="'+noteId+'" rows="2" maxlength="1500" placeholder="যেমন: cargo test পাস; পরের বার error case যোগ করব"></textarea></div></details>';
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
  const lines=["RustForge · শেখার প্রমাণ","নিজের দেওয়া নোট, স্বয়ংক্রিয় যাচাই নয়।",""];
  data.weeks.forEach((w,i)=>{lines.push(bn.format(i+1)+". "+w.title,typeof notes[i]==="string"&&notes[i].trim()?notes[i]:"নোট নেই","");});
  const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="rustforge-study-notes.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
recommend();showResources();
})();
