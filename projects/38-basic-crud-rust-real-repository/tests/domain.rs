use rustforge_project::api_status;

#[test]
fn case_1() {
    assert_eq!(api_status(false,"GET",true,true), 401);
}

#[test]
fn case_2() {
    assert_eq!(api_status(true,"POST",false,true), 201);
}

#[test]
fn case_3() {
    assert_eq!(api_status(true,"POST",false,false), 422);
}

#[test]
fn case_4() {
    assert_eq!(api_status(true,"GET",false,true), 404);
}

#[test]
fn case_5() {
    assert_eq!(api_status(true,"DELETE",true,true), 204);
}
