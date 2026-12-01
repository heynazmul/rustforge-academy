pub fn page_offset(page: u64, per_page: u64) -> Option<u64> {
    if per_page == 0 { return None; } page.checked_sub(1)?.checked_mul(per_page)
}
