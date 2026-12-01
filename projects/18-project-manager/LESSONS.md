## 1. Relationships
Project, Member, Task schema; membership pivot-এ unique project/user pair। Laravel PHP belongsToMany-এর ধারণা Rust typed relations দিয়ে শেখো।

Model projects, memberships and tasks with explicit relational constraints.

## 2. Policy
Actor member হলে এবং project archived না হলে mutation allowed। Server-এ প্রতিটি mutation-এর আগে gate চালাও।

Require active project membership for mutations.

## 3. Archive edge
Archived project read-only হতে পারে। Client button hide করা authorization নয়; direct request test করো।

Archived projects may be read-only; enforce policy on the server.

## 4. Test
Member, outsider ও archived project cases। Actual project-এ status persisted after reload যাচাই করো।

Test membership and archive policy, then persistent task updates.