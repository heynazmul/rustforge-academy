use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Greeting {
    pub id: i64,
    pub message: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
