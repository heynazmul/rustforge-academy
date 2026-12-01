#!/usr/bin/env python3
"""Local trusted-code exercise runner. NOT a security sandbox."""
import argparse, json, pathlib, subprocess, tempfile, time, sys
def run(cmd, cwd, timeout):
    start=time.monotonic()
    with tempfile.TemporaryFile() as out, tempfile.TemporaryFile() as err:
        try:
            p=subprocess.run(cmd,cwd=cwd,stdout=out,stderr=err,timeout=timeout,check=False)
            code=p.returncode
        except subprocess.TimeoutExpired: code=124
        except FileNotFoundError: code=127; err.write(b"Tool not installed")
        def read(f):
            f.seek(0); return f.read(65536).decode("utf-8","replace")
        return {"exit_code":code,"stdout":read(out),"stderr":read(err),"command":cmd,"duration_ms":round((time.monotonic()-start)*1000)}
def main():
    p=argparse.ArgumentParser(description="Run only your own trusted Rust source locally")
    group=p.add_mutually_exclusive_group(required=True)
    group.add_argument("--file",type=pathlib.Path);group.add_argument("--project",type=pathlib.Path)
    p.add_argument("--report",type=pathlib.Path,default=pathlib.Path("result.json"))
    p.add_argument("--timeout",type=int,default=60);a=p.parse_args()
    if not 1<=a.timeout<=120:p.error("timeout must be 1..120 seconds")
    if a.project:
        project=a.project.resolve()
        if not (project/"Cargo.toml").is_file():p.error("choose a project with Cargo.toml")
        report=run(["cargo","test","--manifest-path",str(project/"Cargo.toml")],str(project),a.timeout)
        a.report.write_text(json.dumps(report,indent=2),encoding="utf-8")
        print(json.dumps(report,indent=2));return 0 if report["exit_code"]==0 else 1
    src=a.file.resolve()
    if not src.is_file() or src.suffix!=".rs":p.error("choose an existing Rust file")
    with tempfile.TemporaryDirectory(prefix="rustforge-") as tmp:
        binary=str(pathlib.Path(tmp)/("exercise.exe" if sys.platform=="win32" else "exercise"))
        report=run(["rustc","--edition=2021","--test",str(src),"-o",binary],str(src.parent),a.timeout)
        if report["exit_code"]==0:
            report=run([binary,"--test-threads=1"],tmp,a.timeout)
    a.report.write_text(json.dumps(report,indent=2),encoding="utf-8")
    print(json.dumps(report,indent=2));return 0 if report["exit_code"]==0 else 1
if __name__=="__main__":sys.exit(main())
