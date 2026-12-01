## 1. Data contract
links table-এ slug unique, destination URL ও timestamps রাখো। PHP validation-এর url rule-এর মতো Rust-এ URL parser প্রয়োজন।

Model links with a unique slug and destination; use a real URL parser for complete validation.

## 2. Scheme policy
Domain exercise শুধু parsed scheme-এর allowlist: http এবং https। Full URL parse, host ও policy আলাদাভাবে যাচাই করো।

Allow only parsed HTTP(S) schemes; validate the complete URL separately.

## 3. Security
javascript, file ও malformed destination reject করো। Redirect service phishing abuse কমাতে rate limits ও monitoring ব্যবহার করো।

Reject unsafe schemes and malformed destinations; consider abuse controls.

## 4. Test
http, https এবং javascript scheme যাচাই করো। Framework-এ duplicate slug ও unknown redirect-এর HTTP test যোগ করো।

Test allowed/disallowed schemes and add framework uniqueness and 404 tests.