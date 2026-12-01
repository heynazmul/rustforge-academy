## 1. Input ও ownership
std::env::args() থেকে নাম নাও। PHP-এর $argv-এর মতো, কিন্তু nth(1) একটি Option<String> দেয়। &str গ্রহণ করলে function নামটির মালিকানা নেয় না।

Read std::env::args().nth(1); Option represents absence. Borrow text with &str.

## 2. Return value
format! নতুন String বানায়, println! শুধু output করে। greeting function-এ নাম খালি হলে world ব্যবহার করো।

Use format! for the returned String; use println! at the CLI boundary.

## 3. Default ও Unicode
খালি নাম, বাংলা নাম এবং সাধারণ নাম আলাদা case। Rust string UTF-8; byte index দিয়ে character কাটবে না।

Handle empty names and Unicode without invalid byte indexing.

## 4. Test
Pure greeting function থেকে I/O আলাদা করো। Exact returned string assert করো; পরে cargo run -- Alice দিয়ে CLI পরীক্ষা করো।

Test the pure greeting separately from CLI argument handling.