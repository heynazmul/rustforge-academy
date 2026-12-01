pub fn should_rollback(total: u64, failed: u64, max_per_mille: u64) -> bool {
    total > 0 && failed <= total && (failed as u128) * 1000 > (total as u128) * (max_per_mille as u128)
}
