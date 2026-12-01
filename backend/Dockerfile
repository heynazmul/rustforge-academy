# Local development image. Framework and image build must be verified locally.
FROM rust:1.100.1-bookworm
WORKDIR /app
RUN useradd --create-home --uid 10001 forge
COPY --chown=forge:forge . .
RUN chown forge:forge /app
USER forge
RUN cargo build
EXPOSE 8000
CMD ["cargo","run","--","serve","--host","0.0.0.0","--port","8000"]
