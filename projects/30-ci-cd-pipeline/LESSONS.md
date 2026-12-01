## 1. Pipeline
Checkout → format → Clippy → tests → build। Required gates pass না হলে artifact publish/deploy হবে না।

Order CI gates and stop publication after a failure.

## 2. Gate logic
চারটি result bool; all must pass। Workflow YAML-এ steps fail-fast ও least-privilege permissions রাখো।

Require all checks and use least-privilege workflow permissions.

## 3. Supply chain
Lockfile commit, actions reviewed SHA-তে pin, secrets protected environment-এ রাখো। Untrusted PR-এ production credentials দেবে না।

Pin dependencies/actions and protect deployment secrets.

## 4. Test
All pass, test fail, build fail assert করো; workflow-এ intentional failing test দিয়ে release block যাচাই করো।

Test gate decisions and verify an actual failing CI run.