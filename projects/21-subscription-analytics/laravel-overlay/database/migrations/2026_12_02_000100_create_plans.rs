use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("plans", |table| {
        table.id();
        table.string("name");
        table.big_integer("quota");
        table.timestamps();
    }).await
}
