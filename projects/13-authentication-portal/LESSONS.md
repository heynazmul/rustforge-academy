## 1. Identity
Laravel PHP auth middleware session থেকে user resolve করে। Rust starter kit-এর official auth ব্যবহার করো; নিজে password hashing invent করো না।

Use framework-provided authentication; avoid custom password storage.

## 2. Gate
Protected verified page-এর rule authenticated && verified। Login success কিন্তু unverified হলে verification flow প্রয়োজন।

Require both authentication and verification for a verified-only page.

## 3. Session safety
Logout session invalidate করবে। CSRF, session rotation, secure cookie এবং TLS framework deployment-এ যাচাই করো।

Verify session invalidation, rotation, CSRF and cookie settings.

## 4. Test
Guest, unverified এবং verified user test করো। Actual HTTP suite-এ login/logout এবং redirect/status check যোগ করো।

Test each auth state, then verify actual session behavior.