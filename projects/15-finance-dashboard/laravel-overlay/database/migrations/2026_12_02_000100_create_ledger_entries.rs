use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("ledger_entries", |table| {
        table.id();
        table.string("description");
        table.big_integer("amount_cents");
        table.timestamps();
    }).await
}
