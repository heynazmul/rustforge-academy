use rustforge_project::retry_delay;

#[test]
fn case_1() {
    assert_eq!(retry_delay(0), 1);
}

#[test]
fn case_2() {
    assert_eq!(retry_delay(3), 8);
}

#[test]
fn case_3() {
    assert_eq!(retry_delay(40), 60);
}
