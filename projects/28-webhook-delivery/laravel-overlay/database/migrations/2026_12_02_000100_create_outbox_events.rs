use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("outbox_events", |table| {
        table.id();
        table.string("event_key");
        table.big_integer("attempts").default(0);
        table.timestamps();
    }).await
}
