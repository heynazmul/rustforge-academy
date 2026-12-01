use rustforge_project::can_provision;

#[test]
fn case_1() {
    assert_eq!(can_provision(Some(5),5,true), true);
}

#[test]
fn case_2() {
    assert_eq!(can_provision(Some(2),5,true), false);
}

#[test]
fn case_3() {
    assert_eq!(can_provision(Some(5),5,false), false);
}
