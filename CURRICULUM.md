# RustForge V5

## 1. Developer setup
Rust toolchain, Cargo ও Git দিয়ে প্রথম reproducible development environment তৈরি করো।

1. **Toolchain ও compiler** — Rustup toolchain নির্বাচন করে। rustc --version, cargo --version এবং git --version চালিয়ে log রাখো। PHP-তে php/composer আলাদা; Cargo compiler ও package workflow একসঙ্গে পরিচালনা করে।
   Use rustup and record rustc, Cargo and Git versions. Cargo coordinates compiler and dependency workflows.
2. **Cargo package** — cargo new দিয়ে binary package বানাও। Cargo.toml-এ package name/edition; src/main.rs entrypoint। প্রথমে cargo check, তারপর cargo run চালাও।
   Create a binary package; inspect Cargo.toml and src/main.rs. Run cargo check, then cargo run.
3. **Reproducibility** — একটি tool অনুপস্থিত হলে setup-ready বলবে না। Boolean preflight দিয়ে সব prerequisite যাচাই করো; lockfile commit করো।
   Check every prerequisite; commit the generated lockfile for an application.
4. **Verification** — তিনটি tool present, Cargo absent এবং Git absent—তিন case লিখে cargo test চালাও। Compiler failure-এর প্রথম diagnostic পড়ো।
   Test complete and incomplete toolchains; read the first compiler diagnostic.

PHP bridge:
```php
$ready = $rust && $cargo && $git;
```
Rust:
```rust
pub fn toolchain_ready(rust: bool, cargo: bool, git: bool) -> bool {
    rust && cargo && git
}
```

## 2. Hello Rust CLI
Command-line greeting দিয়ে function, borrowed string ও output শেখো।

1. **Input ও ownership** — std::env::args() থেকে নাম নাও। PHP-এর $argv-এর মতো, কিন্তু nth(1) একটি Option<String> দেয়। &str গ্রহণ করলে function নামটির মালিকানা নেয় না।
   Read std::env::args().nth(1); Option represents absence. Borrow text with &str.
2. **Return value** — format! নতুন String বানায়, println! শুধু output করে। greeting function-এ নাম খালি হলে world ব্যবহার করো।
   Use format! for the returned String; use println! at the CLI boundary.
3. **Default ও Unicode** — খালি নাম, বাংলা নাম এবং সাধারণ নাম আলাদা case। Rust string UTF-8; byte index দিয়ে character কাটবে না।
   Handle empty names and Unicode without invalid byte indexing.
4. **Test** — Pure greeting function থেকে I/O আলাদা করো। Exact returned string assert করো; পরে cargo run -- Alice দিয়ে CLI পরীক্ষা করো।
   Test the pure greeting separately from CLI argument handling.

PHP bridge:
```php
$name = $argv[1] ?? ''; $greeting = 'Hello, '.($name === '' ? 'world' : $name).'!';
```
Rust:
```rust
pub fn greeting(name: &str) -> String {
    format!("Hello, {}!", if name.is_empty() { "world" } else { name })
}
```

## 3. CLI calculator
Checked arithmetic দিয়ে overflow-safe CLI calculator বানাও।

1. **Integer types** — i32 signed 32-bit; PHP int platform-dependent। Rust integer division fractional অংশ বাদ দেয়। input parse ব্যর্থ হতে পারে।
   Understand i32 bounds and integer division; parse external operands fallibly.
2. **Option** — checked_div শূন্য divisor বা overflow হলে None দেয়। unwrap দিয়ে panic না করে match দিয়ে user error দেখাও।
   Use checked_div, then match on Option rather than panicking.
3. **Boundary** — i32::MIN / -1 representable নয়। wrapping arithmetic এই calculator-এর উপযুক্ত নয়।
   Handle MIN / -1 overflow as well as zero divisors.
4. **Test** — Normal quotient, zero divisor, overflow test করো; পরে checked_add, checked_sub ও CLI operator যোগ করো।
   Test normal division, division by zero, and overflow; extend to other operators.

PHP bridge:
```php
$result = $b === 0 ? null : intdiv($a, $b); // also handle overflow
```
Rust:
```rust
pub fn divide(a: i32, b: i32) -> Option<i32> {
    a.checked_div(b)
}
```

## 4. Unit converter
Celsius/Fahrenheit converter-এ floating point, function ও boundary test শেখো।

1. **Formula** — F = C × 9/5 + 32। f64 type ভগ্নাংশ রাখে; integer division করলে precision হারাতে পারো।
   Use f64 and the conversion formula; avoid integer truncation.
2. **Implementation** — Pure function-এ conversion রাখো। CLI input parse এবং display formatting আলাদা রাখো।
   Separate conversion logic from parsing and formatting.
3. **Precision** — Floating-point তুলনায় সাধারণত tolerance ব্যবহার করো। -40 উভয় scale-এ সমান; intermediate value round করো না।
   Avoid intermediate rounding; use tolerances for general floating-point tests.
4. **Test** — 0, 100 ও -40 degree-এর reference values assert করো। এরপর reverse conversion ও round-trip tolerance যোগ করো।
   Test known reference points, then add reverse and round-trip tests.

PHP bridge:
```php
$f = $c * 9.0 / 5.0 + 32.0;
```
Rust:
```rust
pub fn fahrenheit(c: f64) -> f64 {
    c * 9.0 / 5.0 + 32.0
}
```

## 5. Expense tracker
Integer cents ও iterator দিয়ে নিরাপদ expense total বানাও।

1. **Money representation** — Currency-কে integer cents হিসেবে রাখো। PHP Collection sum-এর মতো iterator sum আছে, কিন্তু i64 overflow policy নির্ধারণ করো।
   Represent money as integer cents; define overflow behavior explicitly.
2. **Borrowed slice** — &[i64] ownership নেয় না। try_fold দিয়ে checked_add ব্যবহার করো; None হলে accumulation থামে।
   Borrow the slice and use try_fold with checked_add.
