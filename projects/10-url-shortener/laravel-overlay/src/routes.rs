// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-10", async || format!("{:?}", crate::domain::allowed_scheme("https")));
}
