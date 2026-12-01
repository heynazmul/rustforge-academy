## 1. Trust boundary
Browser price tamper করতে পারে। Product ID থেকে server database price নাও; order snapshot-এ agreed price রাখো।

Resolve prices server-side; do not trust browser-submitted totals.

## 2. Integer math
Price cents × quantity checked_mul দিয়ে subtotal। Quantity zero এখানে invalid; cart remove আলাদা action।

Use integer cents and checked multiplication; define zero quantity behavior.

## 3. Files ও security
Product image-এর content type, size ও decoded dimensions validate করো; random storage key ও authorized uploads।

Validate actual upload content and size; use safe storage identifiers.

## 4. Test
Normal quantity, zero ও overflow test করো; integration test-এ forged price reject এবং invalid file যাচাই করো।

Test price calculation and add integration tests for tampering and uploads.