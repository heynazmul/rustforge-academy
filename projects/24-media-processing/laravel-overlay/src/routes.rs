// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-24", async || format!("{:?}", crate::domain::should_retry(1, 3, true)));
}
