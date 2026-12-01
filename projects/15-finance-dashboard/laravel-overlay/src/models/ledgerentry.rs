use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct LedgerEntry {
    pub id: i64,
    pub description: String,
    pub amount_cents: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
