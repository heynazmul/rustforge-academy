use rustforge_project::should_retry;
fn main() {
    println!("{:?}", should_retry(1, 3, true));
}
