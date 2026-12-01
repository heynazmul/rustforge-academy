## 1. Entitlement
Plan limit server-side resolve করো। UI badge বা payment success page একা entitlement নয়; verified billing event প্রয়োজন।

Resolve entitlement on the server from verified billing state.

## 2. Metering
used + requested <= limit। checked_add overflow হলে false। Atomic DB write ছাড়া simultaneous requests quota ছাড়াতে পারে।

Enforce quota with checked arithmetic and atomic persistence.

## 3. Webhooks
Provider signature verify করো; unique event ID দিয়ে duplicate ignore। Out-of-order event-এর version/timestamp policy নির্ধারণ করো।

Verify webhook signatures and handle duplicate and out-of-order events.

## 4. Test
Limit-এর ভেতর, limit exceed ও overflow assert করো; mock provider দিয়ে repeated event test করো।

Test quota boundaries; later verify mock billing adapter and deduplication.