use rustforge_project::requires_approval;

#[test]
fn case_1() {
    assert_eq!(requires_approval(2, 0), false);
}

#[test]
fn case_2() {
    assert_eq!(requires_approval(0, 1), true);
}

#[test]
fn case_3() {
    assert_eq!(requires_approval(4, 0), true);
}
