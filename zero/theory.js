"use strict";
// Original Bengali explanations, with a reading pointer to each primary reference.
globalThis.RF_THEORY = {
  "first-program": {
    "label": "কোড, compile, run",
    "core": "কোড হলো নির্দেশ। Compiler সেই নির্দেশ থেকে চলার মতো প্রোগ্রাম বানায়; Run সেই প্রোগ্রাম চালায়।",
    "how": "`main` থেকে লাইনগুলো শুরু হয়। `println!` লেখাটি standard output-এ দেয়। Output-এ কোড নয়, কোড যা বলেছে সেটাই দেখবে।",
    "trap": "`println!`-এর ভেতরের লেখা বদলানো আর `println!` নামটা বদলানো এক কাজ নয়।",
    "read": "The Rust Book: Hello, World!",
    "focus": "Anatomy of a Rust Program অংশে `main`, braces ও `println!` আলাদা করে দেখো।",
    "source": "https://doc.rust-lang.org/book/ch01-02-hello-world.html"
  },
  "compiler": {
    "label": "Syntax ও compiler error",
    "core": "Syntax হলো কোড লেখার নিয়ম। কম্পাইল হওয়ার আগেই Rust অসম্পূর্ণ বা ভুল গঠনের অনেক কোড আটকে দেয়।",
    "how": "প্রথম error পড়ো, তারপর source-এর লাইন আর কলাম দেখো। একটা বন্ধ কোট না থাকলে পরের লাইনগুলোতেও error দেখা যেতে পারে। প্রথম ভুলটা ঠিক করে আবার চালাও।",
    "trap": "Compiler দেখানো লাইনেই সবসময় উৎসের ভুল থাকে না; আগের কোট বা বন্ধনীটাও দেখো।",
    "read": "The Rust Book: Hello, World!",
    "focus": "Compiling and Running অংশ পড়ো; তারপর নিজের exercise-এ error-এর লাইন চিহ্নিত করো।",
    "source": "https://doc.rust-lang.org/book/ch01-02-hello-world.html"
  },
  "variables": {
    "label": "নাম আর মান",
    "core": "Variable বা binding একটা মানকে নামে চেনায়। Rust-এ সাধারণ `let` binding-এর মান পরে বদলাতে চাইলে `mut` দরকার।",
    "how": "`let total = apples + oranges;`-এ আগে ডান দিকে যোগ হয়। তারপর ওই মানটির নাম হয় `total`। এতে `apples` আর `oranges` নিজেরা বদলায় না।",
    "trap": "একই নামে আবার `let` করা shadowing; পুরোনো binding-কে `mut` দিয়ে বদলানোর মতো নয়।",
    "read": "The Rust Book: Variables and Mutability",
    "focus": "Variables ও Shadowing অংশের দুই উদাহরণ পাশাপাশি দেখো।",
    "source": "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html"
  },
  "types": {
    "label": "Type কী",
    "core": "Type বলে একটা মান দিয়ে কোন কাজ করা যায়। সংখ্যা দিয়ে হিসাব করা যায়; দেখতে একই হলেও কোটের ভেতরের সংখ্যা হলো text।",
    "how": "`let price: i32 = 12;`-এ `i32` একটি signed integer type। Rust অনেক সময় RHS দেখে type বুঝে নেয়। কোথাও লেখা থেকে সংখ্যা চাইলে আলাদা করে parse করতে হয়।",
    "trap": "`12` আর `\"12\"` একই জিনিস নয়; কোটের ভেতরের মানকে নিজে থেকেই integer বানানো হবে ধরে নিও না।",
    "read": "The Rust Book: Data Types",
    "focus": "Scalar Types-এর Integers ও Booleans অংশ পড়ো; floating point এখন না পড়লেও চলবে।",
    "source": "https://doc.rust-lang.org/book/ch03-02-data-types.html"
  },
  "functions": {
    "label": "Input থেকে output",
    "core": "Function হলো একবার লেখা নিয়ম, যেটা নাম ধরে অনেকবার চালানো যায়। একই নিয়মে আলাদা input থেকে আলাদা ফল আসতে পারে।",
    "how": "`fn double(n: i32) -> i32`-এ `n` parameter। Call-এ `double(4)` দিলে সেইবার `n`-এর মান ৪। শেষ expression থেকে ৮ ফেরাতে শেষে সেমিকোলন দিই না।",
    "trap": "কনসোলে ফল দেখানো আর caller-কে মান ফেরত দেওয়া একই কাজ নয়।",
    "read": "The Rust Book: How Functions Work",
    "focus": "Parameters এবং Functions with Return Values পড়ো।",
    "source": "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html"
  },
  "decisions": {
    "label": "শর্ত ও সীমার মান",
    "core": "`if` এমন প্রশ্ন করে যার উত্তর `true` অথবা `false`। যে branch মেলে, সেটাই চলে।",
    "how": "পাসের শর্ত `score >= 50` হলে ৪৯ false, ৫০ true, ৫১ true। সীমার মান ৫০ পরীক্ষা করলে অনেক off-by-one ভুল ধরা পড়ে।",
    "trap": "শুধু ৭০ আর ১০ দিয়ে test করলে ঠিক ৫০ নিয়ে ভুলটা চোখে না-ও পড়তে পারে।",
    "read": "The Rust Book: Control Flow",
    "focus": "if Expressions অংশে condition ও else-এর কাজ দেখো।",
    "source": "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  },
  "loops": {
    "label": "পুনরাবৃত্তি ও range",
    "core": "Loop একই নির্দেশ একাধিকবার চালায়। Range দিয়ে আগে বলে দাও কোন মান থেকে কোথায় থামবে।",
    "how": "`1..3` থেকে ১ ও ২ আসে; `1..=3` থেকে ১, ২, ৩ আসে। প্রতিবার `n` পরের মান ধরে আর loop-এর body চলে।",
    "trap": "শেষের সংখ্যা দেখাতে চাইলে `..` আর `..=` গুলিয়ে ফেলো না।",
    "read": "The Rust Book: Control Flow",
    "focus": "Looping Through a Collection with for অংশ পড়ো।",
    "source": "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  },
  "cargo": {
    "label": "Build, Run ও Test",
    "core": "Cargo Rust project-এর build ও test চালায়। Test হলো কিছু নিয়ম লিখে ফল ঠিক আছে কি না বারবার যাচাই করা।",
    "how": "`cargo run` প্রোগ্রাম চালায়। `cargo test` test harness চালায় এবং `#[test]` লেখা function খুঁজে নেয়। `assert_eq!`-এ দুই মান না মিললে ওই test fail করে।",
    "trap": "Test fail মানেই test বদলানো দরকার না। আগে দেখো function চাওয়া আচরণ করছে কি না।",
    "read": "The Rust Book: Writing Tests",
    "focus": "Anatomy of a Test Function অংশে `#[test]` ও assertion আলাদা করো।",
    "source": "https://doc.rust-lang.org/book/ch11-01-writing-tests.html"
  },
  "ownership": {
    "label": "মালিকানা ও move",
    "core": "Ownership বলে এর দায়িত্ব এখন কোন binding-এর। `String` অন্য নামে move করলে আগের নাম দিয়ে সেই মান ব্যবহার করতে পারবে না।",
    "how": "`let saved = name;`-এর পরে `saved` থেকে text পড়ো। `i32`-এর মতো `Copy` type-এর আচরণ আলাদা; প্রতিটি মান move হয় এমন নয়।",
    "trap": "Move হলেই সব bytes নতুন জায়গায় গভীরভাবে copy হয়, এমন ধরে নিও না। এখানে গুরুত্বপূর্ণ হলো এরপর কোন binding ব্যবহার করা বৈধ।",
    "read": "The Rust Book: What Is Ownership?",
    "focus": "Variables and Data Interacting with Move অংশ পড়ো; পাশে Copy উদাহরণটি মিলিয়ে দেখো।",
    "source": "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"
  },
  "borrowing": {
    "label": "Reference দিয়ে ধার নেওয়া",
    "core": "Reference হলো অন্যের মালিকানায় থাকা মান ব্যবহার করার উপায়। `&` দিয়ে দেখলে সাধারণত মালিকানা নিতে হয় না।",
    "how": "`length(&name)` মানে function নামটি ধার নিয়ে পড়ে। সাধারণত একই সময়ে একাধিক shared reference অথবা একটিমাত্র সক্রিয় mutable reference রাখা যায়, দুই ধরন একসঙ্গে নয়।",
    "trap": "`&` দেওয়া মানে নতুন `String` বানানো নয়। শুধু পড়তে হলে প্রয়োজনমতো `&str` নিলে `String` ছাড়া অন্য text-ও গ্রহণ করতে পারে।",
    "read": "The Rust Book: References and Borrowing",
    "focus": "References and Borrowing-এর প্রথম example পড়ো, তারপর Mutable References-এর নিয়মটা দেখো।",
    "source": "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html"
  },
  "structs": {
    "label": "সম্পর্কিত data এক type-এ",
    "core": "Struct এক জিনিসের নানা তথ্যকে আলাদা নামে ধরে। যেমন task-এর title ও কাজটা শেষ হয়েছে কি না।",
    "how": "`Task { title, done }` থেকে তুমি `task.title` আর `task.done` আলাদা করে পড়ো। Type-এ field-এর নাম ও ধরন থাকায় কোন তথ্য কী বোঝায় তা বুঝতে সুবিধা হয়।",
    "trap": "Struct declaration আর data-সহ একটি instance আলাদা। Type লিখলেই কোনো task তৈরি হয় না।",
    "read": "The Rust Book: Defining and Instantiating Structs",
    "focus": "Struct ঘোষণার উদাহরণ থেকে instance বানানো ও field access অংশটুকু দেখো।",
    "source": "https://doc.rust-lang.org/book/ch05-01-defining-structs.html"
  },
  "enums": {
    "label": "এক মান, একাধিক সম্ভাব্য অবস্থা",
    "core": "Enum বলে একটা মান কোন কোন অবস্থার একটি হতে পারে। `Option<T>`-এ একটি মান আছে `Some(T)`, অথবা নেই `None`।",
    "how": "`match` দিয়ে দুই অবস্থার জন্য আলাদা কাজ করি। `Some(n)`-এ `n`-এর ভেতরের মান পাওয়া যায়। সম্ভাব্য সব অবস্থা ধরতে Rust তোমাকে মনে করিয়ে দেয়।",
    "trap": "মান নেই বলে ০ ধরে নিও না। ০ কখনো বাস্তব input হতে পারে।",
    "read": "The Rust Book: The match Control Flow Construct",
    "focus": "Matching with Option<T> ও exhaustive match-এর উদাহরণ দেখো।",
    "source": "https://doc.rust-lang.org/book/ch06-02-match.html"
  },
  "vectors": {
    "label": "তালিকা, বাছাই ও গণনা",
    "core": "`Vec` একই type-এর একাধিক item রাখে আর বড় বা ছোট হতে পারে। Iterator একবারে এক item নিয়ে এগোয়।",
    "how": "`iter()` দিয়ে তালিকা ধার নিই। `filter` বলে কোনটা রাখবে; `count()` কয়টা রেখেছে গোনে। `filter` নিজে যোগফল করে না।",
    "trap": "`iter` আর `into_iter` সবসময় একই নয়। এই কাজে তালিকাটি রেখে শুধু পড়তে চাই।",
    "read": "The Rust Book: Processing a Series of Items with Iterators",
    "focus": "Methods that Produce Other Iterators ও filter-এর উদাহরণ দেখো।",
    "source": "https://doc.rust-lang.org/book/ch13-02-iterators.html"
  },
  "errors": {
    "label": "ভুল input-ও একটি প্রত্যাশিত পথ",
    "core": "`Result<T,E>` বোঝায় কাজ সফল হলে `Ok(T)`, ব্যর্থ হলে `Err(E)`। দুই অবস্থাই caller দেখতে পারে।",
    "how": "`\"42\".parse::<i32>()` মান দিতে পারে; `\"চা\"` পারবে না। `match` করে ব্যবহারকারীকে অর্থপূর্ণ বার্তা দিলে ভুল input-এ app বন্ধ করতে হয় না।",
    "trap": "সব error-এ `unwrap()` ব্যবহার করলে ভুল input-এ panic হতে পারে। আগে বিবেচনা করো ব্যবহারকারী আবার চেষ্টা করতে পারবে কি না।",
    "read": "The Rust Book: Recoverable Errors with Result",
    "focus": "Matching on Different Errors-এর প্রথম অংশ পড়ো; `?` পরে ফিরেও পড়তে পারো।",
    "source": "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
  },
  "mini-project": {
    "label": "Data ও নিয়ম আলাদা করে test",
    "core": "Task-এর data আর ‘বাকি কাজ কয়টা’ এই নিয়ম আলাদা রাখলে নিয়মটি database, UI বা network ছাড়া test করা যায়।",
    "how": "`pending(&[Task])` তালিকা ধার নেয় এবং শুধু অসমাপ্তগুলো গোনে। খালি তালিকা আর মিশ্র তালিকা দুই রকম input, তাই দুইটি test দরকার।",
    "trap": "Test-এ শুধু যে example কোডের পাশে দেওয়া আছে সেটা নয়; খালি বা সীমার input-ও দাও।",
    "read": "The Rust Book: Writing Tests",
    "focus": "Checking Results with assert! ও assert_eq! দেখে নিজের আরও একটি case বানাও।",
    "source": "https://doc.rust-lang.org/book/ch11-01-writing-tests.html"
  },
  "http": {
    "label": "HTTP request ও response",
    "core": "Client কী চায় বলে request পাঠায়। Server উত্তর দেয় response-এ। Method কাজের ধরন, path ঠিকানা, status ফলের সারাংশ।",
    "how": "`GET /products/tea` দিয়ে তথ্য চাই। `200` সফল, `404` resource পাওয়া যায়নি। আর connection refused হলে HTTP status পাওয়ার আগেই সংযোগ থেমেছে।",
    "trap": "URL সঠিক দেখালেই response `200` হবে না; method, route আর handler আলাদা করে দেখো।",
    "read": "Laravel Rust: Request Lifecycle",
    "focus": "The First Steps ও Routing অংশে browser থেকে route পর্যন্ত পথ দেখো।",
    "source": "https://laravel.com/rust/docs/lifecycle"
  },
  "laravel-setup": {
    "label": "ভাষা আর framework-এর ভূমিকা",
    "core": "Rust হলো ভাষা। Laravel Rust হলো সেই ভাষায় web app বানানোর framework। এটি routing ও app structure সাজাতে সাহায্য করে, কিন্তু Rust শেখার বদলি নয়।",
    "how": "আগে toolchain, তারপর Laravel CLI, তারপর নতুন project। Version ও prerequisites মিলিয়ে local service থেকে প্রথম response নাও।",
    "trap": "Laravel PHP-এর installer আর Laravel Rust-এর দরকারি CLI একই command নামে থাকতে পারে; কাজ শুরুর আগে version দেখো।",
    "read": "Laravel Rust: Installation",
    "focus": "Prerequisites ও Creating a Laravel Application-এর বর্তমান version-matched নির্দেশ দেখো।",
    "source": "https://laravel.com/rust/docs/installation"
  },
  "routes": {
    "label": "Route, handler ও health endpoint",
    "core": "Route method+path থেকে কাজের জায়গা বাছাই করে। Handler request-এর জন্য নির্দিষ্ট কাজ করে এবং response ফেরত দেয়।",
    "how": "`GET /healthz` handler শুধু ‘process উত্তর দিচ্ছে’ বলতে পারে। Dependency ঠিক আছে কিনা আলাদা readiness check-এ বোঝানো যায়।",
    "trap": "`/healthz` 200 পেলেই database, queue আর অন্য সব dependency ভালো, এটা প্রমাণ হয় না।",
    "read": "Laravel Rust: Routing",
    "focus": "Basic Routing আর route registration-এর উদাহরণ দেখে GET endpoint-এর pattern বুঝো।",
    "source": "https://laravel.com/rust/docs/routing"
  },
  "taskflow": {
    "label": "CRUD, schema ও ownership",
    "core": "Data-র নিয়ম এক স্তরে নয়। Migration table-এর shape ঠিক করে, validation input-এর নিয়ম দেখে, authorization কে কী করতে পারবে ঠিক করে।",
    "how": "User-এর task list query owner দিয়ে সীমিত রাখো। বদলানোর সময়ও server একই owner check করবে। তারপর data লিখে restart দিয়ে persistence মিলিয়ে দেখো।",
    "trap": "UI-তে button লুকিয়ে authorization হয় না। অন্য user-এর ID দিয়ে request এলে server-এই তাকে আটকাতে হবে।",
    "read": "Laravel Rust: Testing",
    "focus": "HTTP tests থেকে validation আর authenticated request-এর pattern বেছে নিজের তিন case লেখো।",
    "source": "https://laravel.com/rust/docs/testing"
  },
  "next": {
    "label": "ছোট লক্ষ্য, দৃশ্যমান প্রমাণ",
    "core": "একটা ছোট feature, তার pass/fail শর্ত এবং চালানোর নির্দিষ্ট ধাপ লিখতে পারলে roadmap কাজে লাগে।",
    "how": "‘Backend শিখব’ অস্পষ্ট। ‘খালি title reject হবে এবং test pass করবে’ দেখে বোঝা যায় কাজ ঠিক হয়েছে কি না। এবার একটা release checklist-ও একইভাবে লিখতে পারো।",
    "trap": "কতগুলো tool দেখে ফেলেছ সেটা নয়; কাজটা নতুন checkout-এ আবার চালিয়ে দেখাতে পারা বেশি গুরুত্বপূর্ণ।",
    "read": "Laravel Rust: Deployment",
    "focus": "What goes on the server ও Health checks দেখে ছোট যাচাই তালিকা লেখো।",
    "source": "https://laravel.com/rust/docs/deployment"
  },
  "git-linux": {
    "label": "Process, connection ও Git",
    "core": "Terminal file আর process-এর সঙ্গে কাজ করে। Git file-এ কী বদলেছে তার ইতিহাস রাখে; Git service চালায় বা মেরামত করে না।",
    "how": "Server terminal-এ logs দেখো, আর দ্বিতীয় terminal-এ curl দিয়ে request দাও। পরিবেশ ঠিক করে যখন working অবস্থা পাও, commands README-তে রেখে commit করো।",
    "trap": "404 আর connection refused একই সমস্যা নয়। আগে কোন স্তর থেকে error আসছে সেটা বলো।",
    "read": "Pro Git",
    "focus": "Git Basics থেকে Recording Changes আর Viewing the Commit History পড়ো।",
    "source": "https://git-scm.com/book/en/v2"
  },
  "docker": {
    "label": "Image, container ও port",
    "core": "Image চলার জন্য তৈরি file আর setup-এর প্যাকেট। Container হলো ওই image থেকে চালু করা আলাদা process environment।",
    "how": "`127.0.0.1:8080:80`-এ host address+port 8080 থেকে container-এর 80-এ traffic যায়। Local exercise-এ loopback bind রাখলে বাইরে প্রকাশ করা লাগে না।",
    "trap": "Container-এর ভেতর port 80 দেখলেই host-এ port 80 খোলা আছে ধরে নিও না। Mapping দেখো।",
    "read": "Docker Docs: Port publishing and mapping",
    "focus": "Publishing ports ও localhost bind-এর উদাহরণ পড়ো।",
    "source": "https://docs.docker.com/engine/network/port-publishing/"
  },
  "ci": {
    "label": "CI ও পুনরাবৃত্ত পরীক্ষা",
    "core": "CI হলো নতুন পরিবর্তন এলে পরিষ্কার পরিবেশে নির্দিষ্ট steps বারবার চালানো। এতে ‘আমার কম্পিউটারে তো চলে’ সমস্যা দ্রুত ধরা পড়ে।",
    "how": "Trigger এলে runner code checkout করে, toolchain নেয়, test চালায়। Log দেখে বোঝো setup-এ fail করেছে নাকি test assertion-এ।",
    "trap": "CI pass মানে production deploy হয়েছে নয়। Release আলাদা ধাপ।",
    "read": "GitHub Actions: Building and testing Rust",
    "focus": "Rust workflow উদাহরণে checkout, toolchain আর test step আলাদা করে দেখো।",
    "source": "https://docs.github.com/en/actions/tutorials/build-and-test-code/rust"
  },
  "observe": {
    "label": "Logs, metrics ও traces",
    "core": "Log একটি ঘটনার বিবরণ, metric সময়জুড়ে সংখ্যায় অবস্থা, trace একটি request-এর চলার পথ।",
    "how": "HTTP status+latency লিখলে আগে সমস্যা ঘটেছে কি না বুঝবে। যদি একাধিক service থাকে, trace দিয়ে ওই request কোথায় দেরি করেছে বোঝা সহজ হয়।",
    "trap": "একবার local curl চালিয়ে কম latency পেলেই production-এ একই হবে বলা যায় না।",
    "read": "OpenTelemetry: Signals",
    "focus": "Traces, Metrics, Logs-এর সংক্ষিপ্ত সংজ্ঞাগুলো পড়ো।",
    "source": "https://opentelemetry.io/docs/concepts/signals/"
  },
  "kubernetes": {
    "label": "Desired state ও health probes",
    "core": "Deployment বলে কতগুলো replica আর কোন image চাও। Kubernetes সেই লক্ষ্য ধরে রাখতে চেষ্টা করে। Probe দিয়ে app-এর অবস্থা মাপে।",
    "how": "Readiness ঠিক না থাকলে Pod সাধারণ service traffic পাওয়ার জন্য প্রস্তুত নয়। Liveness বারবার fail করলে container restart হতে পারে। Startup probe থাকলে app ওঠার সময় অন্য probe-এর আগে সুযোগ দেয়।",
    "trap": "Readiness fail আর restart এক নয়। ধীর database কারণে সব container restart করলেই সমস্যা সারে না।",
    "read": "Kubernetes: Probes",
    "focus": "Readiness, Liveness ও Startup Probe-এর সংজ্ঞা পাশাপাশি পড়ো।",
    "source": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
  },
  "gitops": {
    "label": "Desired config বনাম চলমান অবস্থা",
    "core": "GitOps জানায় Git-এ ঘোষিত config কী চাই আর cluster-এ চলছে কী। Controller দুইটা তুলনা করে এবং সেটিংস অনুযায়ী sync করতে পারে।",
    "how": "Git diff-এ `replicas: 1` থেকে `2` দেখা গেলেও সেটা চাহিদা মাত্র। Apply বা controller-এর কার্যক্রমের পরে cluster-এর অবস্থা বদলায়।",
    "trap": "Git-এ commit করলেই সবসময় সাথে সাথে live বদলাবে না; sync policy ও status চেক করো।",
    "read": "Argo CD: Declarative GitOps CD",
    "focus": "What Is Argo CD? ও How it works অংশে sync-এর ভূমিকা দেখো।",
    "source": "https://argo-cd.readthedocs.io/en/stable/"
  },
  "platform-capstone": {
    "label": "একজন নতুন developer-এর জন্য paved path",
    "core": "Platform কাজের লক্ষ্য শুধু server চালানো নয়। নতুন developer যেন বারবার সাহায্য না চেয়েও নির্ভরযোগ্যভাবে service চালাতে ও যাচাই করতে পারে।",
    "how": "README + version + local run + CI + health/log + recovery: প্রতিটি ধাপের শেষে দেখা যায় এমন ফল রাখো। Clean checkout-এ নিজে বা অন্য কাউকে দিয়ে প্রথমবার চালিয়ে মিলিয়ে নাও।",
    "trap": "Local drill পাস মানে production SLO নিশ্চিত নয়। বাস্তব reliability মাপতে production signal ও আলাদা সময়সীমা দরকার।",
    "read": "Google SRE Workbook: Implementing SLOs",
    "focus": "প্রথমে SLI ও SLO-এর পার্থক্য পড়ো; local test-কে production SLO ধরে নিও না।",
    "source": "https://sre.google/workbook/implementing-slos/"
  }
};
