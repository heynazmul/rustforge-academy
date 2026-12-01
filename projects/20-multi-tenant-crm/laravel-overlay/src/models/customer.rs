use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Customer {
    pub id: i64,
    pub name: String,
    pub workspace_id: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
