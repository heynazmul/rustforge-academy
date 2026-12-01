use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct MediaJob {
    pub id: i64,
    pub status: String,
    pub attempts: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
