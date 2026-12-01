pub fn can_access(authenticated: bool, verified: bool) -> bool {
    authenticated && verified
}
