use rustforge_project::can_change;

#[test]
fn case_1() {
    assert_eq!(can_change(&[2,7], 7, false), true);
}

#[test]
fn case_2() {
    assert_eq!(can_change(&[2,7], 9, false), false);
}

#[test]
fn case_3() {
    assert_eq!(can_change(&[7], 7, true), false);
}
