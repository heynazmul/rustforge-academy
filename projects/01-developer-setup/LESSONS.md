## 1. Toolchain ও compiler
Rustup toolchain নির্বাচন করে। rustc --version, cargo --version এবং git --version চালিয়ে log রাখো। PHP-তে php/composer আলাদা; Cargo compiler ও package workflow একসঙ্গে পরিচালনা করে।

Use rustup and record rustc, Cargo and Git versions. Cargo coordinates compiler and dependency workflows.

## 2. Cargo package
cargo new দিয়ে binary package বানাও। Cargo.toml-এ package name/edition; src/main.rs entrypoint। প্রথমে cargo check, তারপর cargo run চালাও।

Create a binary package; inspect Cargo.toml and src/main.rs. Run cargo check, then cargo run.

## 3. Reproducibility
একটি tool অনুপস্থিত হলে setup-ready বলবে না। Boolean preflight দিয়ে সব prerequisite যাচাই করো; lockfile commit করো।

Check every prerequisite; commit the generated lockfile for an application.

## 4. Verification
তিনটি tool present, Cargo absent এবং Git absent—তিন case লিখে cargo test চালাও। Compiler failure-এর প্রথম diagnostic পড়ো।

Test complete and incomplete toolchains; read the first compiler diagnostic.