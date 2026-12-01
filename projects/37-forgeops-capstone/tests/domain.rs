use rustforge_project::release_allowed;

#[test]
fn case_1() {
    assert_eq!(release_allowed(true,true,true,10), true);
}

#[test]
fn case_2() {
    assert_eq!(release_allowed(false,true,true,10), false);
}

#[test]
fn case_3() {
    assert_eq!(release_allowed(true,true,true,0), false);
}

#[test]
fn case_4() {
    assert_eq!(release_allowed(true,true,false,10), false);
}
