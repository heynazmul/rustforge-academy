## 1. Setup ও version
MrPunyapal/basic-crud-rust pinned revision clone করো; Laravel Rust 0.1.2, Rust toolchain ও Node requirements README থেকে যাচাই করো। SQLite disposable database migrate/seed করো।

Clone the pinned upstream, inspect Laravel Rust 0.1.2 and toolchain requirements, and seed a disposable database.

## 2. Routes ও models
src/routes.rs-এর Resource routes web/API handler-এ যায়। Post model-এ typed fields, Category relation ও deleted_at আছে; actions validation/share করে।

Trace Resource routes, typed Post/Category relations and reusable validation/actions.

## 3. API security
API bearer RequestGuard token digest compare করে। Unauthorized 401, create 201, update 200, soft delete 204; real project-এর web routes anonymous, public expose করো না।

Study bearer guard and response codes; keep anonymous web editing local or protected.

## 4. Verification
tests/posts.rs-এ auth, CRUD, images, soft delete regression tests পড়ো। Domain status kata solve করো, তারপর upstream cargo test চালিয়ে actual feature extension commit করো।

Solve the status kata, then run upstream tests and extend the real project locally.