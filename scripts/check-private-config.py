"""Reject tracked or newly introduced live environment files, including ZIPs."""
import io
import json
import pathlib
import re
import stat
import subprocess
import sys
import zipfile

LIMIT = 64 * 1024 * 1024
MAX_ENTRIES = 10000
MAX_DEPTH = 2
findings = set()

def git(*args):
    return subprocess.check_output(["git", *args])

def forbidden(path):
    name = pathlib.PurePosixPath(path).name.lower()
    return name != ".env.example" and (name == ".env" or name.startswith(".env.") or name.endswith(".env"))

def report(path, reason):
    findings.add((path, reason))

def inspect_zip(payload, label, depth=0):
    if depth >= MAX_DEPTH or len(payload) > LIMIT:
        report(label, "archive depth/size exceeds checked limit")
        return
    try:
        with zipfile.ZipFile(io.BytesIO(payload)) as archive:
            entries = archive.infolist()
            if len(entries) > MAX_ENTRIES or sum(i.file_size for i in entries) > LIMIT:
                report(label, "archive entry/expanded-size exceeds checked limit")
                return
            for info in entries:
                name = info.filename
                p = pathlib.PurePosixPath(name)
                item = label + "!" + name
                if p.is_absolute() or ".." in p.parts or "\\" in name or stat.S_ISLNK(info.external_attr >> 16) or info.flag_bits & 1:
                    report(item, "unsafe or encrypted archive entry")
                    continue
                if info.is_dir():
                    continue
                if forbidden(name):
                    report(item, "live environment configuration")
                if name.lower().endswith(".zip"):
                    if info.file_size > LIMIT:
                        report(item, "archive size exceeds checked limit")
                    else:
                        inspect_zip(archive.read(info), item, depth + 1)
    except (zipfile.BadZipFile, RuntimeError, OSError, ValueError):
        report(label, "archive could not be inspected")

def inspect_tree():
    for raw in git("ls-files", "-z").split(b"\0"):
        if not raw:
            continue
        path = raw.decode("utf-8", errors="surrogateescape")
        if forbidden(path):
            report(path, "live environment configuration")
        if path.lower().endswith(".zip"):
            p = pathlib.Path(path)
            if p.is_symlink() or not p.is_file() or p.stat().st_size > LIMIT:
                report(path, "archive unavailable or exceeds checked limit")
            else:
                inspect_zip(p.read_bytes(), path)

def inspect_history(base):
    if not re.fullmatch(r"[a-f0-9]{40}", base):
        raise SystemExit("Invalid history base.")
    commits = git("rev-list", "--max-count=251", base + "..HEAD").decode().splitlines()
    if len(commits) > 250:
        raise SystemExit("History scope exceeds 250 commits; split or review before merging.")
    for sha in commits:
        paths = git("diff-tree", "--root", "-m", "--no-commit-id", "--name-only", "--no-renames", "--diff-filter=ACMR", "-r", "-z", sha)
        for raw in paths.split(b"\0"):
            if not raw:
                continue
            path = raw.decode("utf-8", errors="surrogateescape")
            label = f"{sha[:12]}:{path}"
            if forbidden(path):
                report(label, "introduced live environment configuration")
            if path.lower().endswith(".zip"):
                spec = f"{sha}:{path}"
                size = int(git("cat-file", "-s", spec))
                if size > LIMIT:
                    report(label, "archive size exceeds checked limit")
                else:
                    inspect_zip(git("show", spec), label)

inspect_tree()
if len(sys.argv) == 2 and sys.argv[1]:
    inspect_history(sys.argv[1])
elif len(sys.argv) != 1:
    raise SystemExit("Usage: check-private-config.py [base_sha]")
for path, reason in sorted(findings):
    print(json.dumps({"path": path, "reason": reason}, ensure_ascii=True))
if findings:
    raise SystemExit(f"Rejected {len(findings)} path(s); no credential values displayed.")
print("Environment filename and ZIP policy passed.")
