use rustforge_project::next_step;

#[test]
fn case_1() {
    assert_eq!(next_step(0), Some(1));
}

#[test]
fn case_2() {
    assert_eq!(next_step(2), Some(3));
}

#[test]
fn case_3() {
    assert_eq!(next_step(3), None);
}
