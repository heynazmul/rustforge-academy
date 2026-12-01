use rustforge_project::desired_replicas;

#[test]
fn case_1() {
    assert_eq!(desired_replicas(250,100,10), Some(3));
}

#[test]
fn case_2() {
    assert_eq!(desired_replicas(1000,100,4), Some(4));
}

#[test]
fn case_3() {
    assert_eq!(desired_replicas(100,0,4), None);
}
