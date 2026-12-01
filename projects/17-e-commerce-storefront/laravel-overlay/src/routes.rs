// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-17", async || format!("{:?}", crate::domain::cart_total(1200, 3)));
}
