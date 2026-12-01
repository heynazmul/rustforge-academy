use rustforge_project::tenant_access;

#[test]
fn case_1() {
    assert_eq!(tenant_access(Some(10), 10), true);
}

#[test]
fn case_2() {
    assert_eq!(tenant_access(Some(10), 11), false);
}

#[test]
fn case_3() {
    assert_eq!(tenant_access(None, 10), false);
}
