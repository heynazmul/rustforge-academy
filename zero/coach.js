"use strict";
// Original Bengali prediction prompts and scaffolded practice instructions.
globalThis.RF_COACH = {
  "first-program": {
    "scenario": "কোডে লেখা আছে: println!(\"আম\");",
    "question": "Run করলে স্ক্রিনে কী দেখাবে?",
    "choices": [
      "আম",
      "println!",
      "কোনো লেখা নয়"
    ],
    "answer": 0,
    "why": "`println!` কোটের ভেতরের কথা দেখায়; `println!` নিজে নির্দেশের নাম।",
    "steps": [
      "কিছু না বদলে Run চাপো।",
      "শুধু কোটের ভেতরের লেখা বদলাও; কোট বা বন্ধনী মুছো না।",
      "Check চাপো। ফল দেখে নিচের ছোট প্রশ্নটার উত্তর দাও।"
    ]
  },
  "compiler": {
    "scenario": "একটা বাক্যে শুরুতে ডাবল কোট আছে, শেষে নেই: println!(\"খোলা);",
    "question": "কোড ঠিক না করে Run চাপলে কী হবে?",
    "choices": [
      "খোলা দেখাবে",
      "Compiler ভুল দেখাবে",
      "শুধু ; দেখাবে"
    ],
    "answer": 1,
    "why": "লেখা কোথায় শেষ তা compiler বুঝতে পারে না। বন্ধ কোট ফেরত দাও।",
    "steps": [
      "Run করে প্রথম error বার্তাটা দেখো।",
      "ডান দিকের বন্ধনীর আগে হারানো কোট বসাও।",
      "আবার Run, তারপর Check। আগের আর পরের ফল তুলনা করো।"
    ]
  },
  "variables": {
    "scenario": "ঝুড়িতে ২টা আম, পাশে আরও ৫টা। `let total = apples + more;`",
    "question": "total কত হবে?",
    "choices": [
      "৫",
      "২৫",
      "৭"
    ],
    "answer": 2,
    "why": "এখানে দুটোই সংখ্যা। `+` মানে যোগ, পাশে পাশাপাশি লেখা নয়।",
    "steps": [
      "প্রথমে Run করে পুরোনো total কত দেখাও তা পড়ো।",
      "total-এর লাইনে apples-এর সঙ্গে oranges যোগ করো।",
      "Check চাপো। তারপর oranges ৪ হলে ফল কত হবে, না চালিয়ে বলো।"
    ]
  },
  "types": {
    "scenario": "রসিদে price লেখা আছে `\"12\"`। তুমি সেটার থেকে ৩ বাদ দিতে চাও।",
    "question": "Rust-এ `\"12\"` কী ধরনের মান?",
    "choices": [
      "লেখা",
      "পূর্ণসংখ্যা",
      "সত্য বা মিথ্যা"
    ],
    "answer": 0,
    "why": "কোটের ভেতরে থাকলে এটা লেখা; বিয়োগের জন্য 12-কে সংখ্যা হিসেবে লিখতে হবে।",
    "steps": [
      "Run করে type mismatch পড়ো।",
      "১২ সংখ্যাটির চারপাশের কোট সরাও।",
      "Check-এ ৯ আসে কি না দেখো।"
    ]
  },
  "functions": {
    "scenario": "এক গ্লাসের দাম ১০ টাকা। `bill(4)`-এ ৪ হলো গ্লাসের সংখ্যা।",
    "question": "Function ৪ × ১০ করলে কত টাকা ফেরাবে?",
    "choices": [
      "১৪",
      "৪০",
      "১০"
    ],
    "answer": 1,
    "why": "একই নিয়ম input ৪-এর ওপর প্রয়োগ করলে ৪০।",
    "steps": [
      "double-এর প্রথম Run-এ দুই ফল আলাদা করে পড়ো।",
      "Function-এর শেষ লাইনে input-এর দ্বিগুণ ফেরাও।",
      "৪ ও ৭ দুই input-ই Check-এ মেলে কি না দেখো।"
    ]
  },
  "decisions": {
    "scenario": "নিয়ম: ৫০ বা তার বেশি পেলে Pass। রাহিম পেয়েছে ঠিক ৫০।",
    "question": "রাহিমের ফল কী?",
    "choices": [
      "Try again",
      "Run করা যাবে না",
      "Pass"
    ],
    "answer": 2,
    "why": "‘বা তার বেশি’ বলায় ৫০-ও অন্তর্ভুক্ত। `>=` এই কথাই বলে।",
    "steps": [
      "৪৯, ৫০, ৭০-এর starter output দেখো।",
      "শর্তে ৫০-কে অন্তর্ভুক্ত করো।",
      "Check-এর পরে বলো: ৪৯ আর ৫০ পাশাপাশি পরীক্ষা করলে কী ধরা পড়ে?"
    ]
  },
  "loops": {
    "scenario": "১ থেকে ৪ নম্বর টোকেন লেখা `1..4`।",
    "question": "কোন তিনজনকে ডাকা হবে?",
    "choices": [
      "১, ২, ৩",
      "২, ৩, ৪",
      "১, ৩, ৪"
    ],
    "answer": 0,
    "why": "`..` দিয়ে শেষের সংখ্যাটি বাদ যায়। `..=` দিলে শেষ সংখ্যাটিও আসে।",
    "steps": [
      "Run-এ কয়টা সংখ্যা দেখায় গুনে নাও।",
      "শেষ সংখ্যাটাও দেখানোর মতো range বদলাও।",
      "Check চাপো; তিনটি আলাদা লাইন হয়েছে কি না দেখো।"
    ]
  },
  "cargo": {
    "scenario": "একটা test বলে ২ + ৩-এর উত্তর ৫ হওয়া চাই। তোমার function ফেরত দিল ৬।",
    "question": "Test কী করবে?",
    "choices": [
      "৬-কে ৫ বানিয়ে দেবে",
      "Fail দেখাবে",
      "দুটোকেই মেনে নেবে"
    ],
    "answer": 1,
    "why": "Test শুধু মেলে কি না দেখে। ফল ভুল হলে function ঠিক করতে হবে, প্রত্যাশিত উত্তর নয়।",
    "steps": [
      "Run করে কোন test fail দেখো।",
      "শুধু `add` function ঠিক করো; assertions অক্ষত রাখো।",
      "Check-এ দুই test পাস কি না পড়ো।"
    ]
  },
  "ownership": {
    "scenario": "সুমনের কাছে একটাই চাবি। সে চাবিটা মিতুকে দিয়ে দিল।",
    "question": "দেওয়ার পর চাবি কার কাছে?",
    "choices": [
      "দুজনের কাছেই",
      "সুমনের কাছে",
      "মিতুর কাছে"
    ],
    "answer": 2,
    "why": "এটা move-এর মতো: নতুন binding মালিক, পুরোনো binding দিয়ে একই String ব্যবহার করা যায় না।",
    "steps": [
      "Run করে moved-value error কোথায় তা দেখো।",
      "শেষ লাইনে বর্তমান owner-কে ব্যবহার করো।",
      "Check হলে বলো: clone কেন দরকার পড়েনি?"
    ]
  },
  "borrowing": {
    "scenario": "একটা দোকানের নাম লেখা খাতা তুমি শুধু দেখে ফেরত দিলে।",
    "question": "খাতার মালিক বদলেছে?",
    "choices": [
      "না, শুধু ধার করে দেখেছি",
      "হ্যাঁ, দেখে ফেলেছি বলে",
      "এখন কারও নয়"
    ],
    "answer": 0,
    "why": "Reference দিয়ে মান পড়া মানেই ownership নেওয়া নয়।",
    "steps": [
      "Run করে function কী type চায় পড়ো।",
      "Call-এ নামের সামনে `&` দাও।",
      "Check-এ আগে দৈর্ঘ্য, পরে একই নাম আসে কি না দেখো।"
    ]
  },
  "structs": {
    "scenario": "একটা delivery card-এ `name` আর `delivered` দুই তথ্য রাখা হয়েছে।",
    "question": "শুধু পৌঁছেছে কি না দেখতে কোন field পড়বে?",
    "choices": [
      "name",
      "delivered",
      "পুরো code file"
    ],
    "answer": 1,
    "why": "Struct-এর field আলাদা করে পড়া যায়। এখানে `delivered`-এ হ্যাঁ বা না আছে।",
    "steps": [
      "Starter code চালিয়ে এখন কয়টা field দেখায় দেখো।",
      "দুটি placeholder-এর সঙ্গে title আর done দাও।",
      "Check-এ নামের পাশে false এসেছে কি না দেখো।"
    ]
  },
  "enums": {
    "scenario": "সিটের তালিকায় কারও সিট এখনও বরাদ্দ হয়নি।",
    "question": "কোনটা সেই অবস্থা পরিষ্কার করে?",
    "choices": [
      "Some(0)",
      "Some(7)",
      "None"
    ],
    "answer": 2,
    "why": "`None` বলে কোনো মান নেই। `Some(0)` বললে ০ নামের একটা মান আছে।",
    "steps": [
      "Run করে Some ও None-এর ফল দেখো।",
      "শুধু None branch-এর লেখা বদলাও।",
      "Check-এ দুটো case-ই দেখে পার্থক্যটি বলো।"
    ]
  },
  "vectors": {
    "scenario": "তিন বয়স: [১৬, ১৮, ১৯]। নিয়ম: ১৮ বা তার বেশি।",
    "question": "কয়জন শর্তটা মেলে?",
    "choices": [
      "২",
      "১",
      "৩"
    ],
    "answer": 0,
    "why": "১৮ এবং ১৯ মেলে। শুধু `>` দিলে ঠিক ১৮ বাদ পড়ত।",
    "steps": [
      "Starter list গুনে Run-এর ফল দেখো।",
      "Filter-এ ঠিক ১৮-কেও রাখো।",
      "Check-এ কয়জন মেলেছে তা তালিকা দেখে মিলিয়ে নাও।"
    ]
  },
  "errors": {
    "scenario": "বয়স লিখতে বলা হলো, কেউ লিখল `চা`। Number parse করা হলো।",
    "question": "কোন ফল আশা করবে?",
    "choices": [
      "Ok(0)",
      "Err",
      "Ok(42)"
    ],
    "answer": 1,
    "why": "`চা` পূর্ণসংখ্যা নয়। `Err` দেখে ব্যবহারকারীকে বুঝিয়ে বলা যায়।",
    "steps": [
      "সঠিক ও ভুল input-এর output আলাদা করে দেখো।",
      "শুধু Err-এর বার্তা বদলাও।",
      "Check-এ সংখ্যা এবং ভুলের বার্তা দুটোই মেলে কি না দেখো।"
    ]
  },
  "mini-project": {
    "scenario": "তিন কাজ: বাজার শেষ, পড়া বাকি, বিল দেওয়া বাকি।",
    "question": "বাকি কাজ কয়টা?",
    "choices": [
      "৩",
      "১",
      "২"
    ],
    "answer": 2,
    "why": "অসমাপ্ত কাজ দুইটা। তাই `done` সত্য যেগুলো, সেগুলো গুনবে না।",
    "steps": [
      "আগে Run করে কোন test fail তা পড়ো।",
      "Filter-এ অসমাপ্ত কাজ রাখো।",
      "Check-এ mixed এবং empty দুই test দেখো।"
    ]
  },
  "http": {
    "scenario": "Browser `GET /products/tea` দিয়েছে। Server 404 জানিয়েছে।",
    "question": "এর মানে কী?",
    "choices": [
      "ওই resource পাওয়া যায়নি",
      "নিশ্চিতভাবে server বন্ধ",
      "দাম ৪০৪ টাকা"
    ],
    "answer": 0,
    "why": "একটা HTTP server উত্তর দিয়েছে, কিন্তু ওই ঠিকানায় যা চাওয়া হয়েছিল তা পায়নি।",
    "steps": [
      "যে URL খোল, তার Network tab দেখো।",
      "Method আর Status লিখে রাখো।",
      "আগের প্রশ্নের মতো response-টা নিজের ভাষায় বলো।"
    ]
  },
  "laravel-setup": {
    "scenario": "এক কম্পিউটারে PHP Laravel installer আছে, পাশে Laravel Rust-এর নতুন CLI।",
    "question": "একই নামের `laravel` command কোনটা চলছে আগে কীভাবে দেখবে?",
    "choices": [
      "Browser zoom বদলে",
      "CLI version ও path দেখে",
      "Database delete করে"
    ],
    "answer": 1,
    "why": "`laravel --version` এবং `which -a laravel` ভিন্ন installation শনাক্ত করতে সাহায্য করে।",
    "steps": [
      "Version দেখে নাও; install করার আগে official docs মেলাও।",
      "ছোট নতুন local app বানাও।",
      "Local welcome page দেখলেই প্রথম checkpoint দাও।"
    ]
  },
  "routes": {
    "scenario": "`/healthz` লিখলে কোন handler ডাকবে তা route-এ বলা আছে।",
    "question": "মানুষকে কোন পথ দিয়ে কোন কাউন্টারে পাঠাবে, এই কাজটা কার মতো?",
    "choices": [
      "Database",
      "CSS",
      "Router"
    ],
    "answer": 2,
    "why": "Router path আর method দেখে handler বাছাই করে; handler response বানায়।",
    "steps": [
      "চলমান app-এর existing GET route খুঁজে দেখো।",
      "ওই pattern-এ /healthz জুড়ো।",
      "curl-এ শুধু health response মেলাও; database ready ধরে নিও না।"
    ]
  },
  "taskflow": {
    "scenario": "লিনা নিজের task দেখছে। সে লিংকে অন্য user-এর task ID বসাল।",
    "question": "অন্যের কাজ বদলানো কে আটকাবে?",
    "choices": [
      "Server-এর owner check",
      "শুধু button লুকানো",
      "Browser zoom"
    ],
    "answer": 0,
    "why": "URL বদলানো যায়। Server-এ logged-in user-এর মালিকানা মেলাতে হবে।",
    "steps": [
      "নিজের task আগে create ও read করো।",
      "Update/delete-তে ownership check বসাও।",
      "নিজের ও অন্য user-এর case আলাদা করে test করো।"
    ]
  },
  "next": {
    "scenario": "একদিন সময় আছে। ‘পুরো DevOps শিখব’ আর ‘নিজের route-এর একটা test লিখব’ এর মধ্যে বেছে নাও।",
    "question": "আজকের জন্য কোনটা যাচাই করা যাবে?",
    "choices": [
      "পুরো DevOps শিখব",
      "নিজের route-এর একটা test লিখব",
      "দশটা course খুলে রাখব"
    ],
    "answer": 1,
    "why": "ছোট কাজের ফল দেখা যায়। সেটাই পরের শেখার ধাপ বাছতে সাহায্য করে।",
    "steps": [
      "পরের একটা ছোট feature লিখো।",
      "কী হলে বুঝবে কাজ করেছে, আগে লিখো।",
      "শেষে test বা নোট রেখে দাও।"
    ]
  },
  "git-linux": {
    "scenario": "Local server বন্ধ। curl বলছে `Connection refused`।",
    "question": "কোনটা আগে দেখবে?",
    "choices": [
      "Route-এর CSS",
      "GitHub avatar",
      "Server চলছে আর port ঠিক কি না"
    ],
    "answer": 2,
    "why": "Connection refused মানে সাধারণত ওই ঠিকানা/port-এ সংযোগ হয়নি; আগে service ও port পরীক্ষা করো।",
    "steps": [
      "Server চালু আছে কি না এক terminal-এ দেখো।",
      "অন্য terminal-এ সঠিক port-এ curl চালাও।",
      "README-তে command লিখে local branch-এ commit করো।"
    ]
  },
  "docker": {
    "scenario": "Mapping হলো `127.0.0.1:8081:80`।",
    "question": "Browser-এ কোন port ব্যবহার করবে?",
    "choices": [
      "8081",
      "80",
      "কোনোটাই নয়"
    ],
    "answer": 0,
    "why": "বাইরের 8081 host-এর; ভেতরের 80 container-এর।",
    "steps": [
      "Command-এ host ও container port চিহ্নিত করো।",
      "Browser বা curl দিয়ে host-এর port খোলো।",
      "শেষে শুধু নিজের temporary container বন্ধ করো।"
    ]
  },
  "ci": {
    "scenario": "তোমার কম্পিউটারে tests পাস। কিন্তু নতুন runner-এ lockfile নেই।",
    "question": "CI-এর লাল ফল এখন কী কাজে লাগবে?",
    "choices": [
      "সমস্যা লুকাতে",
      "কোন ধাপ ভেঙেছে জানতে",
      "সরাসরি live deploy করতে"
    ],
    "answer": 1,
    "why": "CI log দেখাবে clean environment-এ কোথায় কাজ থেমেছে। আগে সেই ধাপ ঠিক করো।",
    "steps": [
      "লোকালে locked test চালাও।",
      "Practice repo-তে workflow যোগ করো।",
      "একবার fail, তারপর fix করার পর pass দেখে রাখো।"
    ]
  },
  "observe": {
    "scenario": "কোনো request রান্নাঘর, প্যাকিং, ডেলিভারি তিন ধাপের মতো service-এ যাচ্ছে।",
    "question": "দেখতে চাও ওই একটি request কোন ধাপে দেরি করেছে। কী দেখবে?",
    "choices": [
      "Image tag",
      "Git branch নাম",
      "Trace"
    ],
    "answer": 2,
    "why": "Trace একটি request কী কী ধাপ পেরিয়েছে, সেটা যুক্ত করে দেখায়।",
    "steps": [
      "চালু service-এ status আর সময় নোট করো।",
      "Local service থামিয়ে পরিবর্তন দেখো, তারপর আবার চালাও।",
      "এক বাক্যে লক্ষণ আর ঠিক করার পদ্ধতি লিখে রাখো।"
    ]
  },
  "kubernetes": {
    "scenario": "কাউন্টার খোলা, কিন্তু ক্যাশ মেশিন এখনও চালু হয়নি।",
    "question": "এখনই ওখানে customer পাঠানোর আগে কোন check দরকার?",
    "choices": [
      "Readiness",
      "Git commit",
      "File rename"
    ],
    "answer": 0,
    "why": "চালু থাকা আর traffic নিতে প্রস্তুত থাকা আলাদা। Readiness দ্বিতীয়টি বলে।",
    "steps": [
      "শুধু disposable local cluster-এ command চালাও।",
      "Rollout status দেখো।",
      "কখন restart আর কখন শুধু traffic সরানো উচিত, আলাদা করে বলো।"
    ]
  },
  "gitops": {
    "scenario": "তুমি config-এ replicas ১ থেকে ২ করেছ, কিন্তু controller নেই।",
    "question": "শুধু file বদলালেই live pod দুইটা হবে?",
    "choices": [
      "হ্যাঁ, সবসময়",
      "না, সেটি apply বা reconcile করতে হবে",
      "Git delete করলেই হবে"
    ],
    "answer": 1,
    "why": "File-এ চাওয়া অবস্থা লেখা হলো। সেটা বাস্তবে আনতে apply বা controller দরকার।",
    "steps": [
      "Local context মেলাও ও manifest বানাও।",
      "এক থেকে দুই replica করে diff দেখো।",
      "Dry-run আর বাস্তবে apply করা আলাদা কেন বলো।"
    ]
  },
  "platform-capstone": {
    "scenario": "নতুন teammate তোমার app চালাতে এসে আটকাল। README-তে database test-এর নির্দেশ নেই।",
    "question": "Platform কাজ হিসেবে সবচেয়ে কাজে লাগবে কোনটি?",
    "choices": [
      "আরও tool logo যোগ করা",
      "শুধু screenshot দেওয়া",
      "README ঠিক করে clean setup-এ আবার চেষ্টা"
    ],
    "answer": 2,
    "why": "যে নির্দেশ অন্য কেউ অনুসরণ করে একই ফল পায়, সেটাই ভালো platform evidence।",
    "steps": [
      "Clean checkout নাও, আগের লুকানো config ধরে নিও না।",
      "README ধরে চালাও, test আর /healthz দেখো।",
      "যে নির্দেশে আটকে গিয়েছিলে সেটা ঠিক করে আবার চালাও।"
    ]
  }
};
