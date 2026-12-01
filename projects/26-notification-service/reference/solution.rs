pub fn unread_count(read_flags: &[bool]) -> usize {
    read_flags.iter().filter(|&&read| !read).count()
}
