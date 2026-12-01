use rustforge_project::accept_event;

#[test]
fn case_1() {
    assert_eq!(accept_event(true, 1, 1, false), true);
}

#[test]
fn case_2() {
    assert_eq!(accept_event(true, 1, 1, true), false);
}

#[test]
fn case_3() {
    assert_eq!(accept_event(true, 1, 2, false), false);
}

#[test]
fn case_4() {
    assert_eq!(accept_event(false, 1, 1, false), false);
}
