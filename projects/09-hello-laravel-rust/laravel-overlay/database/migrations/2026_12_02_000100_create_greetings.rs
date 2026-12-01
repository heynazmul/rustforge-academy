use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("greetings", |table| {
        table.id();
        table.string("message");
        table.timestamps();
    }).await
}
