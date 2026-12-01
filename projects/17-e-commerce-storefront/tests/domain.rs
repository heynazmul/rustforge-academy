use rustforge_project::cart_total;

#[test]
fn case_1() {
    assert_eq!(cart_total(1200, 3), Some(3600));
}

#[test]
fn case_2() {
    assert_eq!(cart_total(1200, 0), None);
}

#[test]
fn case_3() {
    assert_eq!(cart_total(u64::MAX, 2), None);
}
