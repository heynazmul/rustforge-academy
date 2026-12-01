## 1. Durable model
Notification DB row-তে recipient, body, read_at রাখো। Socket event data update-এর signal, durable state-এর replacement নয়।

Persist recipient-scoped unread state; broadcasts signal changes.

## 2. Unread count
Read flags true হলে already read; false count করো। Query model-এ recipient predicate অপরিহার্য।

Count unread flags; scope real database queries by recipient.

## 3. Reconnect
Disconnected client reconnect করে unread state fetch করবে। Private channel authorize করো।

Recover durable state on reconnect and authorize private subscriptions.

## 4. Test
Mixed, all read, empty list assert করো। Integration test-এ unauthorized channel ও unread update পরীক্ষা করো।

Test counts and later real authorization/reconnect behavior.