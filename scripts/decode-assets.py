#!/usr/bin/env python3
"""Restore binary assets from their base64 text files.

The photo and the CV are stored in the repo as base64 text files so the
whole site can be pushed through text-only tooling. The CV is split into
numbered parts (cv_mikawi.pdf.part1.b64, cv_mikawi.pdf.part2.b64) so no
single file is too large to push; the parts are joined in order before
decoding. This script decodes every asset into place, then removes the
.b64 copies from the working tree (they stay in git). It is safe to run
twice.
"""
import base64
import pathlib
import re
import sys

ASSETS = pathlib.Path(__file__).resolve().parent.parent / "public" / "assets"
PART_RE = re.compile(r"^(?P<stem>.+)\.part(?P<num>\d+)\.b64$")

def main():
    decoded = 0
    # Split parts first: group by target stem, join in part order.
    groups = {}
    for path in sorted(ASSETS.glob("*.part*.b64")):
        m = PART_RE.match(path.name)
        if not m:
            continue
        groups.setdefault(m.group("stem"), []).append((int(m.group("num")), path))
    for stem, parts in groups.items():
        parts.sort()
        text = "".join(p.read_text() for _, p in parts)
        target = ASSETS / stem
        target.write_bytes(base64.b64decode(text.strip()))
        for _, p in parts:
            p.unlink()
        decoded += 1
        print(f"decoded {target.name} ({target.stat().st_size} bytes) from {len(parts)} parts")
    # Whole base64 files.
    for b64_path in sorted(ASSETS.glob("*.b64")):
        if ".part" in b64_path.name:
            continue
        target = b64_path.with_suffix("")
        data = base64.b64decode(b64_path.read_text().strip())
        target.write_bytes(data)
        b64_path.unlink()
        decoded += 1
        print(f"decoded {target.name} ({len(data)} bytes)")
    if decoded == 0:
        print("no .b64 assets to decode")
    return 0

if __name__ == "__main__":
    sys.exit(main())
