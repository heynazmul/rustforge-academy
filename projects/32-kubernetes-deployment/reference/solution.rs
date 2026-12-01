pub fn desired_replicas(demand: u32, per_pod: u32, max: u32) -> Option<u32> {
    if per_pod == 0 || max == 0 { return None; } Some((demand / per_pod + u32::from(demand % per_pod != 0)).max(1).min(max))
}
