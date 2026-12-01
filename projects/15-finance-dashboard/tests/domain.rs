use rustforge_project::balance;

#[test]
fn case_1() {
    assert_eq!(balance(&[5000,-1200,-300]), Some(3500));
}

#[test]
fn case_2() {
    assert_eq!(balance(&[]), Some(0));
}

#[test]
fn case_3() {
    assert_eq!(balance(&[i64::MAX,1]), None);
}
