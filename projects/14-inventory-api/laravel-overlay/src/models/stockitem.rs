use laravel::model::model;
use laravel::time::Timestamp;
#[model]
pub struct StockItem {
    pub id: i64,
    pub sku: String,
    pub stock: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
