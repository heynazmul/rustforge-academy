use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Onboarding {
    pub id: i64,
    pub status: String,
    pub checkpoint: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
