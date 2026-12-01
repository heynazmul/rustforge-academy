use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Profile {
    pub id: i64,
    pub display_name: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
