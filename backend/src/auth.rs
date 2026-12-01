use laravel::auth::RequestGuard;
use laravel::console::command;
use laravel::http::Request;
use sha2::{Digest, Sha256};
use uuid::Uuid;
use crate::models::User;
#[laravel::container::singleton]
pub struct ApiTokens;
pub fn digest(token: &str) -> String { format!("{:x}", Sha256::digest(token.as_bytes())) }
impl RequestGuard for ApiTokens {
    type User = User;
    async fn user(&self, request: &Request) -> laravel::Result<Option<User>> {
        let Some(token) = request.bearer_token().filter(|v| v.len() <= 128) else { return Ok(None); };
        User::query().filter(User::api_token.eq(digest(token))).first().await
    }
}
#[command("api:token", about = "Issue a local learner bearer token")]
async fn issue(email: String) -> laravel::Result<()> {
    let email = email.trim().to_ascii_lowercase();
    if email.len() > 254 || !email.contains('@') || email.chars().any(char::is_whitespace) {
        return Err(laravel::abort_with(422, "Invalid email"));
    }
    let token = format!("{}{}", Uuid::new_v4().simple(), Uuid::new_v4().simple());
    let key = digest(&token);
    if let Some(mut user) = User::query().filter(User::email.eq(&email)).first().await? {
        user.update().api_token(key).await?;
    } else {
        User::create().name(&email).email(email).password(Uuid::new_v4().to_string()).api_token(key).await?;
    }
    println!("{token}");
    Ok(())
}
