use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("media_jobs", |table| {
        table.id();
        table.string("status");
        table.big_integer("attempts").default(0);
        table.timestamps();
    }).await
}
