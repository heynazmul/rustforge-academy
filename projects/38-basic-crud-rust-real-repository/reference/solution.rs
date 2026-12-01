pub fn api_status(authenticated: bool, method: &str, exists: bool, valid: bool) -> u16 {
    if !authenticated { return 401; } match method { "POST" => if valid {201} else {422}, "GET" => if exists {200} else {404}, "PUT" | "PATCH" => if !exists {404} else if valid {200} else {422}, "DELETE" => if exists {204} else {404}, _ => 405 }
}
