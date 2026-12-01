## 1. Log stream
lines() দিয়ে log-কে line-by-line পড়ো। ERROR prefix exact রাখো যাতে unrelated text ভুল count না হয়।

Split logs by lines and use an explicit severity prefix.

## 2. Filter
filter closure bool ফেরত দেয়; count() matching line সংখ্যা দেয়। বড় file-এ BufRead দিয়ে streaming শেখো।

Use filter and count; consider BufRead for large files.

## 3. Edge cases
Empty log, WARN ও lowercase error আলাদা। Structured JSON logs হলে serde দিয়ে parse করা ভালো।

Handle empty logs and nonmatching severities; use structured parsing when appropriate.

## 4. Test
Mixed log fixture, empty এবং prefix false-positive যাচাই করো; পরে WARN/INFO এবং malformed counter যোগ করো।

Test mixed, empty and false-positive fixtures; extend severity counts.