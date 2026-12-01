## 1. SaaS architecture
Workspace → Conversation → Message → Assignment। Adapter external webhook normalize করে; raw secrets এবং sensitive content logs-এ রাখবে না।

Model workspace-scoped conversations, messages and assignments.

## 2. Admission rule
Verified source, matching tenant ও unseen event হলে accept। এই kata শুধু decision model; actual signature validation এবং durable unique index দরকার।

Accept only verified, correctly scoped, unseen events; use durable deduplication.

## 3. Async pipeline
Transactional message/outbox commit; queue worker idempotent processing; private Reverb update। Retry-তে duplicate message প্রতিরোধ করো।

Persist atomically, process idempotently and broadcast privately.

## 4. Test
Valid, duplicate, invalid signature, cross-tenant case। End-to-end test ও local mock channel দিয়ে SaaS demo বানাও।

Test admission policy, then exercise the full mocked inbox pipeline.