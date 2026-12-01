use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("projects", |table| {
        table.id();
        table.string("title");
        table.boolean("archived").default(false);
        table.timestamps();
    }).await
}
