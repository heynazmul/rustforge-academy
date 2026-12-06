"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
require("../zero/lessons.js"); require("../zero/coach.js"); require("../zero/theory.js");require("../zero/en.js");require("../plan/data.js");require("../plan/en.js");
const course=globalThis.RUSTFORGE_ZERO,en=globalThis.RF_EN;
assert.equal(Object.keys(en).length,27);
for(const b of course){
 const t=en[b.id];assert(t,b.id);
 assert(t.title&&t.goal&&t.task&&t.parts.length>=2,b.id);
 assert.equal(t.example.length,4,b.id);
 assert(t.example.every(x=>typeof x==="string")&&t.theory.length===5,b.id);
 assert(t.quiz[1].length===b.quiz[1].length&&t.quiz[1][b.quiz[2]],b.id);
 assert(t.guess[2].length===RF_COACH[b.id].choices.length&&t.guess[2][RF_COACH[b.id].answer],b.id);
 assert(t.guess[3]&&t.steps.length===3,b.id);
 if(b.starter===undefined) assert(t.proof,b.id);else assert(t.hints.length===b.hints.length,b.id);
 for(const field of JSON.stringify(t).matchAll(/[\u0980-\u09FF]/g)) assert.fail("Untranslated copy for "+b.id+" "+field[0]);
}
assert.equal(RF_PLAN_EN.weeks.length,RF_PLAN.weeks.length);
assert.deepEqual(Object.keys(RF_PLAN_EN.resources),RF_PLAN.resources.map(r=>r.id));
const lessonEntry=fs.readFileSync(path.join(__dirname,"../zero/index.html"),"utf8");
assert(lessonEntry.includes('data-lang="bn"')&&lessonEntry.includes('data-lang="en"'));
assert(lessonEntry.indexOf('src="./en.js"')<lessonEntry.indexOf('src="./app.js"'));
const plannerScript=fs.readFileSync(path.join(__dirname,"../plan/app.js"),"utf8");
assert(plannerScript.includes('import("./en.js")')&&plannerScript.includes('import("../zero/en.js")'));
console.log("27 bilingual lessons and all planner stages/resources have matching translation data.");
