pub fn template_valid(owner: &str, health: bool, ci: bool) -> bool {
    !owner.trim().is_empty() && health && ci
}
