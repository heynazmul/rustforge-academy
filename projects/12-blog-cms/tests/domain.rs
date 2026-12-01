use rustforge_project::can_edit;

#[test]
fn case_1() {
    assert_eq!(can_edit(7, Some(7), "Hello"), true);
}

#[test]
fn case_2() {
    assert_eq!(can_edit(7, Some(8), "Hello"), false);
}

#[test]
fn case_3() {
    assert_eq!(can_edit(7, None, "Hello"), false);
}

#[test]
fn case_4() {
    assert_eq!(can_edit(7, Some(7), "  "), false);
}
