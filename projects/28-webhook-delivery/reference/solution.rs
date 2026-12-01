pub fn retry_delay(attempt: u32) -> u64 {
    (1u64 << attempt.min(6)).min(60)
}
