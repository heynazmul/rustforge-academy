use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("stock_items", |table| {
        table.id();
        table.string("sku");
        table.big_integer("stock").default(0);
        table.timestamps();
    }).await
}
