use laravel::auth::{Authenticatable, RememberToken};
use laravel::hash::PasswordHash;
use laravel::model::model;
use laravel::time::Timestamp;
#[model]
#[derive(Authenticatable)]
pub struct User {
    pub id: i64,
    pub name: String,
    pub email: String,
    pub email_verified_at: Option<Timestamp>,
    #[serde(skip)] pub password: PasswordHash,
    #[serde(skip)] pub remember_token: Option<RememberToken>,
    #[serde(skip)] pub api_token: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
#[model]
pub struct LearnerSnapshot {
    pub id: i64,
    pub owner_key: String,
    pub payload: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
