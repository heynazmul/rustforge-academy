use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Conversation {
    pub id: i64,
    pub subject: String,
    pub workspace_id: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
