use rustforge_project::should_rollback;

#[test]
fn case_1() {
    assert_eq!(should_rollback(1000,2,5), false);
}

#[test]
fn case_2() {
    assert_eq!(should_rollback(1000,10,5), true);
}

#[test]
fn case_3() {
    assert_eq!(should_rollback(0,0,5), false);
}
