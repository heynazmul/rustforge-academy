// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-11", async || format!("{:?}", crate::domain::completed_count(&[true,false,true])));
}
