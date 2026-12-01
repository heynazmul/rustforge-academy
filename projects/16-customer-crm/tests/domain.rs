use rustforge_project::page_offset;

#[test]
fn case_1() {
    assert_eq!(page_offset(1, 20), Some(0));
}

#[test]
fn case_2() {
    assert_eq!(page_offset(2, 20), Some(20));
}

#[test]
fn case_3() {
    assert_eq!(page_offset(0, 20), None);
}

#[test]
fn case_4() {
    assert_eq!(page_offset(u64::MAX, 20), None);
}
