## 1. Schema
tasks table-এ id, title, completed এবং timestamps। Rust #[model] typed field দেয়; PHP Eloquent casts-এর তুলনায় types compile time-এ সাহায্য করে।

Define a typed task schema with title and completion flag.

## 2. CRUD
Index/store/update/delete handler আলাদা করো। completed filter-এর pure kata-তে bool slice থেকে true count করো।

Implement resource handlers; isolate completion-filter logic in the kata.

## 3. Validation
খালি title reject, missing ID 404; update/delete-এর পর query result যাচাই করো।

Reject empty titles and missing IDs; verify persistence.

## 4. Test
সব false, mixed এবং empty state assert করো। Framework tests-এ create, update ও delete-এর database effects যাচাই করো।

Test completion counts, then HTTP CRUD persistence.