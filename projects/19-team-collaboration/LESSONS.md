## 1. Event flow
Server mutation → persisted change → event broadcast → client update। Reverb real-time message delivery দেয়; database still authoritative।

Persist changes first and broadcast events to authorized clients.

## 2. Channel scope
Membership workspace ID এবং requested channel workspace ID match করতে হবে। User ID জানা থাকলেই authorization হয় না।

Authorize subscription using workspace membership.

## 3. Reconnect
Socket offline থাকলে event miss হতে পারে। Reconnect-এ state refresh; cross-workspace channel access deny।

Refresh durable state after reconnect and deny cross-workspace subscriptions.

## 4. Test
Valid member, different workspace, unauthenticated cases। Actual two-browser/private channel test চালাও।

Test policy decisions and then actual multi-client Reverb behavior.