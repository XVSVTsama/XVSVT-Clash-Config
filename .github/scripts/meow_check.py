#!/usr/bin/env python3
"""Download one meow platform binary, run `meow -t`, keep the log."""

import argparse
import json
import os
import shutil
import subprocess
import sys
import tarfile
import urllib.request
import zipfile
from pathlib import Path

API = "https://api.github.com/repos/meow-rs/meow-rs/releases?per_page=30"
UA = "meow-check"


def api_get(url, token):
    headers = {"Accept": "application/vnd.github+json", "User-Agent": UA}
    if token:
        headers["Authorization"] = "Bearer " + token
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.load(resp)


def releases(token):
    items = [r for r in api_get(API, token) if not r.get("draft")]
    items.sort(key=lambda r: r.get("published_at") or "", reverse=True)
    return items


def find_release_asset(items, suffix):
    for release in items:
        for asset in release.get("assets", []):
            if asset["name"].endswith(suffix):
                return release, asset
    return None, None


def download(asset, token, dest):
    headers = {"Accept": "application/octet-stream", "User-Agent": UA}
    if token:
        headers["Authorization"] = "Bearer " + token
    req = urllib.request.Request(asset["browser_download_url"], headers=headers)
    with urllib.request.urlopen(req, timeout=180) as resp, open(dest, "wb") as fh:
        shutil.copyfileobj(resp, fh)


def extract(path, outdir):
    if path.name.endswith(".zip"):
        with zipfile.ZipFile(path) as zf:
            zf.extractall(outdir)
    else:
        with tarfile.open(path, "r:gz") as tf:
            tf.extractall(outdir)
    for pattern in ("meow.exe", "meow"):
        for found in outdir.rglob(pattern):
            if found.is_file():
                return found
    raise SystemExit("meow binary not found in archive")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--target", required=True)
    parser.add_argument("--suffix", required=True)
    parser.add_argument("--qemu", default=os.environ.get("MEOW_QEMU", ""))
    parser.add_argument("--config", required=True)
    parser.add_argument("--timeout", type=int, default=300)
    args = parser.parse_args()

    token = os.environ.get("GITHUB_TOKEN", "")
    items = releases(token)
    release, asset = find_release_asset(items, args.suffix)
    if not asset:
        print("::error::No asset ending with %s in the latest %d releases" % (args.suffix, len(items)))
        return 1

    work = Path("meow-download")
    if work.exists():
        shutil.rmtree(work)
    work.mkdir()
    archive_path = work / asset["name"]
    download(asset, token, archive_path)
    binary = extract(archive_path, work)
    if not os.access(binary, os.X_OK):
        os.chmod(binary, 0o755)

    config_abs = str(Path(args.config).resolve())
    cmd = ([args.qemu] if args.qemu else []) + [
        str(binary.resolve()), "-t", "-d", str(Path(".").resolve()), "-f", config_abs,
    ]
    print("target: %s" % args.target)
    print("release: %s" % release["tag_name"])
    print("asset: %s" % asset["name"])
    print("command: %s" % " ".join(cmd))

    log_path = Path("meow-test.log")
    output = ""
    with log_path.open("w", encoding="utf-8") as log:
        log.write("target: %s\nrelease: %s\nasset: %s\ncommand: %s\n\n" % (
            args.target, release["tag_name"], asset["name"], " ".join(cmd)))
        proc = subprocess.Popen(
            cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
            text=True, encoding="utf-8", errors="replace",
        )
        try:
            output, _ = proc.communicate(timeout=args.timeout)
            status = proc.returncode
        except subprocess.TimeoutExpired:
            proc.kill()
            output, _ = proc.communicate()
            status = 124
            output = (output or "") + "\n[meow-check] killed after %ss\n" % args.timeout
        log.write(output or "")
        print(output or "")

    verdict_dir = Path("verdict")
    verdict_dir.mkdir(exist_ok=True)
    verdict = "pass" if status == 0 else ("timeout" if status == 124 else "fail")
    (verdict_dir / ("%s.txt" % args.target)).write_text(verdict + "\n", encoding="utf-8")

    if status != 0:
        for line in (output or "").splitlines():
            if "error" in line.lower():
                print(line)
    return 0 if status == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
