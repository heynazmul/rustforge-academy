// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-18", async || format!("{:?}", crate::domain::can_change(&[2,7], 7, false)));
}
