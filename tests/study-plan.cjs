"use strict";
const assert=require("node:assert/strict");
require("../zero/lessons.js"); require("../plan/data.js");
const {weeks,resources,groups}=RF_PLAN;
const lessons=RUSTFORGE_ZERO.map(x=>x.id), ids=weeks.flatMap(x=>x.ids);
assert.equal(weeks.length,8); assert.deepEqual(ids,lessons);
const site=new Set(["doc.rust-lang.org","play.rust-lang.org","github.com","laravel.com","git-scm.com","docs.docker.com","docs.github.com","opentelemetry.io","kubernetes.io","argo-cd.readthedocs.io","sre.google"]);
const resourceIds=new Set();
for(const r of resources){
  const url=new URL(r.url);
  assert(url.protocol==="https:"&&site.has(url.hostname), r.id);
  assert(!resourceIds.has(r.id)&&lessons.includes(r.lesson)&&groups.some(x=>x.id===r.group), r.id);
  resourceIds.add(r.id);
}
assert.equal(resources.length,21);
weeks.forEach(w=>{assert(w.proof&&w.build&&w.reading.every(r=>resourceIds.has(r)));});
console.log("Study planner: all 27 lessons mapped, 8 outcomes, 21 resource references valid.");
