## 1. Metrics
Success SLI = successful/total। SLO target যেমন 99.9%; traces request path বুঝতে এবং logs failure detail খুঁজতে সাহায্য করে।

Define an SLI and target; relate metrics, traces and logs.

## 2. Basis points
99.9% = 9990 basis points। Integer comparison দিয়ে precision issue কমাও; invalid count ও target reject।

Represent percentages as basis points and validate counts.

## 3. Error budget
Allowed failures = total × (1-SLO)। Budget burn speed alert design-এ ব্যবহার হয়; no traffic-এ SLI undefined।

Use the error budget and treat no-traffic windows as undefined.

## 4. Test
99.9% threshold, breach ও zero sample assert করো; OpenTelemetry/Prometheus local instrumentation পরে যোগ করো।

Test SLO boundary and undefined windows; add actual instrumentation separately.