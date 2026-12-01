pub fn requires_approval(create: u32, destroy: u32) -> bool {
    destroy > 0 || create > 3
}