3. **Edge cases** — Empty list-এর total 0। Negative amount refund হতে পারে; MAX + 1 reject করো।
   Handle empty lists, refunds and overflow.
4. **Test** — Empty, mixed expenses ও overflow যাচাই করো। পরে Expense struct এবং category-wise HashMap total বানাও।
   Test empty, mixed and overflow cases; extend to grouped expense totals.

PHP bridge:
```php
$total = collect($cents)->sum(); // validate range separately
```
Rust:
```rust
pub fn sum_checked(cents: &[i64]) -> Option<i64> {
    cents.iter().try_fold(0i64, |sum, &v| sum.checked_add(v))
}
```

## 6. Contact manager
Contact manager-এর lookup দিয়ে references, collection ও Option অনুশীলন করো।

1. **Data shape** — Contact-কে (id, name) pair হিসেবে শুরু করো। বড় app-এ HashMap<u32,String> ব্যবহার করা যায়; duplicate insert policy আগে নির্ধারণ করো।
   Start with ID/name pairs; evolve to HashMap with explicit duplicate policy.
2. **Lookup** — iter().find দিয়ে ID match করো। map দিয়ে borrowed name থেকে owned String ফেরত দাও।
   Use iter().find and map to return an owned name.
3. **Missing record** — ID না থাকলে None, খালি string নয়। একই ID একাধিক থাকলে data invariant ভাঙে; insert-এর সময় reject করো।
   Return None for absence; enforce unique IDs at insertion.
4. **Test** — Known, unknown, empty collection পরীক্ষা করো। পরে Entry API দিয়ে add/remove implement করো।
   Test present, absent and empty cases; extend using HashMap Entry.

PHP bridge:
```php
$name = collect($contacts)->firstWhere('id', $id)['name'] ?? null;
```
Rust:
```rust
pub fn lookup(contacts: &[(u32, &str)], id: u32) -> Option<String> {
    contacts.iter().find(|(key, _)| *key == id).map(|(_, name)| (*name).to_owned())
}
```

## 7. File task manager
File-based task manager-এর parser দিয়ে Result ও malformed data সামলাও।

1. **File format** — প্রতিটি row status|title; open বা done status valid। PHP explode-এর পরিবর্তে split_once delimiter না থাকলে None দেয়।
   Define a line format; split_once explicitly handles missing delimiters.
2. **Error type** — Result<bool,&'static str> দিয়ে completed status অথবা error ফেরত দাও। ? দিয়ে missing separator propagate করো।
   Return Result with a simple static error; propagate missing delimiters.
3. **Persistence boundary** — খালি title ও unknown status reject করো। File I/O-তে NotFound আলাদাভাবে handle করো; writes atomic replacement দিয়ে উন্নত করো।
   Reject malformed data and handle file I/O separately; consider atomic replacement.
4. **Test** — done, open ও invalid row assert করো। এরপর read_to_string ও write দিয়ে restart persistence পরীক্ষা করো।
   Test valid and invalid rows; add file persistence and restart tests.

PHP bridge:
```php
$parts = explode('|', $line, 2); // validate status and title
```
Rust:
```rust
pub fn parse_task(line: &str) -> Result<bool, &'static str> {
    let (status, title) = line.split_once('|').ok_or("missing separator")?; if title.trim().is_empty() { return Err("empty title"); } match status { "done" => Ok(true), "open" => Ok(false), _ => Err("invalid status") }
}
```

## 8. Log analyzer
Log analyzer বানিয়ে iterator, parsing এবং operations debugging শুরু করো।

1. **Log stream** — lines() দিয়ে log-কে line-by-line পড়ো। ERROR prefix exact রাখো যাতে unrelated text ভুল count না হয়।
   Split logs by lines and use an explicit severity prefix.
2. **Filter** — filter closure bool ফেরত দেয়; count() matching line সংখ্যা দেয়। বড় file-এ BufRead দিয়ে streaming শেখো।
   Use filter and count; consider BufRead for large files.
3. **Edge cases** — Empty log, WARN ও lowercase error আলাদা। Structured JSON logs হলে serde দিয়ে parse করা ভালো।
   Handle empty logs and nonmatching severities; use structured parsing when appropriate.
4. **Test** — Mixed log fixture, empty এবং prefix false-positive যাচাই করো; পরে WARN/INFO এবং malformed counter যোগ করো।
   Test mixed, empty and false-positive fixtures; extend severity counts.

PHP bridge:
```php
$errors = collect(explode("\n", $log))->filter(fn($l) => str_starts_with($l, 'ERROR '))->count();
```
Rust:
```rust
pub fn error_count(log: &str) -> usize {
    log.lines().filter(|line| line.starts_with("ERROR ")).count()
}
```

## 9. Hello Laravel Rust
Laravel Rust route দিয়ে method/path, handler ও HTTP status বোঝো।

1. **Request lifecycle** — Laravel PHP Route::get-এর মতো Rust Router method/path match করে। Framework-এর generated src/routes.rs-এ web function থাকে।
   Map the incoming method and path to a route and handler; inspect generated routes.
2. **Handler** — GET /greeting-এ async closure string ফেরত দেয়। Domain kata-তে status decision আলাদা রাখো; overlay-তে Router syntax দেখো।
   Use an async GET handler. Keep the status model separate from framework execution.
3. **Status codes** — সঠিক GET 200, পরিচিত path কিন্তু ভুল method 405, unknown path 404—এগুলো conceptual cases; framework config অনুযায়ী বাস্তব response test করো।
   Distinguish successful, method mismatch and unknown-path responses.
4. **Verification** — Pure decision test চালাও। Scaffold project-এ overlay adapt করে cargo check, laravel dev এবং HTTP tests চালাও।
   Run the domain tests, then adapt the overlay into the generated framework and verify HTTP behavior.

PHP bridge:
```php
Route::get("/greeting", fn () => "Hello Rust");
```
Rust:
```rust
pub fn route_status(method: &str, path: &str) -> u16 {
    if path != "/greeting" { 404 } else if method == "GET" { 200 } else { 405 }
}
```

