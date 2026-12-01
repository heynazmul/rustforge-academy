## 1. Platform as product
Developer self-service template দিয়ে consistent service scaffold করে। Mandatory owner, health endpoint ও CI gates define করো।

Provide supported self-service templates with ownership and health checks.

## 2. Validation
Owner trim করার পর empty নয়, health ও CI enabled হলে template valid। Policy-as-code দিয়ে broader metadata enforce করা যায়।

Validate owner metadata and required delivery checks.

## 3. GitOps
Git desired state, controller reconcile actual state। Drift detection ও review-based changes reproducible করে।

Use reviewed Git changes and reconciliation to detect drift.

## 4. Test
Complete template, missing owner, missing CI case assert করো। Template artifact থেকে নতুন service provision করে বাস্তব check চালাও।

Test metadata gates and later provision a real disposable service.