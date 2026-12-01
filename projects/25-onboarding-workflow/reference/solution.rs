pub fn next_step(completed: u8) -> Option<u8> {
    if completed < 3 { Some(completed + 1) } else { None }
}
