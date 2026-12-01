use rustforge_project::ideal_latency;

#[test]
fn case_1() {
    assert_eq!(ideal_latency(300, 500), 500);
}

#[test]
fn case_2() {
    assert_eq!(ideal_latency(200, 200), 200);
}

#[test]
fn case_3() {
    assert_eq!(ideal_latency(0, 80), 80);
}
