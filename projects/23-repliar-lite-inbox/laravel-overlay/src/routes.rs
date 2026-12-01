// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-23", async || format!("{:?}", crate::domain::accept_event(true, 1, 1, false)));
}
