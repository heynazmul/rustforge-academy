use laravel::db::AnyTransaction;
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema().create("team_events", |table| {
        table.id();
        table.string("message");
        table.big_integer("workspace_id").index();
        table.timestamps();
    }).await
}
