## 1. Job boundary
HTTP request job dispatch করে দ্রুত response দেয়; worker actual processing করে। Laravel PHP ShouldQueue-এর ধারণা Rust Queueable job docs দিয়ে মিলাও।

Separate HTTP dispatch from worker-side processing.

## 2. Retry policy
Transient failure এবং attempt < max_attempts হলে retry। Permanent invalid media retry করে queue নষ্ট করো না।

Retry transient failures only while attempts remain.

## 3. Idempotency
Stable processing key ও atomic output publication ব্যবহার করো। Worker crash হলে একই job পুনরায় deliver হতে পারে।

Use idempotent keys and atomic output publication.

## 4. Test
Transient retry, exhausted attempts, permanent failure assert করো। Real worker failure/restart এবং duplicate output verify করো।

Test retry policy, then real worker recovery and duplicate delivery.