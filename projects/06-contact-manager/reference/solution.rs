pub fn lookup(contacts: &[(u32, &str)], id: u32) -> Option<String> {
    contacts.iter().find(|(key, _)| *key == id).map(|(_, name)| (*name).to_owned())
}
