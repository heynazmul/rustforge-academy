use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Project {
    pub id: i64,
    pub title: String,
    pub archived: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
