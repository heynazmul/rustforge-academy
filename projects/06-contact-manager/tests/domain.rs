use rustforge_project::lookup;

#[test]
fn case_1() {
    assert_eq!(lookup(&[(1,"Ada"),(2,"Lin")], 2), Some(String::from("Lin")));
}

#[test]
fn case_2() {
    assert_eq!(lookup(&[(1,"Ada")], 9), None);
}

#[test]
fn case_3() {
    assert_eq!(lookup(&[], 1), None);
}
