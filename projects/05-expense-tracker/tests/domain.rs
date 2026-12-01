use rustforge_project::sum_checked;

#[test]
fn case_1() {
    assert_eq!(sum_checked(&[]), Some(0));
}

#[test]
fn case_2() {
    assert_eq!(sum_checked(&[100, 250, -50]), Some(300));
}

#[test]
fn case_3() {
    assert_eq!(sum_checked(&[i64::MAX, 1]), None);
}
