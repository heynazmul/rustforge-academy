// Original RustForge learning examples; references in sources.html.
globalThis.RUSTFORGE_ZERO = [
  {
    "id": "first-program",
    "title": "আজ তোমার প্রথম Rust কোড",
    "min": 12,
    "goal": "কিছুই আগে জানা লাগবে না। একটা লাইন বদলাবে আর নিজের চোখে দেখবে কোডটা কী করে।",
    "parts": [
      "কোড মানে কম্পিউটারকে লেখা নির্দেশ। কোড লেখার জায়গায় নির্দেশটি আছে। কম্পিউটার নির্দেশ মেনে যে ফল দেখায়, সেটাই output।",
      "`fn main()` হলো শুরুর দরজা। তার পরের `{` থেকে পরের `}` পর্যন্ত যা লেখা, Rust সেখান থেকে চালায়।",
      "`println!(\"Hello, Rust!\");` মানে এক লাইন লেখা দেখাও। আজ শুধু ডাবল কোটের ভেতরের লেখা বদলাবে। বাকি চিহ্নগুলো একই রাখো।"
    ],
    "task": "আগে কিছু না বদলে Run চাপো। ফল দেখবে `Hello, Rust!`। তারপর কোটের ভেতর `Hello, RustForge!` লিখে Check চাপো। শেষে ছোট প্রশ্নটার উত্তর দাও।",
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
    "docs": "https://doc.rust-lang.org/book/ch01-02-hello-world.html",
    "example": [
      "দোকানের নামফলক ভাবো",
      "নামফলকে কী লেখা থাকবে, তুমি ঠিক করো। এখানে উদ্ধৃতির ভেতরের ছোট লেখাটুকুই সেই নামফলক। বাকিটা Rust-কে বলে লেখাটা দেখাতে।",
      "println!(\"চায়ের দোকান\");",
      "চায়ের দোকান"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch01-02-hello-world.html",
    "example": [
      "দুটো দরজা, দুটো চিহ্ন",
      "একটা কথা শুরু করলে যেমন উদ্ধৃতি খুলে শেষে বন্ধ করো, কোডেও তাই। একটা কোট বাদ গেলে compiler বার্তা দিয়ে থামবে; প্রোগ্রাম চালায়নি বলেই output ফাঁকা।",
      "println!(\"আজ দোকান খোলা\");",
      "আজ দোকান খোলা"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html",
    "example": [
      "ফলের ঝুড়ির হিসাব",
      "এক ঝুড়িতে ২টা আম, অন্যটায় ৪টা। দুই ঝুড়ির নাম আলাদা রাখলে মোট কত, সেটা খুব সহজে বলা যায়। Variable সেই নামের মতো।",
      "let mangoes = 2;\nlet more = 4;\nprintln!(\"{}\", mangoes + more);",
      "6"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch03-02-data-types.html",
    "example": [
      "দাম লেখা আর দাম গোনা এক নয়",
      "রসিদে \"20\" দেখতে একই হলেও, কোটের ভেতর থাকলে ওটা লেখা। হিসাব করতে Rust-কে সংখ্যা 20 দিতে হবে।",
      "let price: i32 = 20;\nlet label: &str = \"20\";\nprintln!(\"{} / {}\", price + 2, label);",
      "22 / 20"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html",
    "example": [
      "একটা নিয়ম, অনেক হিসাব",
      "এক গ্লাসের দাম ১০ টাকা হলে যেকোনো পরিমাণের বিল = গ্লাসের সংখ্যা × ১০। Function-টা নিয়ম একবার লিখে যতবার দরকার ব্যবহার করতে দেয়।",
      "fn bill(glasses: i32) -> i32 { glasses * 10 }\n// main-এর ভেতরে: println!(\"{}\", bill(3));",
      "30"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch03-05-control-flow.html",
    "example": [
      "ঠিক ৫০ পেলেও পাস",
      "৪৯ আর ৫০ পাশাপাশি বসিয়ে দেখো। নিয়মে যদি ৫০-সহ পাস হয়, শুধু ‘বড়’ নয়, ‘সমান অথবা বড়’ও দরকার।",
      "49 >= 50  // false\n50 >= 50  // true",
      "৪৯ → Try again, ৫০ → Pass"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch03-05-control-flow.html",
    "example": [
      "টোকেন ধরে ডাকো",
      "দোকানে ১, ২, ৩ নম্বর টোকেনকে একে একে ডাকতে তিনবার আলাদা নির্দেশ লেখার দরকার নেই। Loop-কে শুরু আর শেষটা বলো।",
      "for token in 1..=3 { println!(\"{}\", token); }",
      "1, 2, 3 আলাদা লাইনে"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch11-01-writing-tests.html",
    "example": [
      "বিলের হিসাব মেলে?",
      "বিলে ২ আর ৩ যোগ করলে ৫ হওয়া উচিত। Test নিজের মতো করে সেই হিসাব করে, তারপর তুমি যে ফল চেয়েছ তার সঙ্গে মিলিয়ে দেখে।",
      "assert_eq!(2 + 3, 5);",
      "মিলেছে, তাই test ব্যর্থ হবে না।"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html",
    "example": [
      "চাবিটা এখন কার হাতে?",
      "মনে করো একটা মাত্র চাবি। রিমা থেকে বাপ্পির কাছে গেলে রিমার হাতে আর চাবি নেই। Rust-এর String move-এ পুরোনো নামে আর মানটি ব্যবহার করা যায় না।",
      "let from = String::from(\"key\");\nlet to = from;\nprintln!(\"{}\", to);",
      "key"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html",
    "example": [
      "খাতা নিয়ে না গিয়ে পড়া",
      "বন্ধুর খাতার একটা পাতায় চোখ বুলিয়ে সে আবার নিজের খাতা ব্যবহার করতে পারে। Reference দিয়ে Rust-এ একইভাবে মানের মালিকানা না নিয়েই পড়ো।",
      "let text = String::from(\"Tea\");\nlet borrowed = &text;\nprintln!(\"{}\", borrowed);",
      "Tea"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch05-01-defining-structs.html",
    "example": [
      "একটা পার্সেলের দুই তথ্য",
      "পার্সেলের নাম আর পৌঁছেছে কি না, দুটো তথ্য আলাদা জায়গায় খুঁজতে হবে না। একই পার্সেলের নিচে দুইটা আলাদা field রাখতে পারো।",
      "struct Parcel { name: String, delivered: bool }",
      "Parcel-এর name আর delivered আলাদা field।"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch06-02-match.html",
    "example": [
      "ফোন নম্বর আছে, অথবা নেই",
      "কারও ফোন নম্বর না থাকলে ০ লিখলে মনে হতে পারে ওটাই নম্বর। Option দিয়ে সরাসরি বলো: একটা মান আছে, কিংবা নেই।",
      "let seat: Option<i32> = Some(7);\nlet unassigned: Option<i32> = None;",
      "প্রথম জনের সিট ৭; দ্বিতীয় জনের সিট বরাদ্দ হয়নি।"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch13-02-iterators.html",
    "example": [
      "তালিকায় ১৮ বা তার বেশি",
      "সব বয়সের তালিকায় সবার বয়স যোগ না করে, শর্ত মেলে এমন মানুষ কয়জন গুনো। ঠিক ১৮-কেও ধরতে হবে।",
      "বয়স: [12, 18, 21, 17, 40]\nমেলে: 18, 21, 40",
      "3"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html",
    "example": [
      "ফর্মে কেউ উল্টোটা লিখতেই পারে",
      "বয়সের ঘরে 42 লিখলে সংখ্যা পাওয়া যায়। কেউ ‘চা’ লিখলে প্রোগ্রাম বন্ধ না করে বলো, সংখ্যাটা আবার লিখতে।",
      "\"42\".parse::<i32>()  // Ok(42)\n\"চা\".parse::<i32>()  // Err(...)",
      "মান পেলাম, অথবা বুঝিয়ে বললাম কেন পেলাম না।"
    ]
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
    "docs": "https://doc.rust-lang.org/book/ch11-01-writing-tests.html",
    "example": [
      "আজ কতগুলো কাজ বাকি?",
      "বাজার করা শেষ, পড়া আর বিল দেওয়া বাকি। পুরো তালিকা না বদলিয়েই বাকি কাজ গুনে দেখাও। ফাঁকা তালিকাও পরীক্ষা করো।",
      "done: [true, false, false]\nখালি তালিকা: []",
      "বাকি ২; খালি তালিকায় ০।"
    ]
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
    "docs": "https://laravel.com/rust/docs/lifecycle",
    "example": [
      "দোকানে কী জানতে চাও?",
      "দোকানদারকে দাম জিজ্ঞেস করা হলো request। দোকানদার ২০ টাকা বললে সেটা response। Web-এ request-এর একটা ঠিকানা আর method থাকে।",
      "GET /products/tea\n200 OK\n{ \"price\": 20 }",
      "দাম চাওয়া হয়েছিল; server দাম জানাল।"
    ]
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
    "docs": "https://laravel.com/rust/docs/installation",
    "example": [
      "খালি খাতা বনাম ছাপানো ফর্ম",
      "Rust-এ তুমি নির্দেশ লেখো। Laravel Rust আগেই route ও app-এর জায়গাগুলো সাজিয়ে দেয়। তাই নতুন app বানিয়ে আগে welcome page দেখা হলো প্রথম ছোট জয়।",
      "laravel new rustforge-demo --rust\ncd rustforge-demo\nlaravel dev",
      "Terminal-এ যে local URL দেখাবে, browser-এ সেটা খুলবে।"
    ]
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
    "docs": "https://laravel.com/rust/docs/routing",
    "example": [
      "ঠিকানা দেখে সঠিক কাউন্টারে",
      "/healthz ঠিকানায় গেলে router নির্দিষ্ট handler-কে ডাকে। Handler বলে app বেঁচে আছে: ok। তাই route আর কাজের নির্দেশ আলাদা।",
      "GET /healthz\n→ handler\n→ 200 OK",
      "ok"
    ]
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
    "docs": "https://laravel.com/rust/docs/migrations",
    "example": [
      "একটা কাজের চারটা কাজ",
      "‘Rust পড়ব’ যোগ করো, তালিকায় দেখো, পড়ে শেষ হলে টিক দাও, চাইলে মুছে ফেলো। বাস্তব app-এ refresh করলেও data থাকতে হবে।",
      "Create → Read → Update → Delete",
      "অন্য user যেন তোমার task বদলাতে না পারে।"
    ]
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
    "docs": "https://laravel.com/rust/docs/deployment",
    "example": [
      "পরের লক্ষ্য এক লাইনে",
      "‘Backend শিখব’ খুব বড় কথা। ‘TaskFlow-তে খালি title গেলে error দেখাব এবং test লিখব’ হলো শুরু করার মতো ছোট কাজ।",
      "কাজ: খালি title ঠেকাও\nপ্রমাণ: test-এ validation error",
      "কী বানাবে আর কীভাবে যাচাই করবে, দুটোই স্পষ্ট।"
    ]
  },
  {
    "id": "git-linux",
    "title": "Terminal, Git আর service-এর খবর",
    "min": 30,
    "goal": "নিজের Laravel Rust service চলছে কি না বোঝো এবং পরিবর্তন ধরে রাখো।",
    "parts": [
      "Terminal হলো লেখার মাধ্যমে কম্পিউটার চালানোর জায়গা। `pwd` দেখায় তুমি কোন folder-এ; `ls` দেখায় সেখানে কী আছে। Git হলো কোন সময়ে কী বদলেছিল তার হিসাব।",
      "একই app-এর জন্য আলাদা terminal tab রাখো: একটায় server, অন্যটায় `curl` দিয়ে check। connection refused আর HTTP 404 একই সমস্যা নয়। প্রথমটায় service পর্যন্ত পৌঁছাওনি; দ্বিতীয়টায় কোনো HTTP server উত্তর দিয়েছে, কিন্তু path মেলেনি।"
    ],
    "example": [
      "দোকান খোলা, কিন্তু তাকটা নেই",
      "প্রথমে দেখি দোকান আদৌ খোলা কি না। তারপর খুঁজি পণ্যটা সঠিক তাকে আছে কি না। Server আর route-এর সমস্যাও এভাবে আলাদা করো।",
      "curl -i http://127.0.0.1:8000/healthz",
      "Server ও route ঠিক থাকলে 200 OK।"
    ],
    "task": "লোকাল TaskFlow চালাও। README-তে app চালানোর নির্দেশ লিখে আলাদা Git branch-এ commit করো।",
    "steps": [
      "Terminal-এ pwd চালাও; project directory-তে আছ কি না দেখো।",
      "Laravel dev চালিয়ে Terminal-এ দেখানো port নোট করো। অন্য tab-এ /healthz পরীক্ষা করো।",
      "নতুন branch-এ শুধু README commit করো। .env বা API key commit কোরো না।"
    ],
    "commands": "pwd\nls\ngit switch -c learn/platform-runbook\ngit status --short\ngit diff -- README.md\ngit add README.md\ngit commit -m 'Document local run and health check'",
    "proof": "একটি local commit আছে এবং স্বাস্থ্য পরীক্ষার ফল আমি বুঝিয়ে বলতে পারি।",
    "quiz": [
      "404 মানে কী?",
      [
        "Server উত্তর দিয়েছে কিন্তু route/resource পাওয়া যায়নি",
        "সার্ভার নিশ্চিতভাবে বন্ধ",
        "Git branch ভুল"
      ],
      0
    ],
    "docs": "https://git-scm.com/book/en/v2"
  },
  {
    "id": "docker",
    "title": "Docker: একই app, একই পরিবেশ",
    "min": 35,
    "goal": "Image, container আর port mapping বুঝে disposable web container চালাও।",
    "parts": [
      "Image হলো চলার জন্য জিনিসপত্রসহ তৈরি প্যাকেট; container হলো সেই প্যাকেট চালানো অবস্থায়। অন্য developer একই image থেকে কাছাকাছি environment পায়।",
      "প্রথম পরীক্ষা Laravel-এর বাইরে ছোট Docker example দিয়ে। এতে ওপরে database বা build সমস্যা ছাড়াই port mapping বোঝা যায়। এরপর নিজের Laravel Rust app-এর build, config ও runtime আলাদা করে official deployment guide ধরে image বানাবে।"
    ],
    "example": [
      "দোকানের রান্নার রেসিপি আর চলমান চুলা",
      "Image হলো জিনিসপত্রের প্যাকেট; container হলো সেই প্যাকেট ব্যবহার করে চালু করা একটা রান্নাঘর।",
      "127.0.0.1:8080 → container:80",
      "Browser 8080-এ যায়; container 80-এ শোনে।"
    ],
    "task": "Docker ইনস্টল থাকলে temporary container চালাও। curl-এ response দেখো, তারপর container বন্ধ করো।",
    "steps": [
      "Docker চালু আছে কি না docker version দিয়ে যাচাই করো।",
      "নিচের image শুধু local host-এ প্রকাশ করো; 8080 ব্যস্ত হলে 8081 ব্যবহার করো।",
      "নিজের Laravel app-এর জন্য কোন file build-এর সময়ে লাগে আর secret কোথায় সরবরাহ হবে, একটি তালিকা করো।"
    ],
    "commands": "docker version\ndocker run --rm -d --name rustforge-docker-lab -p 127.0.0.1:8080:80 nginx:alpine\ncurl -I http://127.0.0.1:8080\ndocker logs --tail 5 rustforge-docker-lab\ndocker stop rustforge-docker-lab",
    "proof": "Container-এর HTTP response পেয়েছি, log দেখেছি, lab শেষে container বন্ধ করেছি।",
    "quiz": [
      "8080:80-এ ৮০ কোন দিকের port?",
      [
        "Host",
        "Container",
        "GitHub"
      ],
      1
    ],
    "docs": "https://docs.docker.com/get-started/docker-concepts/running-containers/publishing-ports/"
  },
  {
    "id": "ci",
    "title": "GitHub Actions দিয়ে test চালাও",
    "min": 35,
    "goal": "Pull request-এ স্বয়ংক্রিয় test বসিয়ে ভাঙা পরিবর্তন ধরো।",
    "parts": [
      "CI হলো নতুন code এলেই একই test আবার চালানো। তোমার কম্পিউটারে কাজ করেছে মানেই অন্য environment-এ কাজ করবে, তা নয়।",
      "আগে dependency-free Rust crate-এ workflow শেখো। TaskFlow-এ নেওয়ার আগে dependency, Node build এবং আলাদা test database-এর setup যোগ করতে হবে। Workflow-তে deployment বা production secrets প্রয়োজন নেই।"
    ],
    "example": [
      "দোকান খোলার আগে তালিকা মিলাও",
      "প্রতিদিন একই তালিকা কাজে লাগে। কোডের ক্ষেত্রে checklist হলো compiler ও tests, আর CI হলো যে বারবার চালায়।",
      "push → CI runner → cargo test",
      "Test fail হলে কেন fail করেছে log-এ পড়তে পারবে।"
    ],
    "task": "একটি নিজের practice repository-তে Rust crate-এর জন্য নিচের workflow বসাও। ইচ্ছা করে একটি test ভেঙে পরে ঠিক করো।",
    "steps": [
      "cargo test --locked স্থানীয়ভাবে পাস করাও ও Cargo.lock commit করো।",
      "Snippet-টি .github/workflows/rust.yml-এ রাখো। Workflow project root-এ Cargo.toml ধরে নিয়েছে।",
      "Practice repo-তে push করে Actions tab-এ failed ও passing run আলাদা করে দেখো।"
    ],
    "commands": "name: Rust checks\non: [push, pull_request]\npermissions:\n  contents: read\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: rustup toolchain install stable --profile minimal\n      - run: cargo +stable test --locked",
    "proof": "একটি লাল test failure ও পরে সবুজ test run দেখাতে পারি।",
    "quiz": [
      "Unit test fail মানে CI-র কাজ কী?",
      [
        "চুপচাপ মুছে ফেলা",
        "পরিবর্তনের সমস্যা দেখানো",
        "নিজে production deploy করা"
      ],
      1
    ],
    "docs": "https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-rust"
  },
  {
    "id": "observe",
    "title": "Logs, latency আর ছোট incident",
    "min": 35,
    "goal": "Service ধীর বা বন্ধ হলে আন্দাজ না করে প্রমাণ সংগ্রহ করো।",
    "parts": [
      "Log বলে কী ঘটল; metric বলে সময়ের সাথে কতবার বা কত ধীরে ঘটছে; trace বলে একটা request কোন ধাপগুলো পেরিয়েছে।",
      "নিজের laptop-এ ২০টি request দেখে শেখা যায়, কিন্তু এটাকে production benchmark বা SLO প্রমাণ ধরে নিও না। Latency measure client থেকে হয়েছে, শুধু server-এর সময় নয়।"
    ],
    "example": [
      "খাবার পৌঁছাতে দেরি",
      "‘খাবার আসেনি’ হলো লক্ষণ। Order log থেকে রান্না কখন শেষ, delivery কবে বের হয়েছে দেখলে বোঝা যায় দেরি কোন ধাপে।",
      "status=200  seconds=0.012",
      "0.012 সেকেন্ড মানে ১২ মিলিসেকেন্ড।"
    ],
    "task": "Local /healthz-এ কয়েকটি request মাপো। একবার local service বন্ধ করে ব্যর্থতা দেখো, তারপর আগের অবস্থায় ফেরাও।",
    "steps": [
      "TaskFlow local-এ চালু করে নিচের URL ও port নিজেরটির সঙ্গে মিলাও।",
      "২০০ থেকে network error হলে কী বদলেছে নোট করো। সময়ের সাথে log মিলিয়ে দেখো।",
      "Service চালু করে একই command পুনরায় দাও। Incident note লেখো: লক্ষণ, কারণ, কী করে ঠিক হলো।"
    ],
    "commands": "curl -sS -o /dev/null -w 'status=%{http_code} seconds=%{time_total}\\n' http://127.0.0.1:8000/healthz",
    "proof": "সুস্থ, ব্যর্থ আর ফিরে আসা: তিনটি পর্যায়ের প্রমাণ আছে।",
    "quiz": [
      "একজনের request কোন ধাপে আটকাল বুঝতে কোনটি সহায়ক?",
      [
        "Trace",
        "README filename",
        "Container image name"
      ],
      0
    ],
    "docs": "https://opentelemetry.io/docs/concepts/signals/"
  },
  {
    "id": "kubernetes",
    "title": "Kubernetes: service টিকে আছে কি?",
    "min": 45,
    "goal": "Local cluster-এ Deployment, rollout আর health probe-এর কাজ বোঝো।",
    "parts": [
      "Deployment বলে কয়টি replica এবং কী image চলবে। Readiness probe বলে traffic নেওয়ার জন্য প্রস্তুত কি না। Liveness probe কখন restart দরকার তা জানায়; দুইটি এক জিনিস নয়।",
      "এই lab-এর command চালানোর আগে একটি disposable local cluster এবং kind ইনস্টল লাগবে। Kubernetes context নিজের production বা team-এর cluster হলে থামো; নিচে প্রতিটি kubectl command নির্দিষ্ট local context ব্যবহার করে।"
    ],
    "example": [
      "নতুন কাউন্টার প্রস্তুত কি?",
      "কাউন্টারের লোকটা উপস্থিত মানেই ক্রেতা সামলাতে তৈরি নয়। Readiness দেখে তারপর তার কাউন্টারে পাঠাও।",
      "ready 0/1 → traffic নয়\nready 1/1 → traffic নেওয়া যায়",
      "Probe ব্যর্থ হলেও তাৎক্ষণিক restart সবসময় ঠিক নয়।"
    ],
    "task": "Disposable kind cluster-এ sample service deploy করো। পরে নিজের TaskFlow-এর /healthz এবং /readyz আলাদা করার পরিকল্পনা লেখো।",
    "steps": [
      "kind এবং kubectl version যাচাই করো। নিজের নামে আলাদা cluster তৈরি করো; নিচের নামটি আগে ব্যবহৃত হলে নতুন অনন্য নাম নাও।",
      "নিচের sample image deploy করে rollout ও pod status পড়ো। আগের Docker lab-এর ধারণা এখানে কোথায় প্রয়োগ হচ্ছে দেখো।",
      "Production নয়, শুধু এই lab cluster শেষে পরিষ্কার করো।"
    ],
    "commands": "kind create cluster --name rustforge-lab\nkubectl --context kind-rustforge-lab create deployment web --image=nginx:alpine\nkubectl --context kind-rustforge-lab rollout status deployment/web --timeout=90s\nkubectl --context kind-rustforge-lab get pods\nkind delete cluster --name rustforge-lab",
    "proof": "Disposable cluster-এ rollout ও pod status পর্যবেক্ষণ করেছি; readiness আর liveness-এর পার্থক্য জানি।",
    "quiz": [
      "Readiness fail করলে সাধারণত কী কাজ হয়?",
      [
        "Traffic থেকে সরানো হয়",
        "Git commit হয়",
        "সঙ্গে সঙ্গে সব pod মুছে যায়"
      ],
      0
    ],
    "docs": "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"
  },
  {
    "id": "gitops",
    "title": "IaC ও GitOps: বদলের হিসাব রেখে চালাও",
    "min": 35,
    "goal": "হাতে screen click আর Git-এ ঘোষিত পরিবর্তনের পার্থক্য বুঝে local manifest যাচাই করো।",
    "parts": [
      "Infrastructure as Code-এর ধারণা: কী চাই লিখে রাখো যাতে পরের বার একই জিনিস তৈরি করা যায়। GitOps-এর ধারণা: Git-এ রাখা কাঙ্ক্ষিত config আর চলমান system মিলিয়ে রাখে একটি controller।",
      "শুরুতেই Terraform, Helm আর Argo CD একসঙ্গে লাগবে না। প্রথমে একটি manifest পড়ো। Git diff-এ কী চাইছে দেখতে পারলেই তারপর approval, automation এবং rollback বুঝতে সহজ হবে।"
    ],
    "example": [
      "দোকানে কয়টা কাউন্টার খোলা থাকবে লিখে রাখো",
      "আজ ১ থেকে ২ কাউন্টার চাই। শুধু কাউকে বললে হিসাব থাকে না; একই চাহিদা ফাইলে বদলালে পরিবর্তনটা review করা যায়।",
      "replicas: 1 → replicas: 2",
      "এটা ইচ্ছা লেখা; controller চালু না থাকলে নিজে কিছু বদলাবে না।"
    ],
    "task": "আগের local lab ফের চালিয়ে client-side dry run থেকে একটি manifest তৈরি করো। তারপর replicas বদলে Git diff-এ দেখো।",
    "steps": [
      "Disposable local cluster চালু করো। kubectl context আবার যাচাই করো।",
      "নামটি নতুন রাখা একটি practice directory-তে YAML generate করো। আগে git add করলে পরের diff-এ replicas পরিবর্তন দেখা যাবে।",
      "এখন কোনো cloud infrastructure তৈরি করার দরকার নেই। Config file-এ keys বা credentials রাখবে না।"
    ],
    "commands": "kubectl --context kind-rustforge-lab create deployment web --image=nginx:alpine --replicas=1 --dry-run=client -o yaml > web.yaml\ngit add web.yaml\n# web.yaml-এ spec.replicas: 2 করো\ngit diff -- web.yaml",
    "proof": "Manifest diff-এ desired replicas পরিবর্তন দেখতে পাচ্ছি; কোনো cloud resource তৈরি করিনি।",
    "quiz": [
      "GitOps-এ Git-এ কী রাখা হয়?",
      [
        "কাঙ্ক্ষিত config",
        "অবশ্যই সব secret",
        "শুধু browser screenshot"
      ],
      0
    ],
    "docs": "https://argo-cd.readthedocs.io/en/stable/"
  },
  {
    "id": "platform-capstone",
    "title": "Capstone: এক কমান্ডে TaskFlow চালানো",
    "min": 55,
    "goal": "একজন নতুন developer-কে service চালাতে ও যাচাই করতে দেওয়ার মতো ছোট platform বানাও।",
    "parts": [
      "Platform engineering-এর ভালো পরীক্ষা: তোমার সাহায্য ছাড়া অন্য কেউ README পড়ে service চালাতে, log দেখতে আর readiness বুঝতে পারে কি না।",
      "TaskFlow-এ একটা ছোট script বা Makefile target বানাও, documented environment template যোগ করো এবং CI-তে tests চালাও। Local-এ একটি ভাঙা release থেকে আগের known-good release-এ ফেরা অনুশীলন করো। Production-এ প্রয়োগ করা এই পাঠের অংশ নয়।",
      "AI infrastructure চাইলে capstone-এর দ্বিতীয় ধাপে fake model provider দিয়ে timeout, retries, cost accounting ও latency পরিমাপ যোগ করো। আসল API key বা দামী hardware আগে দরকার নেই।"
    ],
    "example": [
      "নতুন developer-কে নিজের হাতের কাজ কমাতে দাও",
      "যে কাজটা তোমার ১০টা chat message লাগত, সেটা README-এর এক পৃষ্ঠায় ও একটি command-এ দাও। এতে অন্যজন তোমার জন্য বসে থাকবে না।",
      "clone → run → curl /healthz → logs → recover",
      "Portfolio-র প্রমাণ: নতুন setup থেকে repeat করা যায়।"
    ],
    "task": "README, CI ও runbook তৈরি করে সেগুলো clean checkout-এ আবার চালাও।",
    "steps": [
      "README-তে প্রয়োজনীয় version, local start, test database এবং health check লিখো।",
      "CI-তে pass হওয়া test-এর link ও version pin রাখো। Local restart/rollback drill-এর একটি incident note দাও।",
      "বন্ধু না থাকলে নিজের নতুন scratch directory-তেই README ধরে পুনরায় চালাও। কোন instruction বাদ পড়েছিল লিখে ঠিক করো।"
    ],
    "commands": "cargo test --locked\n# Run using your documented local entry point.\ncurl -fsS http://127.0.0.1:8000/healthz",
    "proof": "Clean checkout থেকে service চালিয়েছি, health check/test চালিয়েছি, recovery notes লিখেছি।",
    "quiz": [
      "এই project-এ platform কাজের সবচেয়ে ভালো প্রমাণ কোনটি?",
      [
        "অনেক tool-এর logo",
        "অন্য কেউ instructions ধরে service চালাতে ও যাচাই করতে পারে",
        "শুধু একটি design screenshot"
      ],
      1
    ],
    "docs": "https://laravel.com/rust/docs/deployment"
  }
];
