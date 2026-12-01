pub fn balance(cents: &[i64]) -> Option<i64> {
    cents.iter().try_fold(0i64, |sum, &x| sum.checked_add(x))
}
