use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("notifications", |table| {
        table.id();
        table.string("body");
        table.big_integer("recipient_id").index();
        table.timestamps();
    }).await
}
