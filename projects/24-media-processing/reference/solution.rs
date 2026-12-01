pub fn should_retry(attempt: u32, max_attempts: u32, transient: bool) -> bool {
    transient && attempt < max_attempts
}
