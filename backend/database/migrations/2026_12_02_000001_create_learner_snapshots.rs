use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("learner_snapshots", |table| {
        table.id(); table.string("owner_key").length(32).unique();
        table.text("payload"); table.timestamps();
    }).await
}
