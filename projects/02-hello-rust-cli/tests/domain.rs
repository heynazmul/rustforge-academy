use rustforge_project::greeting;

#[test]
fn case_1() {
    assert_eq!(greeting("Rust"), "Hello, Rust!");
}

#[test]
fn case_2() {
    assert_eq!(greeting(""), "Hello, world!");
}

#[test]
fn case_3() {
    assert_eq!(greeting("বাংলা"), "Hello, বাংলা!");
}
