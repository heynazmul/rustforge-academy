pub fn error_count(log: &str) -> usize {
    log.lines().filter(|line| line.starts_with("ERROR ")).count()
}
