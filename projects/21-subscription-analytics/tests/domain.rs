use rustforge_project::within_quota;

#[test]
fn case_1() {
    assert_eq!(within_quota(8, 2, 10), true);
}

#[test]
fn case_2() {
    assert_eq!(within_quota(8, 3, 10), false);
}

#[test]
fn case_3() {
    assert_eq!(within_quota(u64::MAX, 1, u64::MAX), false);
}
