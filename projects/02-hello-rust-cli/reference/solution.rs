pub fn greeting(name: &str) -> String {
    format!("Hello, {}!", if name.is_empty() { "world" } else { name })
}
