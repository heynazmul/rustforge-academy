use rustforge_project::should_retry;

#[test]
fn case_1() {
    assert_eq!(should_retry(1, 3, true), true);
}

#[test]
fn case_2() {
    assert_eq!(should_retry(3, 3, true), false);
}

#[test]
fn case_3() {
    assert_eq!(should_retry(1, 3, false), false);
}
