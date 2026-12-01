use rustforge_project::divide;

#[test]
fn case_1() {
    assert_eq!(divide(12, 3), Some(4));
}

#[test]
fn case_2() {
    assert_eq!(divide(1, 0), None);
}

#[test]
fn case_3() {
    assert_eq!(divide(i32::MIN, -1), None);
}
