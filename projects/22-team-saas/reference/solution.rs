pub fn valid_invite(now: u64, expires: u64, used: bool) -> bool {
    !used && now < expires
}
