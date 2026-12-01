mod config;
mod auth;
mod models;
mod routes;
use laravel::Application;
use laravel::foundation::ApplicationBuilder;
pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_migrations(laravel::db::migrations!("database/migrations"))
        .with_routing(|routing, _| { routing.web(routes::web).api(routes::api).health("/up"); })
}
pub fn create() -> Application { configure().create() }
