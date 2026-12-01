pub fn completed_count(flags: &[bool]) -> usize {
    flags.iter().filter(|&&v| v).count()
}
