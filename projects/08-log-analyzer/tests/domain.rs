use rustforge_project::error_count;

#[test]
fn case_1() {
    assert_eq!(error_count("INFO ok\nERROR bad\nWARN slow\nERROR fail"), 2);
}

#[test]
fn case_2() {
    assert_eq!(error_count(""), 0);
}

#[test]
fn case_3() {
    assert_eq!(error_count("ERRORS 3\nINFO ok"), 0);
}
