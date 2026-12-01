pub fn can_release(fmt: bool, lint: bool, tests: bool, build: bool) -> bool {
    fmt && lint && tests && build
}
