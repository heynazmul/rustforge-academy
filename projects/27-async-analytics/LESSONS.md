## 1. Async I/O
Independent queries overlap করা যায়; sequential latency যোগ হয়, ideal concurrent latency max হয়। CPU-bound কাজের জন্য policy ভিন্ন।

Independent I/O can overlap; ideal concurrent duration is the maximum.

## 2. Model
max(a,b) শুধু illustrative lower-bound style model। Tokio task scheduling, pool limits ও overhead real measurement বদলায়।

Treat max latency as a simple model, not measured performance.

## 3. Correctness
Dependent queries parallel করলে wrong results হতে পারে। Errors propagate, cancellation ও timeout handle করো।

Parallelize only independent work and handle errors and cancellation.

## 4. Test
300/500, equal এবং zero latency case assert করো। Actual queries-এর p50/p95 একই fixture দিয়ে benchmark করো।

Test the model and benchmark real queries with equal workloads.