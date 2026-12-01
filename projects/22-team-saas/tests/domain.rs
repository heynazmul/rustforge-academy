use rustforge_project::valid_invite;

#[test]
fn case_1() {
    assert_eq!(valid_invite(100, 200, false), true);
}

#[test]
fn case_2() {
    assert_eq!(valid_invite(200, 200, false), false);
}

#[test]
fn case_3() {
    assert_eq!(valid_invite(100, 200, true), false);
}
