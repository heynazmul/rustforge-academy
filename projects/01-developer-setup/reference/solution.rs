pub fn toolchain_ready(rust: bool, cargo: bool, git: bool) -> bool {
    rust && cargo && git
}
