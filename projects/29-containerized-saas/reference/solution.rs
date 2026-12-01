pub fn ready(db: bool, migrations: bool) -> bool {
    db && migrations
}
