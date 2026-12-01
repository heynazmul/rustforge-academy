use rustforge_project::ready;

#[test]
fn case_1() {
    assert_eq!(ready(true, true), true);
}

#[test]
fn case_2() {
    assert_eq!(ready(false, true), false);
}

#[test]
fn case_3() {
    assert_eq!(ready(true, false), false);
}
