## 1. Declarative state
OpenTofu desired state থেকে plan বানায়। Manual click-এর পরিবর্তে versioned configuration repeatable infrastructure দেয়।

Use declarative desired state and review the generated plan.

## 2. Approval gate
Destroy count > 0 বা create count policy threshold ছাড়ালে review required। Exercise threshold 3; actual organization policy customizable।

Require approval for destruction or creation above the exercise threshold of three.

## 3. State security
State-এ sensitive values থাকতে পারে। State locking, access control, encryption এবং secret management production requirement।

Protect infrastructure state and avoid committing secrets.

## 4. Test
Small create, destroy, large create test করো। Supplied local-only OpenTofu example plan করো; cloud resource apply করো না অনুমতি ছাড়া।

Test approval rules and inspect the local-only plan before any apply.