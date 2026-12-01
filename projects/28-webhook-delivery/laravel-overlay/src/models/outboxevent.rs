use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct OutboxEvent {
    pub id: i64,
    pub event_key: String,
    pub attempts: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
