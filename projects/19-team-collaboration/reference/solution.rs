pub fn channel_allowed(member_workspace: Option<u64>, channel_workspace: u64) -> bool {
    member_workspace == Some(channel_workspace)
}
