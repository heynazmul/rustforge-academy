use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Notification {
    pub id: i64,
    pub body: String,
    pub recipient_id: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
