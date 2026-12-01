use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Plan {
    pub id: i64,
    pub name: String,
    pub quota: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
