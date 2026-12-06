# RustForge Academy V4
Open index.html through a local HTTP server, or use https://rustforge-academy.vercel.app. For offline local serving: python3 -m http.server 8080. Monaco and Google fonts need network; fallback works without them.
## Local trusted exercises
Export a project ZIP. For the standalone Rust exercises, it includes main-with-tests.rs. From this workspace, run python3 runner/rustforge_runner.py --file /path/to/main-with-tests.rs --report result.json, then import the report in the app. Requires rustc installed. Framework exercises must use their actual version-matched project and cargo tests. No server-side code execution.
## Candidate local backend
Install Rust/toolchain and native build prerequisites from https://laravel.com/rust/docs/installation. cd backend; copy .env.example to .env; run cargo check, cargo test, cargo run -- key:generate, cargo run -- migrate, cargo run -- api:token learner@example.com, cargo run -- serve. Review generated lockfile and test before deploying. On Windows use Copy-Item. For Compose, create backend/.env, generate an app key locally, review Dockerfile and run docker compose up --build; migrate via docker compose exec backend cargo run -- migrate. The backend is not compiler verified. API is local-only; see STATUS.md and THREAT_MODEL.md. Reference patterns were studied from MrPunyapal/basic-crud-rust, MIT, revision c29b14137472d7b712656cb000eb372be5be8a21. See https://github.com/MrPunyapal/basic-crud-rust/blob/c29b14137472d7b712656cb000eb372be5be8a21/LICENSE.md.

## V5 fast learning
Each projects/NN-slug/ directory is a real dependency-free Cargo domain kata (implement src/lib.rs, run cargo test). reference/solution.rs is separate. Copy it into src/lib.rs to verify reference solutions locally. Optional laravel-overlay is a scaffold adaptation, not a complete independent Laravel application. Use `python3 runner/rustforge_runner.py --project projects/03-cli-calculator --report result.json`. Browser assertions are output-prediction checks, not compiler execution. The 152 micro-lessons and comparisons are in curriculum.js and each project LESSONS.md.

## V6
Run `node tests/v6-regression.cjs` from repository root. Optional hint lock unlocks on local run/test report import or manual override. Feynman reflection saves locally after 60 seconds.

## Starter-kit workshop
Visit `/starter-kits.html`. Two eight-step tracks build TaskFlow: verified React kit and Vue migration guide. Teaching components and full guide are in `tutorials/starter-kits/`. Existing project IDs unchanged.

## Start from Zero
Visit `/zero/index.html` for the 27-lesson Bangla-first beginner track. It adds browser Rust exercises, explicit Rust Playground execution, hints, recall, local progress/review and 12 local checkpoints across HTTP, Laravel Rust and platform engineering. Existing workshop and project IDs are unchanged. In-browser exercises need an internet connection to the Rust Playground. No custom online compiler or cloud database is involved. Never paste secrets into the editor.

Verify lesson reference solutions and exercise starter behavior with `node tests/zero-curriculum.cjs` (requires stable rustc on PATH). The docs-only HTTP/Laravel labs are self-checked on the learner's computer; a verified Rust exercise does not prove the Laravel workshop builds.

## Study planner and platform practice kit

Open `/plan/index.html` to pick a short session, resume from the first unfinished lesson, revisit due recall, or filter the 21 official references. Notes and pace are local to the browser and notes can be downloaded. The eight-stage path links every existing lesson and lists practical evidence for each stage.

`kits/platform-starter` is a dependency-free, loopback-only-by-default Rust teaching service. Run `cargo test --locked` there. Compare `/healthz` and `/readyz` with `READY=0`. This is not the full Laravel TaskFlow application or a production HTTP server. The download contains the source and setup guide only.

### Guided practice in Bengali

All 27 lessons pair an everyday worked example with a short prediction, immediate feedback, three scaffolded practice steps, and the original recall quiz. The prediction is optional and saved in the same browser; Run/Check and existing course completion rules are unchanged. Run `node tests/guided-coach.cjs` to verify lesson coverage.

### Theory and primary references

Each lesson has a concise Bengali explanation, an expandable “how it works / common mistake” note, and a primary reference with the part worth reading. Work in order: read the concept, predict the example, change one thing, check the result, then recall. Run `node tests/theory-sources.cjs` to verify coverage and source URLs.

On Vercel, the Workspace ZIP link redirects to the public repository’s current source archive. This keeps the legacy classroom download working on Git-triggered deployments. The separate Platform Starter ZIP remains a bundled download.

### Bengali and English editions

Use the language switch on the lesson and study-plan pages. Either edition can be opened with `?lang=bn` or `?lang=en`, before any lesson hash. The selected language is remembered on this browser. Both editions share the same lesson IDs, Rust code, expected output, quiz keys, notes, predictions, and progress. The legacy workshops are unchanged. Verify full translation coverage with `node tests/bilingual-course.cjs`.
