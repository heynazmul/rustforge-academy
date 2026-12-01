pub fn accept_event(verified: bool, tenant: u64, event_tenant: u64, seen: bool) -> bool {
    verified && tenant == event_tenant && !seen
}
