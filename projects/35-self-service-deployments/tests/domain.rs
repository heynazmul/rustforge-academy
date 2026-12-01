use rustforge_project::template_valid;

#[test]
fn case_1() {
    assert_eq!(template_valid("team-a",true,true), true);
}

#[test]
fn case_2() {
    assert_eq!(template_valid( " ",true,true), false);
}

#[test]
fn case_3() {
    assert_eq!(template_valid("team-a",true,false), false);
}
