pub fn parse_task(line: &str) -> Result<bool, &'static str> {
    let (status, title) = line.split_once('|').ok_or("missing separator")?; if title.trim().is_empty() { return Err("empty title"); } match status { "done" => Ok(true), "open" => Ok(false), _ => Err("invalid status") }
}
