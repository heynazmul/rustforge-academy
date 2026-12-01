use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Post {
    pub id: i64,
    pub title: String,
    pub author_id: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
