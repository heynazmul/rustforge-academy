use laravel::auth::Authenticate;
use laravel::prelude::*;
use serde_json::{Value, json};
use crate::{auth::{ApiTokens, digest}, models::{User, LearnerSnapshot}};
pub fn web(route: &mut Router) {
    route.get("/", async || "RustForge local learner API");
}
pub fn api(route: &mut Router) {
    route.middleware(Authenticate::via::<ApiTokens>()).group(|route| {
        route.get("/snapshot", show);
        route.post("/snapshot", store);
    });
}
async fn owner(request: &Request) -> laravel::Result<String> {
    let Some(token) = request.bearer_token() else { return Err(laravel::abort_with(401, "Unauthorized")); };
    let Some(user) = User::query().filter(User::api_token.eq(digest(token))).first().await? else {
        return Err(laravel::abort_with(401, "Unauthorized"));
    };
    Ok(user.id.to_string())
}
pub async fn show(request: Request) -> laravel::Result<Json<Value>> {
    let key = owner(&request).await?;
    let row = LearnerSnapshot::query().filter(LearnerSnapshot::owner_key.eq(&key)).first().await?;
    let data = row.and_then(|r| serde_json::from_str::<Value>(&r.payload).ok());
    Ok(Json(json!({"data": data})))
}
#[laravel::input]
#[validate(anyone)]
struct SnapshotInput {
    #[validate(required)]
    payload: String,
}
pub async fn store(mut request: Request) -> laravel::Result<Json<Value>> {
    let key = owner(&request).await?;
    request.load_input().await?;
    let input = request.validate::<SnapshotInput>().await?;
    if input.payload.len() > 262144 || !serde_json::from_str::<Value>(&input.payload).is_ok_and(|x| x.is_object()) {
        return Err(laravel::abort_with(422, "Snapshot must be a JSON object under 256 KiB"));
    }
    if let Some(mut row) = LearnerSnapshot::query().filter(LearnerSnapshot::owner_key.eq(&key)).first().await? {
        row.update().payload(input.payload).await?;
    } else {
        LearnerSnapshot::create().owner_key(key).payload(input.payload).await?;
    }
    Ok(Json(json!({"saved":true})))
}
