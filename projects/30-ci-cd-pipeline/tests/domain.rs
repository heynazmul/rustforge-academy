use rustforge_project::can_release;

#[test]
fn case_1() {
    assert_eq!(can_release(true,true,true,true), true);
}

#[test]
fn case_2() {
    assert_eq!(can_release(true,true,false,true), false);
}

#[test]
fn case_3() {
    assert_eq!(can_release(true,true,true,false), false);
}
