use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("profiles", |table| {
        table.id();
        table.string("display_name");
        table.timestamps();
    }).await
}