## 10. URL shortener
URL shortener-এ unique slug, URL validation ও redirect policy শেখো।

1. **Data contract** — links table-এ slug unique, destination URL ও timestamps রাখো। PHP validation-এর url rule-এর মতো Rust-এ URL parser প্রয়োজন।
   Model links with a unique slug and destination; use a real URL parser for complete validation.
2. **Scheme policy** — Domain exercise শুধু parsed scheme-এর allowlist: http এবং https। Full URL parse, host ও policy আলাদাভাবে যাচাই করো।
   Allow only parsed HTTP(S) schemes; validate the complete URL separately.
3. **Security** — javascript, file ও malformed destination reject করো। Redirect service phishing abuse কমাতে rate limits ও monitoring ব্যবহার করো।
   Reject unsafe schemes and malformed destinations; consider abuse controls.
4. **Test** — http, https এবং javascript scheme যাচাই করো। Framework-এ duplicate slug ও unknown redirect-এর HTTP test যোগ করো।
   Test allowed/disallowed schemes and add framework uniqueness and 404 tests.

PHP bridge:
```php
$allowed = in_array(parse_url($url, PHP_URL_SCHEME), ['http','https'], true);
```
Rust:
```rust
pub fn allowed_scheme(scheme: &str) -> bool {
    matches!(scheme, "http" | "https")
}
```

## 11. Task manager
Typed Task model, migrations ও CRUD filter তৈরি করো।

1. **Schema** — tasks table-এ id, title, completed এবং timestamps। Rust #[model] typed field দেয়; PHP Eloquent casts-এর তুলনায় types compile time-এ সাহায্য করে।
   Define a typed task schema with title and completion flag.
2. **CRUD** — Index/store/update/delete handler আলাদা করো। completed filter-এর pure kata-তে bool slice থেকে true count করো।
   Implement resource handlers; isolate completion-filter logic in the kata.
3. **Validation** — খালি title reject, missing ID 404; update/delete-এর পর query result যাচাই করো।
   Reject empty titles and missing IDs; verify persistence.
4. **Test** — সব false, mixed এবং empty state assert করো। Framework tests-এ create, update ও delete-এর database effects যাচাই করো।
   Test completion counts, then HTTP CRUD persistence.

PHP bridge:
```php
$completed = Task::where('completed', true)->count();
```
Rust:
```rust
pub fn completed_count(flags: &[bool]) -> usize {
    flags.iter().filter(|&&v| v).count()
}
```

## 12. Blog CMS
Blog CMS-এ author ownership ও title validation-এর সুরক্ষিত নিয়ম তৈরি করো।

1. **Authentication vs policy** — User logged-in হওয়া আর অন্যের post edit করার permission এক নয়। Laravel PHP Policy-এর মতো Rust handler-এ explicit authorization রাখো।
   Separate identity from authorization on the resource.
2. **Pure rule** — actor Option<u64> ও author ID মিললে এবং title trim করার পর খালি না হলে edit policy-এর exercise pass।
   Check actor identity and a nonempty normalized title.
3. **Error boundary** — Guest-কে auth failure, অন্য user-কে forbidden, invalid title-কে validation error দাও; bool kata-তে status mapping নেই।
   Map auth, permission and validation failures at the HTTP boundary.
4. **Test** — Owner, outsider ও guest case test করো; actual CMS-এ relation, migration ও concurrent changes যাচাই করো।
   Test owner, outsider and guest; add resource-level integration tests.

PHP bridge:
```php
$allowed = $user && $user->id === $post->user_id && trim($title) !== '';
```
Rust:
```rust
pub fn can_edit(author: u64, actor: Option<u64>, title: &str) -> bool {
    actor == Some(author) && !title.trim().is_empty()
}
```

## 13. Authentication portal
Auth portal-এর session, email verification ও protected route বুঝে access gate বানাও।

1. **Identity** — Laravel PHP auth middleware session থেকে user resolve করে। Rust starter kit-এর official auth ব্যবহার করো; নিজে password hashing invent করো না।
   Use framework-provided authentication; avoid custom password storage.
2. **Gate** — Protected verified page-এর rule authenticated && verified। Login success কিন্তু unverified হলে verification flow প্রয়োজন।
   Require both authentication and verification for a verified-only page.
3. **Session safety** — Logout session invalidate করবে। CSRF, session rotation, secure cookie এবং TLS framework deployment-এ যাচাই করো।
   Verify session invalidation, rotation, CSRF and cookie settings.
4. **Test** — Guest, unverified এবং verified user test করো। Actual HTTP suite-এ login/logout এবং redirect/status check যোগ করো।
   Test each auth state, then verify actual session behavior.

PHP bridge:
```php
$allowed = auth()->check() && auth()->user()->hasVerifiedEmail();
```
Rust:
```rust
pub fn can_access(authenticated: bool, verified: bool) -> bool {
    authenticated && verified
}
```

## 14. Inventory API
Inventory API-তে checked stock adjustment ও transaction design শেখো।

1. **Stock invariant** — Stock negative হবে না; u32 nonnegative value রাখে। change signed i32, তাই checked_add_signed দিয়ে range যাচাই করা যায়।
   Use nonnegative stock and signed adjustments with checked arithmetic.
2. **Atomicity** — Pure function শুধু next value হিসাব করে। Database-এ transaction বা conditional atomic update ছাড়া concurrent sale oversell করতে পারে।
   The pure rule does not prevent database races; use atomic persistence.
3. **Boundary** — 0 থেকে -1 এবং MAX-এ +1 reject। Client-supplied quantity validate করো; authorization ও audit log যোগ করো।
   Reject underflow/overflow; validate external quantities and authorize writes.
4. **Test** — Valid deduction, insufficient stock ও overflow assert করো; দুই concurrent transaction দিয়ে integration test করো।
   Test arithmetic boundaries and later concurrency with a real database.

