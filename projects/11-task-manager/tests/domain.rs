use rustforge_project::completed_count;

#[test]
fn case_1() {
    assert_eq!(completed_count(&[true,false,true]), 2);
}

#[test]
fn case_2() {
    assert_eq!(completed_count(&[false,false]), 0);
}

#[test]
fn case_3() {
    assert_eq!(completed_count(&[]), 0);
}
