## 1. Authentication vs policy
User logged-in হওয়া আর অন্যের post edit করার permission এক নয়। Laravel PHP Policy-এর মতো Rust handler-এ explicit authorization রাখো।

Separate identity from authorization on the resource.

## 2. Pure rule
actor Option<u64> ও author ID মিললে এবং title trim করার পর খালি না হলে edit policy-এর exercise pass।

Check actor identity and a nonempty normalized title.

## 3. Error boundary
Guest-কে auth failure, অন্য user-কে forbidden, invalid title-কে validation error দাও; bool kata-তে status mapping নেই।

Map auth, permission and validation failures at the HTTP boundary.

## 4. Test
Owner, outsider ও guest case test করো; actual CMS-এ relation, migration ও concurrent changes যাচাই করো।

Test owner, outsider and guest; add resource-level integration tests.