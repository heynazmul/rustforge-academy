pub fn within_quota(used: u64, requested: u64, limit: u64) -> bool {
    used.checked_add(requested).is_some_and(|sum| sum <= limit)
}
