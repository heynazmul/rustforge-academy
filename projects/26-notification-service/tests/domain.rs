use rustforge_project::unread_count;

#[test]
fn case_1() {
    assert_eq!(unread_count(&[false,true,false]), 2);
}

#[test]
fn case_2() {
    assert_eq!(unread_count(&[true,true]), 0);
}

#[test]
fn case_3() {
    assert_eq!(unread_count(&[]), 0);
}
