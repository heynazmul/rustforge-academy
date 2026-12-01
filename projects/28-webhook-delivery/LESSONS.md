## 1. Delivery contract
Outbox row event ID, payload, attempt ও next_attempt_at রাখে। Business write এবং outbox একই transaction-এ commit হওয়া উচিত।

Persist an outbox event atomically with the business change.

## 2. Backoff
2^attempt seconds, সর্বোচ্চ 60s। Shift exponent cap করো যাতে overflow না হয়। Production-এ jitter ও retry-after policy বিবেচনা করো।

Use bounded exponential backoff with safe shifting; consider jitter.

## 3. Failure semantics
4xx permanent হতে পারে, timeout/5xx transient হতে পারে। Signed requests, receiver dedup এবং dead-letter recovery design করো।

Classify failures and use signing, deduplication and dead-letter handling.

## 4. Test
Attempt 0, 3, 40 test করো; actual delivery adapter-এ repeated timeout ও permanent failure test করো।

Test capped delay, then integration-test delivery failure handling.