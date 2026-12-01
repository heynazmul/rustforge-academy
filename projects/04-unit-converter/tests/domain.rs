use rustforge_project::fahrenheit;

#[test]
fn case_1() {
    assert_eq!(fahrenheit(0.0), 32.0);
}

#[test]
fn case_2() {
    assert_eq!(fahrenheit(100.0), 212.0);
}

#[test]
fn case_3() {
    assert_eq!(fahrenheit(-40.0), -40.0);
}
