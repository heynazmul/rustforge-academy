# Local recovery exercise
1. Record the failing release or unhealthy service and timestamps.
2. Inspect readiness and logs; compare error rate against baseline.
3. For the local deployment: `kubectl rollout status deployment/forgeops-demo` and `kubectl rollout undo deployment/forgeops-demo` if a revision exists.
4. Verify recovery with real requests and document outcomes. Never apply to an unauthorized cluster.
