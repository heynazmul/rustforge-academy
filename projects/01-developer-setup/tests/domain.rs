use rustforge_project::toolchain_ready;

#[test]
fn case_1() {
    assert_eq!(toolchain_ready(true, true, true), true);
}

#[test]
fn case_2() {
    assert_eq!(toolchain_ready(true, false, true), false);
}

#[test]
fn case_3() {
    assert_eq!(toolchain_ready(true, true, false), false);
}
