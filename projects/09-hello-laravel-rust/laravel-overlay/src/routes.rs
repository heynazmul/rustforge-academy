// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-9", async || format!("{:?}", crate::domain::route_status("GET", "/greeting")));
}
