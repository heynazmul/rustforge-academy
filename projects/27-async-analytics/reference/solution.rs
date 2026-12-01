pub fn ideal_latency(a_ms: u64, b_ms: u64) -> u64 {
    a_ms.max(b_ms)
}
