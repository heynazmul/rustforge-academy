pub fn route_status(method: &str, path: &str) -> u16 {
    if path != "/greeting" { 404 } else if method == "GET" { 200 } else { 405 }
}
