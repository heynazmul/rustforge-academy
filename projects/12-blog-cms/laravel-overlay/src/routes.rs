// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-12", async || format!("{:?}", crate::domain::can_edit(7, Some(7), "Hello")));
}
