use rustforge_project::parse_task;

#[test]
fn case_1() {
    assert_eq!(parse_task("done|Learn"), Ok(true));
}

#[test]
fn case_2() {
    assert_eq!(parse_task("open|Build"), Ok(false));
}

#[test]
fn case_3() {
    assert_eq!(parse_task("bad"), Err("missing separator"));
}
