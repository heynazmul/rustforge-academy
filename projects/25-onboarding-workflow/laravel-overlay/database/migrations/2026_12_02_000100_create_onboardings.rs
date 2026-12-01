use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("onboardings", |table| {
        table.id();
        table.string("status");
        table.big_integer("checkpoint").default(0);
        table.timestamps();
    }).await
}
