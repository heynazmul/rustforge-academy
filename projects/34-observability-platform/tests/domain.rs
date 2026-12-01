use rustforge_project::slo_met;

#[test]
fn case_1() {
    assert_eq!(slo_met(1000,1,9990), true);
}

#[test]
fn case_2() {
    assert_eq!(slo_met(1000,2,9990), false);
}

#[test]
fn case_3() {
    assert_eq!(slo_met(0,0,9990), false);
}
