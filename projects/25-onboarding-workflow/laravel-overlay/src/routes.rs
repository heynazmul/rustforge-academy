// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-25", async || format!("{:?}", crate::domain::next_step(0)));
}
