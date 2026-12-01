pub fn sum_checked(cents: &[i64]) -> Option<i64> {
    cents.iter().try_fold(0i64, |sum, &v| sum.checked_add(v))
}
