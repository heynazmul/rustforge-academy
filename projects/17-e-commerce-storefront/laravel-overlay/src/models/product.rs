use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct Product {
    pub id: i64,
    pub name: String,
    pub price_cents: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
