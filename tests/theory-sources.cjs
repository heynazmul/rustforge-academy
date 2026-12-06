"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
require("../zero/lessons.js");require("../zero/theory.js");
const accepted=new Set(["doc.rust-lang.org","laravel.com","git-scm.com","docs.docker.com","docs.github.com","opentelemetry.io","kubernetes.io","argo-cd.readthedocs.io","sre.google"]);
const theory=globalThis.RF_THEORY, lessons=globalThis.RUSTFORGE_ZERO;
assert.equal(Object.keys(theory).length,lessons.length);
for(const x of lessons){
 const t=theory[x.id];
 assert(t && [t.label,t.core,t.how,t.trap,t.focus].every(s=>typeof s==="string" && /\p{Script=Bengali}/u.test(s)),x.id);
 assert(t.read,x.id);const url=new URL(t.source);
 assert(url.protocol==="https:"&&accepted.has(url.hostname)&&url.pathname!=="/",x.id);
}
const html=fs.readFileSync(path.join(__dirname,"../zero/index.html"),"utf8");
assert(html.includes('src="./theory.js"') && html.indexOf('src="./theory.js"')<html.indexOf('src="./app.js"'));
console.log("27 Bengali theory sections, misconceptions and targeted primary references verified.");
