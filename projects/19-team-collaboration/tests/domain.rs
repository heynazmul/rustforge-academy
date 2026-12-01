use rustforge_project::channel_allowed;

#[test]
fn case_1() {
    assert_eq!(channel_allowed(Some(3), 3), true);
}

#[test]
fn case_2() {
    assert_eq!(channel_allowed(Some(3), 4), false);
}

#[test]
fn case_3() {
    assert_eq!(channel_allowed(None, 3), false);
}
