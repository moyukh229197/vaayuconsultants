"""Hostinger forced SSH command. Install outside public_html with the admin key."""

import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import tempfile
import zipfile


SITE = Path.home() / "domains/vaayuconsultants.com/public_html"
STATE = Path(__file__).resolve().parent
LIMIT = 100 * 1024 * 1024
STATIC = {
    ".html", ".js", ".css", ".json", ".xml", ".txt", ".webmanifest",
    ".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".ico", ".avif",
    ".woff", ".woff2", ".ttf", ".pdf", ".mp4", ".webm", ".map", ".mjs",
}


def target(name):
    # Only regular static content, never server configuration or scripts.
    if not re.fullmatch(r"(?:[\w-][\w. -]*/)*[\w-][\w. -]*", name):
        sys.exit("Invalid site path")
    path = SITE / name
    if (path.suffix.lower() not in STATIC or path.resolve() != path
            or re.search(r"\.(php\w*|phtml|phar|cgi|shtml|pl|py)\.", name, re.I)):
        sys.exit("Unsupported file or symbolic link: " + name)
    return path


def publish(archive, stage):
    files = set()
    size = 0
    for item in archive.infolist():
        if item.is_dir():
            continue
        name = item.filename
        size += item.file_size
        if size > LIMIT or name in files:
            sys.exit("Oversized archive or duplicate file")
        if name == ".htaccess":
            if archive.read(item) != (SITE / name).read_bytes():
                sys.exit("Routing changes require an administrator")
            continue
        target(name)
        files.add(name)
        path = stage / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(archive.read(item))
        path.chmod(0o644)

    if "index.html" not in files or not (stage / "index.html").stat().st_size:
        sys.exit("Missing index.html")

    manifest = STATE / "published.json"
    previous = json.loads(manifest.read_text()) if manifest.exists() else {}
    # Retain one previous set of hashed bundles for already open browser tabs.
    old = set(previous.get("files", [])) - files
    keep = {name for name in old if name.startswith("assets/")}
    obsolete = (old | set(previous.get("keep", []))) - keep - files
    for name in sorted(files, key=lambda name: name == "index.html"):
        path = target(name)
        path.parent.mkdir(parents=True, exist_ok=True)
        os.replace(str(stage / name), str(path))
    for name in obsolete:
        path = target(name)
        if path.is_file():
            path.unlink()
    state = stage / ".manifest"
    state.write_text(json.dumps({"files": sorted(files), "keep": sorted(keep)}))
    os.replace(str(state), str(manifest))


if __name__ == "__main__":
    command = os.environ.get("SSH_ORIGINAL_COMMAND", "")
    if not re.fullmatch(r"publish [a-f0-9]{64}", command):
        sys.exit("Only a static website upload is allowed")
    os.umask(0o022)
    with tempfile.TemporaryDirectory(dir=str(STATE)) as tmp:
        data = sys.stdin.buffer.read(LIMIT + 1)
        if len(data) > LIMIT or hashlib.sha256(data).hexdigest() != command.split()[1]:
            sys.exit("Incomplete or invalid upload")
        bundle = Path(tmp) / ".upload.zip"
        bundle.write_bytes(data)
        with (STATE / "publish.lock").open("a") as lock, zipfile.ZipFile(str(bundle)) as archive:
            fcntl.flock(lock, fcntl.LOCK_EX)
            publish(archive, Path(tmp))
    print("Published vaayuconsultants.com")
