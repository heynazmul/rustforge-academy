pub fn can_change(members: &[u64], actor: u64, archived: bool) -> bool {
    !archived && members.contains(&actor)
}