PHP bridge:
```php
$new = $stock + $change; abort_if($new < 0, 422); // persist atomically
```
Rust:
```rust
pub fn adjusted_stock(stock: u32, change: i32) -> Option<u32> {
    stock.checked_add_signed(change)
}
```

## 15. Finance dashboard
Finance dashboard-এ server-computed aggregate ও typed page props শেখো।

1. **Data source** — Transactions থেকে totals server-side calculate করো। Inertia props browser-এ আসে; browser value-কে accounting source of truth ধরো না।
   Calculate totals from server data and pass them as typed page props.
2. **Domain** — Income positive, expense negative cents। checked accumulation ব্যবহার করে overflow detect করো।
   Represent signed transactions as cents and use checked accumulation.
3. **Rendering** — Empty state 0, slow aggregate deferred prop হতে পারে; failure হলে stale বা error state স্পষ্ট করো।
   Render empty and error states; defer slow aggregates where supported.
4. **Test** — Fixture total, empty এবং overflow test করো। Inertia page prop-এর integration test আলাদা চালাও।
   Test deterministic totals, then verify actual Inertia props.

PHP bridge:
```php
$balance = $transactions->sum('amount_cents');
```
Rust:
```rust
pub fn balance(cents: &[i64]) -> Option<i64> {
    cents.iter().try_fold(0i64, |sum, &x| sum.checked_add(x))
}
```

## 16. Customer CRM
Customer CRM-এ search, stable pagination ও typed query parameters শেখো।

1. **Pagination contract** — Page 1 থেকে শুরু। Offset = (page - 1) × per_page। Laravel PHP paginate-এর মতো framework paginator ব্যবহার করবে।
   Define one-based page numbers and offset calculation.
2. **Bounds** — page=0, per_page=0 invalid। checked_sub ও checked_mul দিয়ে underflow/overflow এড়াও।
   Validate nonzero inputs and use checked arithmetic.
3. **Stable search** — Search filter preserve করো; sort field allowlist ও ID tie-breaker দাও। Dataset পরিবর্তন হলে offset pagination drift করতে পারে।
   Preserve filters and deterministic sort; understand offset pagination drift.
4. **Test** — First page, second page ও invalid page test করো। Framework integration-এ total, links এবং filters যাচাই করো।
   Test page offsets, then verify paginator metadata and filter links.

PHP bridge:
```php
$customers = Customer::where('name','like',$term.'%')->orderBy('id')->paginate(20);
```
Rust:
```rust
pub fn page_offset(page: u64, per_page: u64) -> Option<u64> {
    if per_page == 0 { return None; } page.checked_sub(1)?.checked_mul(per_page)
}
```

## 17. E-commerce storefront
E-commerce cart-এ trusted server prices, quantity ও overflow-safe subtotal শেখো।

1. **Trust boundary** — Browser price tamper করতে পারে। Product ID থেকে server database price নাও; order snapshot-এ agreed price রাখো।
   Resolve prices server-side; do not trust browser-submitted totals.
2. **Integer math** — Price cents × quantity checked_mul দিয়ে subtotal। Quantity zero এখানে invalid; cart remove আলাদা action।
   Use integer cents and checked multiplication; define zero quantity behavior.
3. **Files ও security** — Product image-এর content type, size ও decoded dimensions validate করো; random storage key ও authorized uploads।
   Validate actual upload content and size; use safe storage identifiers.
4. **Test** — Normal quantity, zero ও overflow test করো; integration test-এ forged price reject এবং invalid file যাচাই করো।
   Test price calculation and add integration tests for tampering and uploads.

PHP bridge:
```php
$subtotal = $product->price_cents * $quantity; // validate bounds
```
Rust:
```rust
pub fn cart_total(price: u64, qty: u64) -> Option<u64> {
    if qty == 0 { None } else { price.checked_mul(qty) }
}
```

## 18. Project manager
Project manager-এ membership, archive state ও task mutation policy implement করো।

1. **Relationships** — Project, Member, Task schema; membership pivot-এ unique project/user pair। Laravel PHP belongsToMany-এর ধারণা Rust typed relations দিয়ে শেখো।
   Model projects, memberships and tasks with explicit relational constraints.
2. **Policy** — Actor member হলে এবং project archived না হলে mutation allowed। Server-এ প্রতিটি mutation-এর আগে gate চালাও।
   Require active project membership for mutations.
3. **Archive edge** — Archived project read-only হতে পারে। Client button hide করা authorization নয়; direct request test করো।
   Archived projects may be read-only; enforce policy on the server.
4. **Test** — Member, outsider ও archived project cases। Actual project-এ status persisted after reload যাচাই করো।
   Test membership and archive policy, then persistent task updates.

PHP bridge:
```php
$allowed = !$project->archived && $project->members()->whereKey($user->id)->exists();
```
Rust:
```rust
pub fn can_change(members: &[u64], actor: u64, archived: bool) -> bool {
    !archived && members.contains(&actor)
}
```

## 19. Team collaboration
Team collaboration-এ private Reverb channel access rule তৈরি করো।

1. **Event flow** — Server mutation → persisted change → event broadcast → client update। Reverb real-time message delivery দেয়; database still authoritative।
   Persist changes first and broadcast events to authorized clients.
2. **Channel scope** — Membership workspace ID এবং requested channel workspace ID match করতে হবে। User ID জানা থাকলেই authorization হয় না।
   Authorize subscription using workspace membership.
3. **Reconnect** — Socket offline থাকলে event miss হতে পারে। Reconnect-এ state refresh; cross-workspace channel access deny।
   Refresh durable state after reconnect and deny cross-workspace subscriptions.
4. **Test** — Valid member, different workspace, unauthenticated cases। Actual two-browser/private channel test চালাও।
   Test policy decisions and then actual multi-client Reverb behavior.

PHP bridge:
```php
Broadcast::channel('teams.{id}', fn($user,$id) => $user->teams()->whereKey($id)->exists());
```
Rust:
```rust
pub fn channel_allowed(member_workspace: Option<u64>, channel_workspace: u64) -> bool {
    member_workspace == Some(channel_workspace)
}
```

