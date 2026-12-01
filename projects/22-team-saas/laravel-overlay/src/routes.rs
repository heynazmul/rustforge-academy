// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-22", async || format!("{:?}", crate::domain::valid_invite(100, 200, false)));
}
