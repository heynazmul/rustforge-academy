// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-27", async || format!("{:?}", crate::domain::ideal_latency(300, 500)));
}
