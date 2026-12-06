const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
require("../zero/lessons.js");
const lessons=globalThis.RUSTFORGE_ZERO;
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"rustforge-zero-"));
const ids=new Set();
let solutions=0, starters=0, labs=0;
try {
  assert.equal(lessons.length,27);
  for(const x of lessons){
    assert(!ids.has(x.id), x.id);
    ids.add(x.id);
    assert(["doc.rust-lang.org","laravel.com","git-scm.com","docs.docker.com","docs.github.com","opentelemetry.io","kubernetes.io","argo-cd.readthedocs.io"].includes(new URL(x.docs).hostname));
    assert.equal(x.example?.length,4,x.id);
    assert(x.quiz[1][x.quiz[2]]);
    if(!x.solution){assert(x.steps.length>=3 && x.proof); labs++;continue;}
    const isTest=x.out.startsWith("@tests:");
    for(const type of ["solution","starter"]){
      const source=path.join(temp,"exercise.rs"), bin=path.join(temp,"exercise");
      fs.writeFileSync(source,x[type]);
      const comp=spawnSync("rustc",["--edition=2021",...(isTest?["--test"]:[]),source,"-o",bin],{encoding:"utf8",timeout:25000});
      assert.ifError(comp.error);
      let ok=false;
      if(comp.status===0){
        const run=spawnSync(bin,[],{encoding:"utf8",timeout:10000});
        assert.ifError(run.error);
        ok=run.status===0&&(isTest
          ? new RegExp("test result: ok\\.\\s+"+ x.out.split(":")[1] +" passed;\\s+0 failed").test(run.stdout)
          : run.stdout.trimEnd()===x.out);
      }
      assert.equal(ok,type==="solution",x.id+" "+type+" "+comp.stderr);
      if(type==="solution")solutions++; else starters++;
    }
  }
} finally {fs.rmSync(temp,{recursive:true,force:true});}
console.log({solutions,starters,localLabs:labs,mode:"real rustc; Rust test harness for two lessons"});
