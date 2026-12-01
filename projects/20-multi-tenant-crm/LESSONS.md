## 1. Tenancy
Workspace membership থেকে tenant resolve করো; user input-এর workspace_id-কে trusted authorization source ধরো না।

Derive tenant scope from authorized membership rather than client input.

## 2. Query scoping
প্রতিটি list, show, update, delete-তে tenant predicate। Domain kata membership tenant ও record tenant তুলনা করে।

Scope every protected query and mutation to the authorized tenant.

## 3. Data isolation
Foreign key/unique constraints tenant scope-সহ design করো; cache key, queue job ও object storage-এ tenant isolation বজায় রাখো।

Extend isolation to constraints, cache keys, queued work and object storage.

## 4. Test
Same, cross-tenant ও missing membership assert করো। Integration-এ ID guessing ও mass assignment test করো।

Test tenant rules and add cross-tenant HTTP regression tests.