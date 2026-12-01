// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-15", async || format!("{:?}", crate::domain::balance(&[5000,-1200,-300])));
}
