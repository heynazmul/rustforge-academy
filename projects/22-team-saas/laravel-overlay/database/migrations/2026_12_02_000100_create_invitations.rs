use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("invitations", |table| {
        table.id();
        table.string("label");
        table.big_integer("workspace_id").index();
        table.timestamps();
    }).await
}
