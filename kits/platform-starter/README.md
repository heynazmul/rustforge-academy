# RustForge Platform Starter

এটা dependency-free, **লোকাল practice kit**। Laravel Rust app, production HTTP server বা নিরাপত্তা-পরীক্ষিত template নয়। এখানে health check-এর পার্থক্য হাতে-কলমে দেখবে; পরে একই ধারণা নিজের TaskFlow-তে বসাবে। Public internet-এ এই server প্রকাশ কোরো না।

## চালাও

Rust ও Cargo install করার পরে এই folder-এ:

```sh
cargo test --locked
cargo run --locked
```

দ্বিতীয় terminal-এ:

```sh
curl -i http://127.0.0.1:8080/healthz
curl -i http://127.0.0.1:8080/readyz
curl -i http://127.0.0.1:8080/unknown
```

প্রথম দুটোতে 200, শেষটায় 404। নিজের মেশিনে port 8080 ব্যস্ত হলে:

```sh
BIND=127.0.0.1:8081 cargo run --locked
```

## Service বেঁচে, কিন্তু traffic নেওয়ার জন্য ready নয়

প্রথম terminal-এ Ctrl+C দিয়ে আগের lab বন্ধ করো। macOS/Linux-এ:

```sh
READY=0 cargo run --locked
```

Windows PowerShell-এ:

```powershell
$env:READY="0"
cargo run --locked
```

একই দুই endpoint আবার ডাকো। /healthz এখনও 200, /readyz এখন 503। Terminal-এর status logs নোট করো। Lab শেষ হলে Ctrl+C; PowerShell-এ `Remove-Item Env:READY` দিয়ে variable সরাতে পারো। Data, database বা real secrets লাগবে না।

## নিজের জন্য তিনটা কাজ

1. না দেখে বোঝাও: ready আর alive কেন এক নয়?
2. Test-এ একটা নতুন ভুল path যোগ করো। `cargo test --locked` কী দেখায় লিখে রাখো।
3. নিজের **Laravel Rust TaskFlow**-এ framework-এর [routing](https://laravel.com/rust/docs/routing) ও [deployment](https://laravel.com/rust/docs/deployment) docs ধরে health/readiness endpoint দাও। Practice kit-এর TCP parser কপি কোরো না। Readiness-এ দরকার হলে একেবারে ছোট সময়সীমার dependency check দিয়ে শুরু করো।

পরের ধাপ: [RustForge study plan](https://rustforge-academy.vercel.app/plan/index.html)।
