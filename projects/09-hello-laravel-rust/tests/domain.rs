use rustforge_project::route_status;

#[test]
fn case_1() {
    assert_eq!(route_status("GET", "/greeting"), 200);
}

#[test]
fn case_2() {
    assert_eq!(route_status("POST", "/greeting"), 405);
}

#[test]
fn case_3() {
    assert_eq!(route_status("GET", "/missing"), 404);
}
