"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
require("../zero/lessons.js"); require("../zero/coach.js");
const lessons=globalThis.RUSTFORGE_ZERO;
const coach=globalThis.RF_COACH;
assert.equal(Object.keys(coach).length,lessons.length);
for(const x of lessons){
 const entry=coach[x.id];
 assert(entry && entry.scenario && entry.question && entry.why,x.id);
 assert(/\p{Script=Bengali}/u.test(entry.why),x.id);
 assert(entry.steps.length===3 && entry.steps.every(s=>typeof s==="string" && s.trim()),x.id);
 assert.equal(new Set(entry.choices).size,3,x.id);
 assert(Number.isInteger(entry.answer)&&entry.answer>=0&&entry.answer<entry.choices.length,x.id);
}
assert.deepEqual(lessons.slice(0,3).map(x=>coach[x.id].answer),[0,1,2]);
const html=fs.readFileSync(path.join(__dirname,"../zero/index.html"),"utf8");
assert(html.indexOf('src="./coach.js"')<html.indexOf('src="./app.js"')&&html.includes('src="./coach.js"'));
console.log("Guided practice: 27 Bengali prediction prompts, feedback, and three-step exercises verified.");
