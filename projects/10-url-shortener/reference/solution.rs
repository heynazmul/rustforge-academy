pub fn allowed_scheme(scheme: &str) -> bool {
    matches!(scheme, "http" | "https")
}
