use laravel::testing::prelude::*;
#[laravel::test]
async fn snapshot_requires_auth(app: Application) {
    app.get("/api/snapshot").await.assert_unauthorized();
    app.post("/api/snapshot").json(json!({"payload":"{}"})).await.assert_unauthorized();
}