## 20. Multi-tenant CRM
Multi-tenant CRM-এ tenant isolation fail-closed করো।

1. **Tenancy** — Workspace membership থেকে tenant resolve করো; user input-এর workspace_id-কে trusted authorization source ধরো না।
   Derive tenant scope from authorized membership rather than client input.
2. **Query scoping** — প্রতিটি list, show, update, delete-তে tenant predicate। Domain kata membership tenant ও record tenant তুলনা করে।
   Scope every protected query and mutation to the authorized tenant.
3. **Data isolation** — Foreign key/unique constraints tenant scope-সহ design করো; cache key, queue job ও object storage-এ tenant isolation বজায় রাখো।
   Extend isolation to constraints, cache keys, queued work and object storage.
4. **Test** — Same, cross-tenant ও missing membership assert করো। Integration-এ ID guessing ও mass assignment test করো।
   Test tenant rules and add cross-tenant HTTP regression tests.

PHP bridge:
```php
$customer = Customer::where('workspace_id',$authorizedWorkspace->id)->findOrFail($id);
```
Rust:
```rust
pub fn tenant_access(member_tenant: Option<u64>, resource_tenant: u64) -> bool {
    member_tenant == Some(resource_tenant)
}
```

## 21. Subscription analytics
Subscription SaaS-এর quota, entitlements এবং idempotent billing webhooks শেখো।

1. **Entitlement** — Plan limit server-side resolve করো। UI badge বা payment success page একা entitlement নয়; verified billing event প্রয়োজন।
   Resolve entitlement on the server from verified billing state.
2. **Metering** — used + requested <= limit। checked_add overflow হলে false। Atomic DB write ছাড়া simultaneous requests quota ছাড়াতে পারে।
   Enforce quota with checked arithmetic and atomic persistence.
3. **Webhooks** — Provider signature verify করো; unique event ID দিয়ে duplicate ignore। Out-of-order event-এর version/timestamp policy নির্ধারণ করো।
   Verify webhook signatures and handle duplicate and out-of-order events.
4. **Test** — Limit-এর ভেতর, limit exceed ও overflow assert করো; mock provider দিয়ে repeated event test করো।
   Test quota boundaries; later verify mock billing adapter and deduplication.

PHP bridge:
```php
$allowed = $used + $requested <= $plan->limit; // atomic metering required
```
Rust:
```rust
pub fn within_quota(used: u64, requested: u64, limit: u64) -> bool {
    used.checked_add(requested).is_some_and(|sum| sum <= limit)
}
```

## 22. Team SaaS
Team SaaS-এ expiring invitation ও single-use acceptance শেখো।

1. **Invitation model** — Random invitation token, digest, workspace role, expiry ও accepted state। Plaintext secret database-এ রেখো না।
   Store invitation digest, role, expiry and acceptance state.
2. **Validation** — now < expires এবং used=false হলে valid। Exact expiry-তে reject; clock UTC consistent রাখো।
   Treat expiry as an exclusive boundary and reject used tokens.
3. **Atomic acceptance** — One-time token transaction-এ consume করো। Last owner remove না হওয়ার invariant এবং audit event enforce করো।
   Consume tokens atomically; enforce owner and audit invariants.
4. **Test** — Before expiry, at expiry, used token test করো। Integration-এ simultaneous accept ও unauthorized role change test যোগ করো।
   Test expiry and reuse, then concurrent acceptance and role permissions.

PHP bridge:
```php
$valid = !$invite->accepted_at && now()->lt($invite->expires_at);
```
Rust:
```rust
pub fn valid_invite(now: u64, expires: u64, used: bool) -> bool {
    !used && now < expires
}
```

## 23. Repliar Lite inbox
Repliar Lite inbox-এর tenant-aware inbound webhook ও deduplication rule বানাও।

1. **SaaS architecture** — Workspace → Conversation → Message → Assignment। Adapter external webhook normalize করে; raw secrets এবং sensitive content logs-এ রাখবে না।
   Model workspace-scoped conversations, messages and assignments.
2. **Admission rule** — Verified source, matching tenant ও unseen event হলে accept। এই kata শুধু decision model; actual signature validation এবং durable unique index দরকার।
   Accept only verified, correctly scoped, unseen events; use durable deduplication.
3. **Async pipeline** — Transactional message/outbox commit; queue worker idempotent processing; private Reverb update। Retry-তে duplicate message প্রতিরোধ করো।
   Persist atomically, process idempotently and broadcast privately.
4. **Test** — Valid, duplicate, invalid signature, cross-tenant case। End-to-end test ও local mock channel দিয়ে SaaS demo বানাও।
   Test admission policy, then exercise the full mocked inbox pipeline.

PHP bridge:
```php
$accept = $signatureValid && $tenantId === $eventTenant && !$seen;
```
Rust:
```rust
pub fn accept_event(verified: bool, tenant: u64, event_tenant: u64, seen: bool) -> bool {
    verified && tenant == event_tenant && !seen
}
```

## 24. Media processing
Media processing queue-এ retry policy ও transient failure শেখো।

1. **Job boundary** — HTTP request job dispatch করে দ্রুত response দেয়; worker actual processing করে। Laravel PHP ShouldQueue-এর ধারণা Rust Queueable job docs দিয়ে মিলাও।
   Separate HTTP dispatch from worker-side processing.
2. **Retry policy** — Transient failure এবং attempt < max_attempts হলে retry। Permanent invalid media retry করে queue নষ্ট করো না।
   Retry transient failures only while attempts remain.
3. **Idempotency** — Stable processing key ও atomic output publication ব্যবহার করো। Worker crash হলে একই job পুনরায় deliver হতে পারে।
   Use idempotent keys and atomic output publication.
4. **Test** — Transient retry, exhausted attempts, permanent failure assert করো। Real worker failure/restart এবং duplicate output verify করো।
   Test retry policy, then real worker recovery and duplicate delivery.

