#!/usr/bin/env python3
import argparse
from pathlib import Path

SKIP_DIRS = {".git", "node_modules", ".venv", "venv", "dist", "build", "__pycache__"}
SKIP_NAMES = {".env", ".env.local", ".env.production"}
MAX_BYTES = 200 * 1024

def main():
    parser = argparse.ArgumentParser(description="Bundle text source files.")
    parser.add_argument("paths", nargs="+")
    parser.add_argument("--out", default="bundle.txt")
    args = parser.parse_args()
    output = Path(args.out).resolve()
    files = []
    for raw in args.paths:
        root = Path(raw)
        if not root.exists():
            print(f"SKIP missing: {root}")
            continue
        candidates = [root] if root.is_file() else root.rglob("*")
        for path in candidates:
            if not path.is_file() or path.resolve() == output:
                continue
            if any(part in SKIP_DIRS for part in path.parts) or path.name in SKIP_NAMES:
                continue
            if path.name.endswith((".lock", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".pdf", ".zip")):
                continue
            try:
                if path.stat().st_size > MAX_BYTES:
                    continue
                text = path.read_text(encoding="utf-8")
            except (UnicodeDecodeError, OSError):
                continue
            files.append((path.as_posix(), text))
    with output.open("w", encoding="utf-8") as handle:
        for name, content in files:
            handle.write(f"=== FILE: {name} ===\n{content}\n")
    print(f"Bundled {len(files)} files into {output}")

if __name__ == "__main__":
    main()
