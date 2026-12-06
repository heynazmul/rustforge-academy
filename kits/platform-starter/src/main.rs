use std::env;
use std::io::{self, BufRead, BufReader, Read, Write};
use std::net::{SocketAddr, TcpListener, TcpStream};
use std::time::{Duration, Instant};

const MAX_REQUEST_LINE: u64 = 1024;
const IO_TIMEOUT: Duration = Duration::from_secs(2);

#[derive(Debug, PartialEq, Eq)]
struct Reply {
    code: u16,
    reason: &'static str,
    body: &'static str,
}

const ALIVE: Reply = Reply { code: 200, reason: "OK", body: "{\"status\":\"alive\"}" };
const READY: Reply = Reply { code: 200, reason: "OK", body: "{\"status\":\"ready\"}" };
const NOT_READY: Reply = Reply { code: 503, reason: "Service Unavailable", body: "{\"status\":\"not_ready\"}" };
const MISSING: Reply = Reply { code: 404, reason: "Not Found", body: "{\"error\":\"not_found\"}" };
const METHOD: Reply = Reply { code: 405, reason: "Method Not Allowed", body: "{\"error\":\"use_get\"}" };
const INVALID: Reply = Reply { code: 400, reason: "Bad Request", body: "{\"error\":\"bad_request\"}" };

fn route(line: &str, ready: bool) -> Reply {
    let mut fields = line.split_ascii_whitespace();
    match (fields.next(), fields.next(), fields.next(), fields.next()) {
        (Some(method), Some(path), Some(version), None) if matches!(version, "HTTP/1.0" | "HTTP/1.1") && path.starts_with('/') => {
            if method != "GET" {
                return METHOD;
            }
            match path {
                "/healthz" => ALIVE,
                "/readyz" if ready => READY,
                "/readyz" => NOT_READY,
                _ => MISSING,
            }
        }
        _ => INVALID,
    }
}

fn encode(reply: &Reply) -> String {
    let allow = if reply.code == 405 { "Allow: GET\r\n" } else { "" };
    format!(
        "HTTP/1.1 {} {}\r\nContent-Type: application/json; charset=utf-8\r\nContent-Length: {}\r\nConnection: close\r\n{}\r\n{}",
        reply.code, reply.reason, reply.body.len(), allow, reply.body
    )
}

// Deliberately minimal HTTP teaching example. Not a general-purpose HTTP server.
fn handle(mut stream: TcpStream, ready: bool) -> io::Result<()> {
    stream.set_read_timeout(Some(IO_TIMEOUT))?;
    stream.set_write_timeout(Some(IO_TIMEOUT))?;
    let start = Instant::now();
    let mut line = Vec::new();
    BufReader::new(&stream).take(MAX_REQUEST_LINE).read_until(b'\n', &mut line)?;
    let reply = match std::str::from_utf8(&line) {
        Ok(s) if s.ends_with('\n') => route(s, ready),
        _ => INVALID,
    };
    stream.write_all(encode(&reply).as_bytes())?;
    eprintln!("status={} elapsed_ms={}", reply.code, start.elapsed().as_millis());
    Ok(())
}

fn main() -> io::Result<()> {
    let bind = env::var("BIND").unwrap_or_else(|_| "127.0.0.1:8080".into());
    let bind: SocketAddr = bind.parse().map_err(|e| io::Error::new(io::ErrorKind::InvalidInput, e))?;
    let ready = env::var("READY").as_deref() != Ok("0");
    let server = TcpListener::bind(bind)?;
    eprintln!("local teaching lab listening on {} ready={}", server.local_addr()?, ready);
    for connection in server.incoming() {
        match connection {
            Ok(stream) => { if let Err(error) = handle(stream, ready) { eprintln!("connection_error={error}"); } }
            Err(error) => eprintln!("accept_error={error}"),
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn alive_even_if_not_ready() { assert_eq!(route("GET /healthz HTTP/1.1", false), ALIVE); }
    #[test] fn ready_is_ok() { assert_eq!(route("GET /readyz HTTP/1.1", true), READY); }
    #[test] fn not_ready_is_503() { assert_eq!(route("GET /readyz HTTP/1.1", false), NOT_READY); }
    #[test] fn unknown_path_is_404() { assert_eq!(route("GET /missing HTTP/1.1", true), MISSING); }
    #[test] fn post_is_405() { assert_eq!(route("POST /healthz HTTP/1.1", true), METHOD); }
    #[test] fn malformed_request_is_400() { assert_eq!(route("GET /healthz", true), INVALID); }
    #[test] fn response_declares_body_length_and_includes_body() {
        let wire = encode(&READY);
        assert!(wire.contains(&format!("Content-Length: {}\r\n", READY.body.len())));
        assert!(wire.ends_with(READY.body));
        assert!(encode(&METHOD).contains("Allow: GET\r\n"));
    }
}