PHP bridge:
```php
$retry = $transient && $attempt < $maxAttempts;
```
Rust:
```rust
pub fn should_retry(attempt: u32, max_attempts: u32, transient: bool) -> bool {
    transient && attempt < max_attempts
}
```

## 25. Onboarding workflow
Durable onboarding workflow-এর checkpoint ও recovery model শেখো।

1. **Workflow** — Welcome, durable delay, follow-up—তিনটি step। Worker-এর RAM নয়, persisted state থেকে resume করার design প্রয়োজন।
   Design a three-step workflow with persisted progress.
2. **Checkpoint** — completed=0 হলে step 1; 1 হলে step 2; 2 হলে step 3; 3 বা বেশি হলে None।
   Map completed checkpoints to the next pending step.
3. **Side effects** — Checkpoint alone exactly-once external email guarantee করে না। Stable idempotency key/transactional outbox ব্যবহার করো।
   Checkpointing is not an exactly-once external-side-effect guarantee.
4. **Test** — Start, resumed এবং completed state assert করো। Actual workflow restart ও duplicate notification tests লিখো।
   Test checkpoint transitions, then verify real restart and deduplication.

PHP bridge:
```php
$next = $completed < 3 ? $completed + 1 : null;
```
Rust:
```rust
pub fn next_step(completed: u8) -> Option<u8> {
    if completed < 3 { Some(completed + 1) } else { None }
}
```

## 26. Notification service
Notification service-এ durable unread state ও reconnect flow বানাও।

1. **Durable model** — Notification DB row-তে recipient, body, read_at রাখো। Socket event data update-এর signal, durable state-এর replacement নয়।
   Persist recipient-scoped unread state; broadcasts signal changes.
2. **Unread count** — Read flags true হলে already read; false count করো। Query model-এ recipient predicate অপরিহার্য।
   Count unread flags; scope real database queries by recipient.
3. **Reconnect** — Disconnected client reconnect করে unread state fetch করবে। Private channel authorize করো।
   Recover durable state on reconnect and authorize private subscriptions.
4. **Test** — Mixed, all read, empty list assert করো। Integration test-এ unauthorized channel ও unread update পরীক্ষা করো।
   Test counts and later real authorization/reconnect behavior.

PHP bridge:
```php
$unread = $user->unreadNotifications()->count();
```
Rust:
```rust
pub fn unread_count(read_flags: &[bool]) -> usize {
    read_flags.iter().filter(|&&read| !read).count()
}
```

## 27. Async analytics
Concurrent analytics-এর ideal latency model ও বাস্তব benchmark-এর পার্থক্য বোঝো।

1. **Async I/O** — Independent queries overlap করা যায়; sequential latency যোগ হয়, ideal concurrent latency max হয়। CPU-bound কাজের জন্য policy ভিন্ন।
   Independent I/O can overlap; ideal concurrent duration is the maximum.
2. **Model** — max(a,b) শুধু illustrative lower-bound style model। Tokio task scheduling, pool limits ও overhead real measurement বদলায়।
   Treat max latency as a simple model, not measured performance.
3. **Correctness** — Dependent queries parallel করলে wrong results হতে পারে। Errors propagate, cancellation ও timeout handle করো।
   Parallelize only independent work and handle errors and cancellation.
4. **Test** — 300/500, equal এবং zero latency case assert করো। Actual queries-এর p50/p95 একই fixture দিয়ে benchmark করো।
   Test the model and benchmark real queries with equal workloads.

PHP bridge:
```php
$ideal = max($queryAMs, $queryBMs);
```
Rust:
```rust
pub fn ideal_latency(a_ms: u64, b_ms: u64) -> u64 {
    a_ms.max(b_ms)
}
```

## 28. Webhook delivery
Reliable webhook delivery-তে capped exponential backoff implement করো।

1. **Delivery contract** — Outbox row event ID, payload, attempt ও next_attempt_at রাখে। Business write এবং outbox একই transaction-এ commit হওয়া উচিত।
   Persist an outbox event atomically with the business change.
2. **Backoff** — 2^attempt seconds, সর্বোচ্চ 60s। Shift exponent cap করো যাতে overflow না হয়। Production-এ jitter ও retry-after policy বিবেচনা করো।
   Use bounded exponential backoff with safe shifting; consider jitter.
3. **Failure semantics** — 4xx permanent হতে পারে, timeout/5xx transient হতে পারে। Signed requests, receiver dedup এবং dead-letter recovery design করো।
   Classify failures and use signing, deduplication and dead-letter handling.
4. **Test** — Attempt 0, 3, 40 test করো; actual delivery adapter-এ repeated timeout ও permanent failure test করো।
   Test capped delay, then integration-test delivery failure handling.

PHP bridge:
```php
$delay = min(60, 2 ** min($attempt, 6));
```
Rust:
```rust
pub fn retry_delay(attempt: u32) -> u64 {
    (1u64 << attempt.min(6)).min(60)
}
```

## 29. Containerized SaaS
Containerized SaaS-এ readiness gate, image build ও persistent storage শেখো।

1. **Image vs container** — Image immutable artifact; container running process। Dockerfile-এ build stage ও non-root runtime রাখো; secret image layer-এ ঢোকাবে না।
   Distinguish images and containers; use a non-root runtime and no baked secrets.
2. **Health contract** — Database reachable এবং migrations ready হলে readiness true। Liveness আলাদা; dependency outage-এ restart storm এড়াও।
   Separate readiness from liveness; require dependencies for readiness.
3. **Storage** — SQLite বা PostgreSQL data container writable layer-এ হারাতে পারে; volume এবং backup plan রাখো। Compose local-only bind করো।
   Use persistent storage, backup procedures and local-only bindings.
4. **Test** — Ready, database down ও migration pending assert করো। Supplied Dockerfile example build/run করে non-root process যাচাই করো।
   Test readiness logic and then validate the actual image and volume behavior.

PHP bridge:
```php
$ready = $dbReachable && $migrationsReady;
```
Rust:
```rust
pub fn ready(db: bool, migrations: bool) -> bool {
    db && migrations
}
```

