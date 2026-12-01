## 1. Integer types
i32 signed 32-bit; PHP int platform-dependent। Rust integer division fractional অংশ বাদ দেয়। input parse ব্যর্থ হতে পারে।

Understand i32 bounds and integer division; parse external operands fallibly.

## 2. Option
checked_div শূন্য divisor বা overflow হলে None দেয়। unwrap দিয়ে panic না করে match দিয়ে user error দেখাও।

Use checked_div, then match on Option rather than panicking.

## 3. Boundary
i32::MIN / -1 representable নয়। wrapping arithmetic এই calculator-এর উপযুক্ত নয়।

Handle MIN / -1 overflow as well as zero divisors.

## 4. Test
Normal quotient, zero divisor, overflow test করো; পরে checked_add, checked_sub ও CLI operator যোগ করো।

Test normal division, division by zero, and overflow; extend to other operators.