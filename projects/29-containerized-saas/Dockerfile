FROM rust:1.99-bookworm AS builder
WORKDIR /app
COPY Cargo.toml ./
COPY src ./src
RUN cargo build --release
FROM debian:bookworm-slim
RUN useradd --uid 10001 --create-home forge
COPY --from=builder /app/target/release/rustforge-project /usr/local/bin/project
USER forge
ENTRYPOINT ["/usr/local/bin/project"]