## 30. CI/CD pipeline
CI/CD-তে quality gates দিয়ে unsafe release block করো।

1. **Pipeline** — Checkout → format → Clippy → tests → build। Required gates pass না হলে artifact publish/deploy হবে না।
   Order CI gates and stop publication after a failure.
2. **Gate logic** — চারটি result bool; all must pass। Workflow YAML-এ steps fail-fast ও least-privilege permissions রাখো।
   Require all checks and use least-privilege workflow permissions.
3. **Supply chain** — Lockfile commit, actions reviewed SHA-তে pin, secrets protected environment-এ রাখো। Untrusted PR-এ production credentials দেবে না।
   Pin dependencies/actions and protect deployment secrets.
4. **Test** — All pass, test fail, build fail assert করো; workflow-এ intentional failing test দিয়ে release block যাচাই করো।
   Test gate decisions and verify an actual failing CI run.

PHP bridge:
```php
$deploy = $fmt && $lint && $tests && $build;
```
Rust:
```rust
pub fn can_release(fmt: bool, lint: bool, tests: bool, build: bool) -> bool {
    fmt && lint && tests && build
}
```

## 31. Infrastructure as code
IaC-তে proposed changes ও destructive plan review policy implement করো।

1. **Declarative state** — OpenTofu desired state থেকে plan বানায়। Manual click-এর পরিবর্তে versioned configuration repeatable infrastructure দেয়।
   Use declarative desired state and review the generated plan.
2. **Approval gate** — Destroy count > 0 বা create count policy threshold ছাড়ালে review required। Exercise threshold 3; actual organization policy customizable।
   Require approval for destruction or creation above the exercise threshold of three.
3. **State security** — State-এ sensitive values থাকতে পারে। State locking, access control, encryption এবং secret management production requirement।
   Protect infrastructure state and avoid committing secrets.
4. **Test** — Small create, destroy, large create test করো। Supplied local-only OpenTofu example plan করো; cloud resource apply করো না অনুমতি ছাড়া।
   Test approval rules and inspect the local-only plan before any apply.

PHP bridge:
```php
$review = $destroy > 0 || $create > 3;
```
Rust:
```rust
pub fn requires_approval(create: u32, destroy: u32) -> bool {
    destroy > 0 || create > 3
}
```

## 32. Kubernetes deployment
Kubernetes deployment-এ bounded replica planning ও readiness শেখো।

1. **Objects** — Deployment desired replica count রাখে; Service ready pods-এ traffic দেয়। Manifest-এ requests/limits ও probes define করো।
   Understand Deployment, Service, readiness and resource settings.
2. **Capacity model** — ceil(demand/per_pod), minimum 1 এবং max bound। per_pod=0 বা max=0 invalid; safe division ব্যবহার করো।
   Compute bounded replicas using integer ceiling division.
3. **Trade-offs** — Capacity simple model বাস্তব HPA নয়। CPU, latency, database bottleneck ও scaling delay measure করতে হবে।
   Do not confuse the capacity model with actual HPA behavior.
4. **Test** — 250/100 → 3, cap, invalid per-pod test করো। Local cluster manifest apply ও readiness behavior verify করো।
   Test replica calculations and then verify real cluster behavior.

PHP bridge:
```php
$replicas = max(1, min($max, (int) ceil($demand / $perPod)));
```
Rust:
```rust
pub fn desired_replicas(demand: u32, per_pod: u32, max: u32) -> Option<u32> {
    if per_pod == 0 || max == 0 { return None; } Some((demand / per_pod + u32::from(demand % per_pod != 0)).max(1).min(max))
}
```

## 33. Safe releases
Safe release-এ error threshold দিয়ে canary rollback decision শেখো।

1. **Canary** — Traffic-এর ছোট অংশ candidate version-এ পাঠাও। Stable baseline ও minimum sample size আগে নির্ধারণ করো।
   Compare a limited candidate against a stable baseline with sufficient samples.
2. **Decision math** — Error rate per mille compare করো: failed × 1000 > total × threshold। u128 multiplication overflow risk কমায়।
   Compare integer error rates using wide arithmetic.
3. **Guardrails** — Zero sample মানে success নয়; এই bool kata rollback নয় বলে, release approve করে না। Actual controller-এ insufficient-data state আলাদা রাখো।
   Treat no samples as insufficient evidence, not release success.
4. **Test** — Below threshold, above threshold, no requests test করো। Actual rollout/rollback local disposable environment-এ চালাও।
   Test threshold decisions and verify real rollback in a disposable environment.

PHP bridge:
```php
$rollback = $total > 0 && $failed * 1000 > $total * $maxPerMille;
```
Rust:
```rust
pub fn should_rollback(total: u64, failed: u64, max_per_mille: u64) -> bool {
    total > 0 && failed <= total && (failed as u128) * 1000 > (total as u128) * (max_per_mille as u128)
}
```

## 34. Observability platform
Observability platform-এ SLI, SLO ও error budget calculation শেখো।

1. **Metrics** — Success SLI = successful/total। SLO target যেমন 99.9%; traces request path বুঝতে এবং logs failure detail খুঁজতে সাহায্য করে।
   Define an SLI and target; relate metrics, traces and logs.
2. **Basis points** — 99.9% = 9990 basis points। Integer comparison দিয়ে precision issue কমাও; invalid count ও target reject।
   Represent percentages as basis points and validate counts.
3. **Error budget** — Allowed failures = total × (1-SLO)। Budget burn speed alert design-এ ব্যবহার হয়; no traffic-এ SLI undefined।
   Use the error budget and treat no-traffic windows as undefined.
4. **Test** — 99.9% threshold, breach ও zero sample assert করো; OpenTelemetry/Prometheus local instrumentation পরে যোগ করো।
   Test SLO boundary and undefined windows; add actual instrumentation separately.

