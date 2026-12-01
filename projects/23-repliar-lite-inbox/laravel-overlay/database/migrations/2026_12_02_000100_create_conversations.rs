use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("conversations", |table| {
        table.id();
        table.string("subject");
        table.big_integer("workspace_id").index();
        table.timestamps();
    }).await
}
