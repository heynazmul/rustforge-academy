use rustforge_project::error_count;
fn main() {
    println!("{:?}", error_count("INFO ok\nERROR bad\nWARN slow\nERROR fail"));
}
