use rustforge_project::adjusted_stock;

#[test]
fn case_1() {
    assert_eq!(adjusted_stock(10, -3), Some(7));
}

#[test]
fn case_2() {
    assert_eq!(adjusted_stock(0, -1), None);
}

#[test]
fn case_3() {
    assert_eq!(adjusted_stock(u32::MAX, 1), None);
}
