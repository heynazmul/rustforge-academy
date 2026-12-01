pub fn cart_total(price: u64, qty: u64) -> Option<u64> {
    if qty == 0 { None } else { price.checked_mul(qty) }
}
