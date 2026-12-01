## 1. Catalog
Service metadata: owner team, repo, lifecycle, environment, SLO/runbook reference। Secrets catalog metadata নয়।

Track service ownership, lifecycle and operational references.

## 2. RBAC
Authenticated member team == owner team এবং environment allowed হলে request permit। Actual IDP approval workflows environment-specific হতে পারে।

Authorize self-service requests by team and environment.

## 3. Provisioning
Idempotent request ID, audit record, quota ও failure recovery দরকার। Platform team manually প্রতিটি request চালাবে না।

Make provisioning idempotent and auditable with quotas and recovery.

## 4. Test
Owner team, outsider, disallowed environment test করো। দুই developer local golden path দিয়ে isolated environment request করো।

Test authorization, then demonstrate two independent provisioning requests.