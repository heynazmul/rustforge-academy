pub fn can_edit(author: u64, actor: Option<u64>, title: &str) -> bool {
    actor == Some(author) && !title.trim().is_empty()
}
