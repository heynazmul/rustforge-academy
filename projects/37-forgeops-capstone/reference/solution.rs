pub fn release_allowed(role_allowed: bool, healthy: bool, ci_passed: bool, budget_remaining: i64) -> bool {
    role_allowed && healthy && ci_passed && budget_remaining > 0
}
