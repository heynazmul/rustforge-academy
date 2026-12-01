## 1. Pagination contract
Page 1 থেকে শুরু। Offset = (page - 1) × per_page। Laravel PHP paginate-এর মতো framework paginator ব্যবহার করবে।

Define one-based page numbers and offset calculation.

## 2. Bounds
page=0, per_page=0 invalid। checked_sub ও checked_mul দিয়ে underflow/overflow এড়াও।

Validate nonzero inputs and use checked arithmetic.

## 3. Stable search
Search filter preserve করো; sort field allowlist ও ID tie-breaker দাও। Dataset পরিবর্তন হলে offset pagination drift করতে পারে।

Preserve filters and deterministic sort; understand offset pagination drift.

## 4. Test
First page, second page ও invalid page test করো। Framework integration-এ total, links এবং filters যাচাই করো।

Test page offsets, then verify paginator metadata and filter links.