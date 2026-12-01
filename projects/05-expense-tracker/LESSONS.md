## 1. Money representation
Currency-কে integer cents হিসেবে রাখো। PHP Collection sum-এর মতো iterator sum আছে, কিন্তু i64 overflow policy নির্ধারণ করো।

Represent money as integer cents; define overflow behavior explicitly.

## 2. Borrowed slice
&[i64] ownership নেয় না। try_fold দিয়ে checked_add ব্যবহার করো; None হলে accumulation থামে।

Borrow the slice and use try_fold with checked_add.

## 3. Edge cases
Empty list-এর total 0। Negative amount refund হতে পারে; MAX + 1 reject করো।

Handle empty lists, refunds and overflow.

## 4. Test
Empty, mixed expenses ও overflow যাচাই করো। পরে Expense struct এবং category-wise HashMap total বানাও।

Test empty, mixed and overflow cases; extend to grouped expense totals.