// Original exercises; source and pedagogy notes in sources.html.
globalThis.RUSTFORGE_ZERO = [
  {
    "id": "first-program",
    "title": "তোমার প্রথম প্রোগ্রাম",
    "min": 12,
    "goal": "কোনো ইনস্টল ছাড়াই কোড বদলে প্রথম output দেখো।",
    "parts": [
      "প্রোগ্রাম হলো কম্পিউটারকে দেওয়া নির্দেশের তালিকা। ডান পাশে যে লেখা দেখছ, সেটা Rust কোড। কম্পিউটার কোড থেকে যে ফল দেখায়, সেটাই output।",
      "`fn main()` হলো যেখান থেকে Rust প্রোগ্রাম শুরু হয়। `{` আর `}` তার ভেতরের নির্দেশগুলোকে ঘিরে রাখে।",
      "`println!(\"Hello, Rust!\");` একটি লাইন দেখায়। উদ্ধৃতি চিহ্নের ভেতরে লেখা থাকে। `!` বুঝিয়ে দেয় এটি একটি macro; আজ macro বানাতে হবে না। শেষের `;` নির্দেশটির সমাপ্তি।"
    ],
    "task": "আগে Run চাপো। তারপর উদ্ধৃতির ভেতরের লেখা বদলে `Hello, RustForge!` দেখাও। Check চাপলে output-এর সঙ্গে প্রত্যাশিত লাইন মিলবে।",
    "starter": "fn main() {\n    println!(\"Hello, Rust!\");\n}\n",
    "solution": "fn main() {\n    println!(\"Hello, RustForge!\");\n}\n",
    "out": "Hello, RustForge!",
    "hints": [
      "শুধু উদ্ধৃতির ভেতরের লেখা বদলাও।",
      "বড় হাতের অক্ষর, কমা, স্পেস এবং বিস্ময়চিহ্ন মিলিয়ে দেখো।"
    ],
    "quiz": [
      "কোড চলা শুরু হয় কোথা থেকে?",
      [
        "println!",
        "fn main()",
        "শেষের ;"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch01-02-hello-world.html"
  },
  {
    "id": "compiler",
    "title": "ভুল থেকে শেখো",
    "min": 10,
    "goal": "Compiler-এর বার্তা পড়ে ছোট syntax error ঠিক করো।",
    "parts": [
      "Compiler Rust কোডকে চালানোর মতো প্রোগ্রামে বদলায়। কোডের নিয়ম ভাঙলে এটি কোথায় সমস্যা হতে পারে জানায়।",
      "বার্তায় `error` এবং `-->`-এর পরে ফাইল, লাইন ও কলাম খোঁজো। কখনো ভুলটি দেখানো লাইনের একটু আগেও থাকে।"
    ],
    "task": "Run করো, compiler বার্তা পড়ো। `println!`-এর শুরু ও শেষের ডাবল কোট মিলিয়ে `Rust runs!` দেখাও.",
    "starter": "fn main() {\n    println!(\"Rust runs!);\n}\n",
    "solution": "fn main() {\n    println!(\"Rust runs!\");\n}\n",
    "out": "Rust runs!",
    "hints": [
      "প্রতিটি খোলা ডাবল কোটের একটি বন্ধ ডাবল কোট লাগে।",
      "শেষের উদ্ধৃতি `)`-এর আগে বসে।"
    ],
    "quiz": [
      "Compiler error দেখলে আগে কী করবে?",
      [
        "সব ফাইল মুছব",
        "নির্দেশিত লাইন ও কাছের কোড পড়ব",
        "কখনো Run করব না"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch01-02-hello-world.html"
  },
  {
    "id": "variables",
    "title": "Variable ও সংখ্যা",
    "min": 15,
    "goal": "নাম দিয়ে মান রাখো এবং যোগ করো।",
    "parts": [
      "`let apples = 2;` দিয়ে `apples` নামে একটি binding তৈরি হয়। এখন `apples` লিখলে Rust মানটি পায়।",
      "Rust স্বাভাবিকভাবে `let`-এর binding বদলাতে দেয় না। পরে নতুন মান বসাতে হলে `let mut` লাগবে। এখানে দুটি মান যোগ করে নতুন মান রাখাই সহজ।",
      "`println!(\"{}\", total);`-এ `{}`-এর জায়গায় `total`-এর মান দেখা যায়।"
    ],
    "task": "`apples` ও `oranges` যোগ করে `total` বানাও। ফল `5`।",
    "starter": "fn main() {\n    let apples = 2;\n    let oranges = 3;\n    let total = apples;\n    println!(\"{}\", total);\n}\n",
    "solution": "fn main() {\n    let apples = 2;\n    let oranges = 3;\n    let total = apples + oranges;\n    println!(\"{}\", total);\n}\n",
    "out": "5",
    "hints": [
      "নাম দুটির মাঝে `+` বসাও।",
      "`println!`-এর লাইন বদলানোর দরকার নেই।"
    ],
    "quiz": [
      "মূল মান না বদলে যোগফল রাখতে?",
      [
        "একটি নতুন let binding",
        "দুটি `main`",
        "কোটের ভেতর হিসাব"
      ],
      0
    ],
    "docs": "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html"
  },
  {
    "id": "types",
    "title": "Text, Boolean ও Integer",
    "min": 15,
    "goal": "মানের ধরন চিনে লেখা এবং সংখ্যা আলাদা করো।",
    "parts": [
      "`i32` পূর্ণসংখ্যা, `bool` মানে `true` বা `false`, আর `&str` দিয়ে এখানে text literal ধরা হচ্ছে।",
      "`12` একটি সংখ্যা। `\"12\"` দেখতে একই সংখ্যা হলেও Rust-এর কাছে লেখা। তাই লেখা দিয়ে সরাসরি গাণিতিক যোগ হয় না।",
      "Variable-এর পর `: i32` লিখলে মানের type স্পষ্ট করে বলা হয়।"
    ],
    "task": "`price`-কে integer করো, তারপর `discount` বাদ দিয়ে `9` দেখাও।",
    "starter": "fn main() {\n    let price: i32 = \"12\";\n    let discount: i32 = 3;\n    println!(\"{}\", price - discount);\n}\n",
    "solution": "fn main() {\n    let price: i32 = 12;\n    let discount: i32 = 3;\n    println!(\"{}\", price - discount);\n}\n",
    "out": "9",
    "hints": [
      "`\"12\"`-এর চারপাশে কী আছে?",
      "`12` লিখলে type annotation-এর সঙ্গে মিলবে।"
    ],
    "quiz": [
      "`\"12\"` কী?",
      [
        "একটি text literal",
        "একটি bool",
        "একটি i32 literal"
      ],
      0
    ],
    "docs": "https://doc.rust-lang.org/book/ch03-02-data-types.html"
  },
  {
    "id": "functions",
    "title": "Function: কাজের ছোট অংশ",
    "min": 18,
    "goal": "Input নিয়ে ফল ফেরত দেয় এমন function লেখো।",
    "parts": [
      "Function হলো নামে ডাকা যায় এমন একগুচ্ছ নির্দেশ। `fn double(n: i32) -> i32`-এ `n` হলো input, আর `-> i32` হলো ফেরত আসা মানের type।",
      "শেষের expression-এ সেমিকোলন না থাকলে Rust তার মান ফেরত দেয়। `n * 2` এখানে একটি expression।"
    ],
    "task": "`double` ঠিক করো। দুই call-এর ফল হবে `8` ও `14`।",
    "starter": "fn double(n: i32) -> i32 {\n    n\n}\nfn main() {\n    println!(\"{}\", double(4));\n    println!(\"{}\", double(7));\n}\n",
    "solution": "fn double(n: i32) -> i32 {\n    n * 2\n}\nfn main() {\n    println!(\"{}\", double(4));\n    println!(\"{}\", double(7));\n}\n",
    "out": "8\n14",
    "hints": [
      "Input-এর নাম `n`।",
      "শেষ লাইনে `n * 2` লিখো; শেষে `;` নয়।"
    ],
    "quiz": [
      "`-> i32` কী বোঝায়?",
      [
        "ফেরত আসা মানের type",
        "লাইন নম্বর",
        "function-এর নাম"
      ],
      0
    ],
    "docs": "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html"
  },
  {
    "id": "decisions",
    "title": "if / else দিয়ে সিদ্ধান্ত",
    "min": 15,
    "goal": "তথ্য দেখে ভিন্ন কাজ করো।",
    "parts": [
      "`if`-এর পরের শর্ত `true` হলে প্রথম block চলে, নইলে `else` block চলে। `>=` মানে সমান অথবা বড়।",
      "একাধিক input চালিয়ে boundary (যেমন ঠিক ৫০) দেখো। শুধু ৭০ দিয়ে পরীক্ষা করলে `>` আর `>=`-এর পার্থক্য ধরা পড়বে না।"
    ],
    "task": "৫০ বা বেশি হলে `Pass`, নইলে `Try again`। ৪৯, ৫০ ও ৭০ দিয়ে দেখো.",
    "starter": "fn grade(score: i32) -> &'static str {\n    if score > 50 { \"Pass\" } else { \"Try again\" }\n}\nfn main() {\n    for score in [49, 50, 70] { println!(\"{}\", grade(score)); }\n}\n",
    "solution": "fn grade(score: i32) -> &'static str {\n    if score >= 50 { \"Pass\" } else { \"Try again\" }\n}\nfn main() {\n    for score in [49, 50, 70] { println!(\"{}\", grade(score)); }\n}\n",
    "out": "Try again\nPass\nPass",
    "hints": [
      "ঠিক ৫০-কেও Pass হতে হবে।",
      "`>`-এর জায়গায় `>=` বসাও। `for` নিয়ে পরের পাঠে দেখব।"
    ],
    "quiz": [
      "কোন input boundary bug ধরে?",
      [
        "৭০",
        "৫০",
        "০"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  },
  {
    "id": "loops",
    "title": "Loop দিয়ে একই কাজ",
    "min": 16,
    "goal": "Range থেকে একে একে মান নাও।",
    "parts": [
      "`for n in 1..=3` দিয়ে n-এ একে একে ১, ২, ৩ আসে। `1..3` লিখলে ৩ বাদ পড়ে।",
      "Loop-এর body প্রতিবার কাজ করে, যেমন প্রতিটি সংখ্যা আলাদা লাইনে দেখানো।"
    ],
    "task": "`1`, `2`, `3` আলাদা লাইনে দেখাও।",
    "starter": "fn main() {\n    for n in 1..3 {\n        println!(\"{}\", n);\n    }\n}\n",
    "solution": "fn main() {\n    for n in 1..=3 {\n        println!(\"{}\", n);\n    }\n}\n",
    "out": "1\n2\n3",
    "hints": [
      "শেষের সংখ্যাও চাই।",
      "Range-এ `..=` ব্যবহার করো।"
    ],
    "quiz": [
      "`1..3`-এ কোন মান বাদ?",
      [
        "১",
        "২",
        "৩"
      ],
      2
    ],
    "docs": "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
  },
  {
    "id": "cargo",
    "title": "Cargo ও প্রথম আসল unit test",
    "min": 19,
    "goal": "Function-এর ফল `assert_eq!` দিয়ে পরীক্ষা করো।",
    "parts": [
      "Cargo Rust project তৈরি, build এবং test করে। নিজের কম্পিউটারে Rust সেটআপের পরে `cargo new hello-rust`, `cd hello-rust`, তারপর `cargo run` দিয়ে শুরু করা যায়।",
      "`#[test]` লাগানো function পরীক্ষার সময় চালানো হয়। `assert_eq!(actual, expected)` দুটি মান না মিললে test ব্যর্থ হয়। এই পাঠে Run ও Check উভয়ই আসল Rust test harness চালায়।"
    ],
    "task": "`add` function ঠিক করো যাতে ২টি test পাস করে। প্রথমে ভুল অবস্থায় Run করে failure দেখো।",
    "starter": "fn add(a: i32, b: i32) -> i32 { a - b }\n\n#[test]\nfn adds_positive() { assert_eq!(add(2, 3), 5); }\n\n#[test]\nfn adds_negative() { assert_eq!(add(-2, 3), 1); }\n",
    "solution": "fn add(a: i32, b: i32) -> i32 { a + b }\n\n#[test]\nfn adds_positive() { assert_eq!(add(2, 3), 5); }\n\n#[test]\nfn adds_negative() { assert_eq!(add(-2, 3), 1); }\n",
    "out": "@tests:2",
    "hints": [
      "Assertion বদলানোর প্রয়োজন নেই।",
      "Function-এ বিয়োগের চিহ্ন বদলে যোগ করো।"
    ],
    "quiz": [
      "স্থানীয় Cargo project-এ tests চালানোর command?",
      [
        "cargo new",
        "cargo test",
        "cargo run"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch11-01-writing-tests.html"
  },
  {
    "id": "ownership",
    "title": "Ownership: কে মানটি ধরে?",
    "min": 20,
    "goal": "Moved value error বুঝে ঠিক করো।",
    "parts": [
      "`String`-এর data-র একজন owner থাকে। `let saved = name;`-এ ownership `saved`-এ চলে যায়; পরে `name` ব্যবহার করলে compiler থামায়।",
      "যদি শুধু `saved`-ই লাগে, নতুন owner ব্যবহার করো। দুই জায়গা থেকে পড়তে চাইলে borrowing শিখব পরের পাঠে। `clone()` আলাদা copy তৈরি করে, কিন্তু এখানে তা দরকার নেই।"
    ],
    "task": "Move হওয়ার পর যে binding-টি বৈধ সেটি দিয়ে `Nazu` দেখাও।",
    "starter": "fn main() {\n    let name = String::from(\"Nazu\");\n    let saved = name;\n    println!(\"{}\", name);\n}\n",
    "solution": "fn main() {\n    let name = String::from(\"Nazu\");\n    let saved = name;\n    println!(\"{}\", saved);\n}\n",
    "out": "Nazu",
    "hints": [
      "`let saved = name;`-এর পর owner `saved`।",
      "`println!`-এর argument বদলাও।"
    ],
    "quiz": [
      "Move-এর পর কে owner?",
      [
        "দুজনই",
        "saved",
        "পুরোনো name"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"
  },
  {
    "id": "borrowing",
    "title": "Borrowing: না নিয়েও পড়ো",
    "min": 20,
    "goal": "Reference দিয়ে text পড়ো এবং আবার ব্যবহার করো।",
    "parts": [
      "`&String` মানে String-এর reference। ঠিকানার মতো ভাবতে পারো: পড়তে পারো, মালিকানা বদলায় না।",
      "`length(&name)`-এ `&` দিয়ে ধার দেওয়া হয়। কাজ শেষে মূল `name` এখনও ব্যবহারযোগ্য।",
      "Rust borrow-এর বৈধ সময় পরীক্ষা করে। `len()` এখানে ASCII text-এর byte গুনছে; বাংলা অক্ষরের সংখ্যা নয়।"
    ],
    "task": "প্রথমে দৈর্ঘ্য `4`, তারপর `Nazu` দেখাও। `name`-এর ownership যেন বদল না হয়।",
    "starter": "fn length(text: &String) -> usize { text.len() }\nfn main() {\n    let name = String::from(\"Nazu\");\n    println!(\"{}\", length(name));\n    println!(\"{}\", name);\n}\n",
    "solution": "fn length(text: &String) -> usize { text.len() }\nfn main() {\n    let name = String::from(\"Nazu\");\n    println!(\"{}\", length(&name));\n    println!(\"{}\", name);\n}\n",
    "out": "4\nNazu",
    "hints": [
      "Function `&String` চায়, `String` নয়।",
      "Call-এ `length(&name)` লিখো।"
    ],
    "quiz": [
      "Borrow করলে owner বদলায়?",
      [
        "হ্যাঁ, সবসময়",
        "না",
        "শুধু println! করলে"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html"
  },
  {
    "id": "structs",
    "title": "Struct: সম্পর্কিত data একসঙ্গে",
    "min": 16,
    "goal": "একটি Task-কে নামে চেনা field দিয়ে গঠন করো।",
    "parts": [
      "Struct হলো তোমার বানানো type। `Task`-এর title এবং done একসঙ্গে থাকে।",
      "`task.title` দিয়ে title পড়া হয়। Field-এর type মেনে মান লিখতে হয়; `bool`-এর `false` কোট ছাড়া।"
    ],
    "task": "`title` ও `done` print করে `Read Rust: false` দেখাও।",
    "starter": "struct Task { title: String, done: bool }\nfn main() {\n    let task = Task { title: String::from(\"Read Rust\"), done: false };\n    println!(\"{}\", task.title);\n}\n",
    "solution": "struct Task { title: String, done: bool }\nfn main() {\n    let task = Task { title: String::from(\"Read Rust\"), done: false };\n    println!(\"{}: {}\", task.title, task.done);\n}\n",
    "out": "Read Rust: false",
    "hints": [
      "দুটো `{}` ব্যবহার করো।",
      "দ্বিতীয় argument `task.done`।"
    ],
    "quiz": [
      "Struct দিয়ে কী করা যায়?",
      [
        "একাধিক সম্পর্কিত field এক type-এ রাখা",
        "HTTP server নিজে চালু করা",
        "একটি সংখ্যা মাত্র রাখা"
      ],
      0
    ],
    "docs": "https://doc.rust-lang.org/book/ch05-01-defining-structs.html"
  },
  {
    "id": "enums",
    "title": "Enum, Option ও match",
    "min": 20,
    "goal": "মান আছে আর নেই, দুই অবস্থাই সামলাও।",
    "parts": [
      "Enum-এর একাধিক variant থাকে। `Option<i32>` হতে পারে `Some(সংখ্যা)` অথবা `None`। অনুপস্থিত মানকে `0` ধরে নিতে হয় না।",
      "`match`-এ প্রতিটি variant-এর জন্য আলাদা branch লিখি। `Some(n)` লিখলে ভেতরের মান `n` নামে পাওয়া যায়।"
    ],
    "task": "মান থাকলে `7`, না থাকলে `Missing` দেখাও।",
    "starter": "fn show(value: Option<i32>) {\n    match value {\n        Some(n) => println!(\"{}\", n),\n        None => println!(\"0\"),\n    }\n}\nfn main() {\n    show(Some(7));\n    show(None);\n}\n",
    "solution": "fn show(value: Option<i32>) {\n    match value {\n        Some(n) => println!(\"{}\", n),\n        None => println!(\"Missing\"),\n    }\n}\nfn main() {\n    show(Some(7));\n    show(None);\n}\n",
    "out": "7\nMissing",
    "hints": [
      "`None` branch-এর output বদলাও।",
      "`Some(n)` আগেই সঠিক।"
    ],
    "quiz": [
      "`None` কী বোঝায়?",
      [
        "নিশ্চিতভাবে সংখ্যা ০",
        "মান নেই",
        "অবশ্যই compile error"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch06-02-match.html"
  },
  {
    "id": "vectors",
    "title": "Vec ও iterator",
    "min": 20,
    "goal": "একাধিক মান থেকে প্রয়োজনীয় অংশ গুনে নাও।",
    "parts": [
      "`Vec` হলো একই ধরনের item-এর বড় বা ছোট হতে পারা তালিকা। `iter()` ধার নিয়ে একে একে item দেয়।",
      "`filter` শুধু শর্ত মেলা item রেখে দেয়। `count()` কয়টি মিলেছে গোনে। এখানে `|&&n|` iterator/filter থেকে পাওয়া দুই স্তরের reference খুলে নেয়; আজ predicate-তে ফোকাস রাখো।"
    ],
    "task": "১৮ বা তার বেশি বয়সী কয়জন তা print করো। ফল `3`।",
    "starter": "fn main() {\n    let ages = vec![12, 18, 21, 17, 40];\n    let count = ages.iter().filter(|&&n| n > 18).count();\n    println!(\"{}\", count);\n}\n",
    "solution": "fn main() {\n    let ages = vec![12, 18, 21, 17, 40];\n    let count = ages.iter().filter(|&&n| n >= 18).count();\n    println!(\"{}\", count);\n}\n",
    "out": "3",
    "hints": [
      "ঠিক ১৮-ও রাখতে হবে।",
      "`filter`-এর ভেতরে `>=` বসাও।"
    ],
    "quiz": [
      "`filter` কী করে?",
      [
        "সব element ফেলে",
        "শর্ত মেলা element রাখে",
        "নিজে থেকে যোগফল করে"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch13-02-iterators.html"
  },
  {
    "id": "errors",
    "title": "Result দিয়ে error সামলাও",
    "min": 20,
    "goal": "User input পরিষ্কারভাবে গ্রহণ বা প্রত্যাখ্যান করো।",
    "parts": [
      "`parse::<i32>()` text-কে পূর্ণসংখ্যা বানানোর চেষ্টা করে। সফল হলে `Ok(value)`, ব্যর্থ হলে `Err(error)`।",
      "ভুল user input স্বাভাবিক ঘটনা। `unwrap()` দিয়ে program বন্ধ না করে `match` দিয়ে নিজের বার্তা দেখাতে পারো।"
    ],
    "task": "`\"42\"` দিলে `42`, `\"oops\"` দিলে `Invalid number` দেখাও।",
    "starter": "fn show(input: &str) {\n    match input.parse::<i32>() {\n        Ok(n) => println!(\"{}\", n),\n        Err(_) => println!(\"Error\"),\n    }\n}\nfn main() {\n    show(\"42\");\n    show(\"oops\");\n}\n",
    "solution": "fn show(input: &str) {\n    match input.parse::<i32>() {\n        Ok(n) => println!(\"{}\", n),\n        Err(_) => println!(\"Invalid number\"),\n    }\n}\nfn main() {\n    show(\"42\");\n    show(\"oops\");\n}\n",
    "out": "42\nInvalid number",
    "hints": [
      "ভুল input `Err` branch-এ যায়।",
      "`Err(_)`-এ প্রত্যাশিত বার্তা বসাও।"
    ],
    "quiz": [
      "`Result`-এর সফল variant কোনটি?",
      [
        "Some",
        "None",
        "Ok"
      ],
      2
    ],
    "docs": "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
  },
  {
    "id": "mini-project",
    "title": "Mini project: Task counter",
    "min": 25,
    "goal": "Struct, Vec, borrowing ও tests একসঙ্গে ব্যবহার করো।",
    "parts": [
      "সত্যিকারের app বানাতে অনেক ছোট কাজ জোড়া লাগে। এখানে `Task` থেকে শুধু অসমাপ্ত কাজ গুনব। `&[Task]` মানে Task-এর ধার করা slice; function-টি তালিকার মালিক নয়।",
      "প্রথমে খালি তালিকা, তারপর মিশ্র তালিকা পরীক্ষা করো। আসল API-তে এই function পুনরায় ব্যবহার করা যেতে পারে।"
    ],
    "task": "`pending` ঠিক করো। মিশ্র তালিকায় ২ এবং খালি তালিকায় ০ হতে হবে।",
    "starter": "struct Task { done: bool }\nfn pending(tasks: &[Task]) -> usize {\n    tasks.iter().filter(|task| task.done).count()\n}\n#[test]\nfn mixed() { assert_eq!(pending(&[Task {done: true}, Task {done: false}, Task {done: false}]), 2); }\n#[test]\nfn empty() { assert_eq!(pending(&[]), 0); }\n",
    "solution": "struct Task { done: bool }\nfn pending(tasks: &[Task]) -> usize {\n    tasks.iter().filter(|task| !task.done).count()\n}\n#[test]\nfn mixed() { assert_eq!(pending(&[Task {done: true}, Task {done: false}, Task {done: false}]), 2); }\n#[test]\nfn empty() { assert_eq!(pending(&[]), 0); }\n",
    "out": "@tests:2",
    "hints": [
      "অসমাপ্ত মানে `done` false।",
      "Rust-এ `!` boolean-এর মান উল্টায়।"
    ],
    "quiz": [
      "শুধু অসমাপ্ত কাজ রাখতে কোন predicate?",
      [
        "task.done",
        "!task.done",
        "true"
      ],
      1
    ],
    "docs": "https://doc.rust-lang.org/book/ch11-01-writing-tests.html"
  },
  {
    "id": "http",
    "title": "Browser থেকে server: HTTP",
    "min": 21,
    "goal": "Request → route → handler → response আঁকতে পারো।",
    "parts": [
      "তুমি URL খুললে browser server-কে request পাঠায়। `GET` মানে সাধারণত তথ্য চাই। `POST` দিয়ে নতুন তথ্য পাঠানো হয়।",
      "Router method এবং path দেখে সঠিক handler চালায়। Middleware আগে বা পরে request/response পরীক্ষা করতে পারে। Handler প্রয়োজনে database থেকে data নিয়ে response ফেরায়।",
      "`200` সফল, `404` পায়নি, `500` server-এর অপ্রত্যাশিত সমস্যা। JSON হলো সাজানো text-এ data পাঠানোর একটি পদ্ধতি।"
    ],
    "task": "চেনা একটি app বা জ্ঞান থাকা কোনো সাইটের request দেখো, তারপর request আর response আলাদা করে বোঝাও।",
    "steps": [
      "Browser Developer Tools-এর Network tab খুলো।",
      "পৃষ্ঠা reload করো; প্রথম document request বেছে Method, Status এবং URL খুঁজে নাও।",
      "নিজের ভাষায় বলো: route আর handler-এর কাজ কীভাবে আলাদা?"
    ],
    "commands": "curl -I https://example.com",
    "proof": "Method ও status দেখেছি এবং দুটির অর্থ বলতে পারি।",
    "quiz": [
      "`404` সাধারণত কী বোঝায়?",
      [
        "Resource পাওয়া যায়নি",
        "সব কিছু সফল",
        "Password ভুল"
      ],
      0
    ],
    "docs": "https://laravel.com/rust/docs/lifecycle"
  },
  {
    "id": "laravel-setup",
    "title": "Laravel Rust: প্রথম project",
    "min": 30,
    "goal": "Rust আর Laravel Rust-এর পার্থক্য বুঝে local app খোলো।",
    "parts": [
      "Rust হলো ভাষা; Laravel Rust হলো web app বানানোর জন্য Rust-এ তৈরি framework। এই track-এর জন্য PHP জানতে হয় না।",
      "Framework beta, তাই version-matched official docs ধরে এগোও। Laravel PHP/Herd-ও একই নামে CLI বসাতে পারে। `laravel --version` আর macOS/Linux-এ `which -a laravel` দিয়ে কোনটি চলছে দেখো।",
      "আগের পাঠগুলো browser-এই হয়। এবার Mac/PC-তে Rust, নতুন Laravel CLI এবং বাছা starter-এর প্রয়োজনীয় runtime লাগবে। তালিকা official installation guide-এ দেখো।"
    ],
    "task": "Official installation অনুসরণ করে একটি disposable app তৈরি করো; welcome page চললে নিচের checkpoint চিহ্নিত করো।",
    "steps": [
      "নতুন Laravel CLI আর Rust toolchain যাচাই করো।",
      "Project তৈরি করো, CLI-এর দেয়া database নির্দেশনা অনুসরণ করো। শেখার app-এ production database বা secrets ব্যবহার কোরো না।",
      "Terminal-এ দেখানো local URL খোলো এবং welcome page দেখো।"
    ],
    "commands": "rustc --version\ncargo --version\nlaravel --version\nlaravel new rustforge-demo --rust\ncd rustforge-demo\nlaravel dev",
    "proof": "নতুন app-এর welcome page আমার কম্পিউটারে খুলেছে।",
    "quiz": [
      "Herd-এর কারণে ভুল CLI চললে প্রথমে কী দেখবে?",
      [
        "Request body",
        "laravel --version ও CLI path",
        "Browser zoom"
      ],
      1
    ],
    "docs": "https://laravel.com/rust/docs/installation"
  },
  {
    "id": "routes",
    "title": "নিজের GET route ও handler",
    "min": 25,
    "goal": "একটি endpoint যোগ করে response যাচাই করো।",
    "parts": [
      "Route URL-কে handler-এর সঙ্গে যুক্ত করে। Handler কাজ করে response ফেরত দেয়। নতুন code কোথায় যাবে বোঝার জন্য generated app-এর existing route থেকে শুরু করো।",
      "Health endpoint ছোট একটি পদ্ধতিতে জানায় app সাড়া দিচ্ছে কি না। এখানে এটি database readiness দাবি করে না।",
      "প্রথমবার `async` দেখলে এটাকে আপাতত অপেক্ষা করতে পারে এমন function হিসেবে দেখো। Frontend বা PostgreSQL যোগ করার আগে HTTP response-টা বুঝে নাও।"
    ],
    "task": "Official Routing এবং Handlers-এর pattern ধরে `GET /healthz` route বানাও। Response: `200` এবং `ok`।",
    "steps": [
      "Generated app-এর existing GET route শনাক্ত করো। একই pattern-এ নতুন path নিবন্ধন করো।",
      "Existing handler return pattern অনুসরণ করে plain text `ok` ফেরাও।",
      "Terminal-এ দেখানো app URL ব্যবহার করে response যাচাই করো।"
    ],
    "commands": "curl -i http://127.0.0.1:8000/healthz",
    "proof": "আমার route-এ 200 এবং ok পেয়েছি। প্রয়োজন হলে URL-এর port মিলিয়েছি।",
    "quiz": [
      "Health response 200 দিলে database যাচাই হয়েছে?",
      [
        "অবশ্যই",
        "না, এখানে শুধু app সাড়া দেখেছি",
        "শুধু Vue হলে"
      ],
      1
    ],
    "docs": "https://laravel.com/rust/docs/routing"
  },
  {
    "id": "taskflow",
    "title": "TaskFlow: database, CRUD ও tests",
    "min": 40,
    "goal": "প্রথম app-এ task তৈরি ও পড়া, তারপর update/delete।",
    "parts": [
      "CRUD হলো Create, Read, Update, Delete। প্রথমে একটি Task table, validation এবং create/list বানাও। এরপর toggle ও delete যোগ করো।",
      "Migration schema বদলায়। Model app code-এ data-কে ধরতে সাহায্য করে। একই repository-তে checkout করা অন্য কাজ বা production database থেকে আলাদা test database ব্যবহার করো।",
      "Test তিনটি আচরণ যাচাই করবে: নিয়মমতো task বানানো যায়, খালি title প্রত্যাখ্যাত হয়, আর অন্য user-এর task বদলানো যায় না। প্রথম skill path হিসেবে React বেছে নাও; Vue একই backend-এর adaptation guide।"
    ],
    "task": "Workshop-এর প্রথম ধাপ থেকে এগিয়ে database-backed TaskFlow বানাও। React build, Rust tests আর data persistence আলাদা করে যাচাই করো।",
    "steps": [
      "Workshop খুলে প্রথমে setup এবং authentication চালাও।",
      "Migration, model, owner scope এবং validation দিয়ে Task তৈরি/পড়া যোগ করো। reboot/restart-এর পর task থেকে যায় কি না দেখো।",
      "Update/delete এবং উপরের তিনটি test যোগ করো। Vue চাইলে React baseline চলার পরে আলাদা করে port ও verify করো।"
    ],
    "commands": "cargo test\nnpm run build",
    "proof": "নিজের disposable database-এ CRUD ও ownership checks চালিয়েছি; browser simulation-কে ফল হিসেবে ধরিনি।",
    "quiz": [
      "অন্য user-এর task বদলানো আটকাতে কী দরকার?",
      [
        "Server-side owner check",
        "শুধু button লুকানো",
        "কোনো validation নয়"
      ],
      0
    ],
    "docs": "https://laravel.com/rust/docs/migrations"
  },
  {
    "id": "next",
    "title": "এর পর: Backend থেকে Platform",
    "min": 18,
    "goal": "এবার কী পড়বে তা নিজের লক্ষ্য দিয়ে বেছে নাও।",
    "parts": [
      "Backend লক্ষ্য হলে TaskFlow-এ validated API, pagination এবং integration tests যোগ করো। একসঙ্গে অনেক feature যোগ না করে একটি কাজের test লিখে তারপর বদলাও।",
      "Platform engineering চাইলে health check, config ও log দিয়ে শুরু। তারপর Docker, CI, deployment ও rollback। সবকিছুর আগেই একটা locally runnable service রাখো।",
      "AI infrastructure চাইলে সাধারণ HTTP service বোঝার পর timeout, bounded retries, queue এবং খরচ/latency measurement শেখো। Rust ownership ও error handling না বুঝে async-এ লাফ দেওয়ার দরকার নেই।"
    ],
    "task": "পরের শেখার লক্ষ্য বেছে নিচের ৩টি প্রশ্নের এক বাক্যের উত্তর লেখো।",
    "steps": [
      "আমি পরের সপ্তাহে কী ছোট feature বানাব?",
      "কীভাবে যাচাই করব যে সেটা কাজ করে?",
      "ভুল হলে কোন log, output বা test আমাকে সঠিক দিক দেখাবে?"
    ],
    "commands": "cargo test",
    "proof": "একটি পরবর্তী feature ও তার verification পদ্ধতি লিখেছি।",
    "quiz": [
      "Portfolio-র সবচেয়ে ভালো প্রমাণ কোনটি?",
      [
        "শুধু roadmap screenshot",
        "চলমান ছোট feature এবং যাচাইযোগ্য test",
        "দশটি অসমাপ্ত project"
      ],
      1
    ],
    "docs": "https://laravel.com/rust/docs/deployment"
  }
];
