// Adapt into scaffold; add `mod domain;` in the crate root.
use laravel::prelude::*;
pub fn web(route: &mut Router) {
    route.get("/learning/project-26", async || format!("{:?}", crate::domain::unread_count(&[false,true,false])));
}
