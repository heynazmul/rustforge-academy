use rustforge_project::can_access;

#[test]
fn case_1() {
    assert_eq!(can_access(false, false), false);
}

#[test]
fn case_2() {
    assert_eq!(can_access(true, false), false);
}

#[test]
fn case_3() {
    assert_eq!(can_access(true, true), true);
}
