use rustforge_project::allowed_scheme;

#[test]
fn case_1() {
    assert_eq!(allowed_scheme("https"), true);
}

#[test]
fn case_2() {
    assert_eq!(allowed_scheme("http"), true);
}

#[test]
fn case_3() {
    assert_eq!(allowed_scheme("javascript"), false);
}
