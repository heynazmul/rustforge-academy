## 1. Canary
Traffic-এর ছোট অংশ candidate version-এ পাঠাও। Stable baseline ও minimum sample size আগে নির্ধারণ করো।

Compare a limited candidate against a stable baseline with sufficient samples.

## 2. Decision math
Error rate per mille compare করো: failed × 1000 > total × threshold। u128 multiplication overflow risk কমায়।

Compare integer error rates using wide arithmetic.

## 3. Guardrails
Zero sample মানে success নয়; এই bool kata rollback নয় বলে, release approve করে না। Actual controller-এ insufficient-data state আলাদা রাখো।

Treat no samples as insufficient evidence, not release success.

## 4. Test
Below threshold, above threshold, no requests test করো। Actual rollout/rollback local disposable environment-এ চালাও।

Test threshold decisions and verify real rollback in a disposable environment.