## 1. Invitation model
Random invitation token, digest, workspace role, expiry ও accepted state। Plaintext secret database-এ রেখো না।

Store invitation digest, role, expiry and acceptance state.

## 2. Validation
now < expires এবং used=false হলে valid। Exact expiry-তে reject; clock UTC consistent রাখো।

Treat expiry as an exclusive boundary and reject used tokens.

## 3. Atomic acceptance
One-time token transaction-এ consume করো। Last owner remove না হওয়ার invariant এবং audit event enforce করো।

Consume tokens atomically; enforce owner and audit invariants.

## 4. Test
Before expiry, at expiry, used token test করো। Integration-এ simultaneous accept ও unauthorized role change test যোগ করো।

Test expiry and reuse, then concurrent acceptance and role permissions.