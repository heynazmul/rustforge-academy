## 1. Formula
F = C × 9/5 + 32। f64 type ভগ্নাংশ রাখে; integer division করলে precision হারাতে পারো।

Use f64 and the conversion formula; avoid integer truncation.

## 2. Implementation
Pure function-এ conversion রাখো। CLI input parse এবং display formatting আলাদা রাখো।

Separate conversion logic from parsing and formatting.

## 3. Precision
Floating-point তুলনায় সাধারণত tolerance ব্যবহার করো। -40 উভয় scale-এ সমান; intermediate value round করো না।

Avoid intermediate rounding; use tolerances for general floating-point tests.

## 4. Test
0, 100 ও -40 degree-এর reference values assert করো। এরপর reverse conversion ও round-trip tolerance যোগ করো।

Test known reference points, then add reverse and round-trip tests.