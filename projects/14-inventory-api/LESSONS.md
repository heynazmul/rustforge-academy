## 1. Stock invariant
Stock negative হবে না; u32 nonnegative value রাখে। change signed i32, তাই checked_add_signed দিয়ে range যাচাই করা যায়।

Use nonnegative stock and signed adjustments with checked arithmetic.

## 2. Atomicity
Pure function শুধু next value হিসাব করে। Database-এ transaction বা conditional atomic update ছাড়া concurrent sale oversell করতে পারে।

The pure rule does not prevent database races; use atomic persistence.

## 3. Boundary
0 থেকে -1 এবং MAX-এ +1 reject। Client-supplied quantity validate করো; authorization ও audit log যোগ করো।

Reject underflow/overflow; validate external quantities and authorize writes.

## 4. Test
Valid deduction, insufficient stock ও overflow assert করো; দুই concurrent transaction দিয়ে integration test করো।

Test arithmetic boundaries and later concurrency with a real database.