// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-38", async || format!("{:?}", crate::domain::api_status(false,"GET",true,true)));
}