PHP bridge:
```php
$met = $total > 0 && (($total-$failed)/$total) >= $target;
```
Rust:
```rust
pub fn slo_met(total: u64, failed: u64, target_bps: u16) -> bool {
    total > 0 && failed <= total && target_bps <= 10000 && ((total-failed) as u128)*10000 >= (total as u128)*(target_bps as u128)
}
```

## 35. Self-service deployments
Golden path template-এ owner, CI এবং health contract validate করো।

1. **Platform as product** — Developer self-service template দিয়ে consistent service scaffold করে। Mandatory owner, health endpoint ও CI gates define করো।
   Provide supported self-service templates with ownership and health checks.
2. **Validation** — Owner trim করার পর empty নয়, health ও CI enabled হলে template valid। Policy-as-code দিয়ে broader metadata enforce করা যায়।
   Validate owner metadata and required delivery checks.
3. **GitOps** — Git desired state, controller reconcile actual state। Drift detection ও review-based changes reproducible করে।
   Use reviewed Git changes and reconciliation to detect drift.
4. **Test** — Complete template, missing owner, missing CI case assert করো। Template artifact থেকে নতুন service provision করে বাস্তব check চালাও।
   Test metadata gates and later provision a real disposable service.

PHP bridge:
```php
$valid = trim($owner) !== '' && $health && $ci;
```
Rust:
```rust
pub fn template_valid(owner: &str, health: bool, ci: bool) -> bool {
    !owner.trim().is_empty() && health && ci
}
```

## 36. Internal Developer Platform
Internal Developer Platform-এর service ownership ও self-service request policy তৈরি করো।

1. **Catalog** — Service metadata: owner team, repo, lifecycle, environment, SLO/runbook reference। Secrets catalog metadata নয়।
   Track service ownership, lifecycle and operational references.
2. **RBAC** — Authenticated member team == owner team এবং environment allowed হলে request permit। Actual IDP approval workflows environment-specific হতে পারে।
   Authorize self-service requests by team and environment.
3. **Provisioning** — Idempotent request ID, audit record, quota ও failure recovery দরকার। Platform team manually প্রতিটি request চালাবে না।
   Make provisioning idempotent and auditable with quotas and recovery.
4. **Test** — Owner team, outsider, disallowed environment test করো। দুই developer local golden path দিয়ে isolated environment request করো।
   Test authorization, then demonstrate two independent provisioning requests.

PHP bridge:
```php
$allowed = $membership?->team_id === $service->owner_id && $environmentAllowed;
```
Rust:
```rust
pub fn can_provision(member_team: Option<u64>, owner_team: u64, environment_allowed: bool) -> bool {
    environment_allowed && member_team == Some(owner_team)
}
```

## 37. ForgeOps capstone
ForgeOps capstone-এ self-service platform-এর release policy, GitOps, observability ও SRE একত্র করো।

1. **Control plane** — Service catalog, template registry, provisioning request, deployment history ও policy boundary design করো। UI নয়, repeatable golden path মূল deliverable।
   Design a catalog, template registry, provisioning requests, deployments and policy boundary.
2. **Release policy** — Authorized role, healthy service, passing CI ও positive error budget—সব gate pass হলে release। Emergency break-glass হলে পৃথক reviewed audited flow প্রয়োজন।
   Require role, health, CI and budget gates; keep emergency exceptions separate.
3. **Operational loop** — GitOps reconcile → metrics/traces → alert/runbook → rollback → postmortem। FinOps-এ cost attribution owner team অনুযায়ী রাখো।
   Connect reconciliation, telemetry, incident recovery and cost ownership.
4. **Capstone acceptance** — Release gate-এর positive/negative tests চালাও। Starter service metadata ও CI/K8s configuration থেকে local golden path build করো; full IDP, cross-team RBAC ও recovery demo evidence দাও।
   Test the gate and extend the starter into a real golden path, RBAC and incident recovery demo.

PHP bridge:
```php
$release = $roleAllowed && $healthy && $ciPassed && $budgetRemaining > 0;
```
Rust:
```rust
pub fn release_allowed(role_allowed: bool, healthy: bool, ci_passed: bool, budget_remaining: i64) -> bool {
    role_allowed && healthy && ci_passed && budget_remaining > 0
}
```

## 38. Basic CRUD Rust — real repository
Basic CRUD Rust-এর বাস্তব upstream repository পড়ে PHP থেকে Rust framework port-এর pattern আয়ত্ত করো।

1. **Setup ও version** — MrPunyapal/basic-crud-rust pinned revision clone করো; Laravel Rust 0.1.2, Rust toolchain ও Node requirements README থেকে যাচাই করো। SQLite disposable database migrate/seed করো।
   Clone the pinned upstream, inspect Laravel Rust 0.1.2 and toolchain requirements, and seed a disposable database.
2. **Routes ও models** — src/routes.rs-এর Resource routes web/API handler-এ যায়। Post model-এ typed fields, Category relation ও deleted_at আছে; actions validation/share করে।
   Trace Resource routes, typed Post/Category relations and reusable validation/actions.
3. **API security** — API bearer RequestGuard token digest compare করে। Unauthorized 401, create 201, update 200, soft delete 204; real project-এর web routes anonymous, public expose করো না।
   Study bearer guard and response codes; keep anonymous web editing local or protected.
4. **Verification** — tests/posts.rs-এ auth, CRUD, images, soft delete regression tests পড়ো। Domain status kata solve করো, তারপর upstream cargo test চালিয়ে actual feature extension commit করো।
   Solve the status kata, then run upstream tests and extend the real project locally.

PHP bridge:
```php
Route::middleware('auth:sanctum')->apiResource('posts', PostController::class);
```
Rust:
```rust
pub fn api_status(authenticated: bool, method: &str, exists: bool, valid: bool) -> u16 {
    if !authenticated { return 401; } match method { "POST" => if valid {201} else {422}, "GET" => if exists {200} else {404}, "PUT" | "PATCH" => if !exists {404} else if valid {200} else {422}, "DELETE" => if exists {204} else {404}, _ => 405 }
}
```
