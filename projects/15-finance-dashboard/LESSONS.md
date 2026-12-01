## 1. Data source
Transactions থেকে totals server-side calculate করো। Inertia props browser-এ আসে; browser value-কে accounting source of truth ধরো না।

Calculate totals from server data and pass them as typed page props.

## 2. Domain
Income positive, expense negative cents। checked accumulation ব্যবহার করে overflow detect করো।

Represent signed transactions as cents and use checked accumulation.

## 3. Rendering
Empty state 0, slow aggregate deferred prop হতে পারে; failure হলে stale বা error state স্পষ্ট করো।

Render empty and error states; defer slow aggregates where supported.

## 4. Test
Fixture total, empty এবং overflow test করো। Inertia page prop-এর integration test আলাদা চালাও।

Test deterministic totals, then verify actual Inertia props.