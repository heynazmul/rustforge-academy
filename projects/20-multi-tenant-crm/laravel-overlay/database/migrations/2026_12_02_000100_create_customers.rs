use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("customers", |table| {
        table.id();
        table.string("name");
        table.big_integer("workspace_id").index();
        table.timestamps();
    }).await
}
