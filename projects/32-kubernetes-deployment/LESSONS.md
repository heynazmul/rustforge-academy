## 1. Objects
Deployment desired replica count রাখে; Service ready pods-এ traffic দেয়। Manifest-এ requests/limits ও probes define করো।

Understand Deployment, Service, readiness and resource settings.

## 2. Capacity model
ceil(demand/per_pod), minimum 1 এবং max bound। per_pod=0 বা max=0 invalid; safe division ব্যবহার করো।

Compute bounded replicas using integer ceiling division.

## 3. Trade-offs
Capacity simple model বাস্তব HPA নয়। CPU, latency, database bottleneck ও scaling delay measure করতে হবে।

Do not confuse the capacity model with actual HPA behavior.

## 4. Test
250/100 → 3, cap, invalid per-pod test করো। Local cluster manifest apply ও readiness behavior verify করো।

Test replica calculations and then verify real cluster behavior.