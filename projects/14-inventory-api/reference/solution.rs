pub fn adjusted_stock(stock: u32, change: i32) -> Option<u32> {
    stock.checked_add_signed(change)
}
