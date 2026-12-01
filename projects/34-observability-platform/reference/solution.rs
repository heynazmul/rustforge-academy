pub fn slo_met(total: u64, failed: u64, target_bps: u16) -> bool {
    total > 0 && failed <= total && target_bps <= 10000 && ((total-failed) as u128)*10000 >= (total as u128)*(target_bps as u128)
}
