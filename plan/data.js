"use strict";
globalThis.RF_PLAN = {
  weeks: [
    { title:"প্রথম কোড ও compiler", goal:"কোড, ফল আর ভুলের বার্তা আলাদা করে চিনবে।", ids:["first-program","compiler"], build:"একটা নামফলক", proof:"Run-এর ফল এবং যে ভুলটা ঠিক করেছ তার এক লাইনের ব্যাখ্যা।", reading:["hello","play"] },
    { title:"Rust-এর দৈনন্দিন ভিত্তি", goal:"মান রাখবে, হিসাব করবে, সিদ্ধান্ত নেবে, test লিখবে।", ids:["variables","types","functions","decisions","loops","cargo"], build:"দোকানের বিল calculator", proof:"৩টা input দিয়ে ফল দেখাও। অন্তত একটি test এমন রাখো যা ভুল implementation-এ fail করে।", reading:["book","cargo"] },
    { title:"Ownership থেকে data model", goal:"মান কপি না করেও ধার নিয়ে ব্যবহার, তারপর সম্পর্কিত data একসঙ্গে।", ids:["ownership","borrowing","structs","enums"], build:"Task ও status-এর model", proof:"একটি moved-value error নিজের ভাষায় বুঝিয়ে borrowing দিয়ে ঠিক করো।", reading:["ownership","rustlings"] },
    { title:"Data, error ও প্রথম Rust project", goal:"তালিকা থেকে কাজ গুনবে এবং ভুল input সামলাবে।", ids:["vectors","errors","mini-project"], build:"Task counter", proof:"মিশ্র তালিকা ও ফাঁকা তালিকা দুটির test চালাও। পরে আরও একটি নিজের test যোগ করো।", reading:["errors","rusttest"] },
    { title:"Browser থেকে Laravel Rust", goal:"একটি HTTP request কোথায় ঢোকে এবং কে response দেয় তা ধরতে পারবে।", ids:["http","laravel-setup","routes"], build:"TaskFlow-এর প্রথম /healthz", proof:"Local Laravel Rust app-এ 200 এবং ভুল path-এ 404 দেখাও। কোন route কোথায় mapped তা লিখে রাখো।", reading:["install","lifecycle","route"] },
    { title:"Database-backed TaskFlow", goal:"নিজের task যোগ, দেখা, বদলানো এবং মুছে ফেলা।", ids:["taskflow","next"], build:"TaskFlow: auth + CRUD", proof:"খালি title reject, অন্য user-এর task সুরক্ষিত, restart-এর পর data আছে। এগুলো আলাদা test-এ দেখাও।", reading:["migrate","laratest","deploy"] },
    { title:"Local service চালানো ও দেখা", goal:"Terminal, Git, container, CI আর logs একে একে কাজে লাগাও।", ids:["git-linux","docker","ci","observe"], build:"দুই health endpoint-এর ল্যাব", proof:"Service ready হলে 200, ready না হলে 503। দুই অবস্থায় status ও log লিখে রাখো।", reading:["git","docker","actions","otel"] },
    { title:"নির্ভরযোগ্য release ও portfolio", goal:"Local deploy, recovery এবং নতুন developer-এর setup সহজ করো।", ids:["kubernetes","gitops","platform-capstone"], build:"TaskFlow Dev Starter", proof:"Clean checkout থেকে অন্য কেউ README পড়ে চালাতে পারে। test log, health check এবং rollback drill দেখাও।", reading:["kube","argo","slo"] }
  ],
  groups:[
    {id:"rust",name:"Rust ভিত্তি"}, {id:"laravel",name:"Laravel Rust"}, {id:"platform",name:"Platform ও SRE"}
  ],
  resources:[
    {id:"hello",group:"rust",name:"The Rust Book · Hello, World!",url:"https://doc.rust-lang.org/book/ch01-02-hello-world.html",why:"Day 1-এর main, println! ও compiler-এর ব্যাখ্যা একবার দেখো।",use:"নিজে লাইন বদলানোর পরে",lesson:"first-program"},
    {id:"play",group:"rust",name:"Rust Playground",url:"https://play.rust-lang.org/",why:"ইনস্টল ছাড়াই ছোট Rust উদাহরণ চালাও। কখনো secrets পেস্ট করো না।",use:"প্রথম দিন বা ফোন থেকে",lesson:"first-program"},
    {id:"book",group:"rust",name:"The Rust Book · Common Programming Concepts",url:"https://doc.rust-lang.org/book/ch03-00-common-programming-concepts.html",why:"Variable, data type আর control flow-এর জন্য তিনটি পরিচিত উদাহরণ তৈরি করো।",use:"সপ্তাহ ২",lesson:"variables"},
    {id:"cargo",group:"rust",name:"The Cargo Guide",url:"https://doc.rust-lang.org/cargo/guide/",why:"cargo new, run ও test-এর ভেতরের কাজ বোঝো।",use:"লোকাল Rust সেটআপের পরে",lesson:"cargo"},
    {id:"ownership",group:"rust",name:"The Rust Book · Ownership",url:"https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html",why:"Move বা borrow নিয়ে compiler থামালে এই অধ্যায়ে ফিরো।",use:"সপ্তাহ ৩",lesson:"ownership"},
    {id:"rustlings",group:"rust",name:"Rustlings",url:"https://github.com/rust-lang/rustlings",why:"Compiler error পড়ে ছোট exercise ঠিক করার বাড়তি অনুশীলন।",use:"একটি বিষয় বুঝতে আটকে গেলে",lesson:"compiler"},
    {id:"errors",group:"rust",name:"The Rust Book · Result",url:"https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html",why:"ভুল input-এ panic না করে ঠিকভাবে error ফেরানোর উদাহরণ।",use:"সপ্তাহ ৪",lesson:"errors"},
    {id:"rusttest",group:"rust",name:"The Rust Book · Writing Tests",url:"https://doc.rust-lang.org/book/ch11-01-writing-tests.html",why:"Happy path-এর পাশে empty input ও boundary test যোগ করো।",use:"Mini project-এর সময়",lesson:"mini-project"},
    {id:"install",group:"laravel",name:"Laravel Rust · Installation",url:"https://laravel.com/rust/docs/installation",why:"বর্তমান beta CLI ও prerequisites দেখে local app চালাও। PHP জানা বাধ্যতামূলক নয়।",use:"Rust ভিত্তি শেষ হলে",lesson:"laravel-setup"},
    {id:"lifecycle",group:"laravel",name:"Laravel Rust · Request Lifecycle",url:"https://laravel.com/rust/docs/lifecycle",why:"Request, middleware, handler আর response-এর মানচিত্র এঁকে ফেলো।",use:"HTTP বোঝার পর",lesson:"http"},
    {id:"route",group:"laravel",name:"Laravel Rust · Routing",url:"https://laravel.com/rust/docs/routing",why:"Generated route দেখে নিজের /healthz যোগ করো।",use:"সপ্তাহ ৫",lesson:"routes"},
    {id:"migrate",group:"laravel",name:"Laravel Rust · Migrations",url:"https://laravel.com/rust/docs/migrations",why:"Task table বানাও, test database আলাদা রাখো।",use:"CRUD শুরু করার আগে",lesson:"taskflow"},
    {id:"laratest",group:"laravel",name:"Laravel Rust · Testing",url:"https://laravel.com/rust/docs/testing",why:"Validation, user isolation এবং request outcome test করো।",use:"TaskFlow build-এর সময়",lesson:"taskflow"},
    {id:"deploy",group:"laravel",name:"Laravel Rust · Deployment",url:"https://laravel.com/rust/docs/deployment",why:"Build, environment, secrets, migrations ও health check আলাদা করো।",use:"Local test পাস হওয়ার পরে",lesson:"platform-capstone"},
    {id:"git",group:"platform",name:"Pro Git",url:"https://git-scm.com/book/en/v2",why:"Branch, commit, diff এবং rollback বোঝার reference।",use:"প্রথম local commit-এর সময়",lesson:"git-linux"},
    {id:"docker",group:"platform",name:"Docker · Publish a Port",url:"https://docs.docker.com/engine/network/port-publishing/",why:"Host ও container port কোনটা, এবং local bind কেন জরুরি বুঝো।",use:"Docker lab",lesson:"docker"},
    {id:"actions",group:"platform",name:"GitHub Actions · Rust",url:"https://docs.github.com/en/actions/tutorials/build-and-test-code/rust",why:"Pull request-এ একই Rust test বারবার চালানোর শুরু।",use:"Local tests পাস হওয়ার পরে",lesson:"ci"},
    {id:"otel",group:"platform",name:"OpenTelemetry · Signals",url:"https://opentelemetry.io/docs/concepts/signals/",why:"Log, metric ও trace কোন প্রশ্নের উত্তর দেয় আলাদা করো।",use:"প্রথম incident drill-এর পর",lesson:"observe"},
    {id:"kube",group:"platform",name:"Kubernetes Basics",url:"https://kubernetes.io/docs/tutorials/kubernetes-basics/",why:"Local deployment, rollout আর readiness বুঝো।",use:"Docker fundamentals-এর পরে",lesson:"kubernetes"},
    {id:"argo",group:"platform",name:"Argo CD",url:"https://argo-cd.readthedocs.io/en/stable/",why:"Git-এর desired state আর cluster-এর current state কীভাবে মেলে পড়ো।",use:"Manifest পড়তে পারার পর",lesson:"gitops"},
    {id:"slo",group:"platform",name:"Google SRE Workbook · SLOs",url:"https://sre.google/workbook/implementing-slos/",why:"Success rate বা latency লক্ষ্য ঠিক করার আগে কোন signal ব্যবহার করবে ভাবো।",use:"Capstone-এর পরে",lesson:"platform-capstone"}
  ]
};
