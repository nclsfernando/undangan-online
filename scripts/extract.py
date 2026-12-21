#!/usr/bin/env python3
import argparse
from pathlib import Path, PurePosixPath

def main():
    parser = argparse.ArgumentParser(description="Extract === FILE: path === bundles safely.")
    parser.add_argument("bundle", help="Bundle file, or - for stdin")
    parser.add_argument("--out", default=".", help="Output directory")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    import sys
    content = sys.stdin.read() if args.bundle == "-" else Path(args.bundle).read_text(encoding="utf-8")
    root = Path(args.out).resolve()
    current = None
    chunks = {}
    for line in content.splitlines(keepends=True):
        if line.startswith("=== FILE: ") and line.rstrip().endswith(" ==="):
            name = line[len("=== FILE: "):-len(" ===")].strip()
            rel = PurePosixPath(name)
            if rel.is_absolute() or ".." in rel.parts or not rel.parts:
                raise SystemExit(f"Rejected unsafe path: {name}")
            current = str(rel)
            chunks.setdefault(current, [])
        elif current is not None:
            chunks[current].append(line)

    if not chunks:
        raise SystemExit("No file entries found.")
    for name, lines in chunks.items():
        dest = (root / name).resolve()
        if root not in dest.parents:
            raise SystemExit(f"Rejected path outside output directory: {name}")
        if dest.exists() and not args.force:
            print(f"SKIP exists: {name} (use --force to overwrite)")
            continue
        print(f"{'WOULD WRITE' if args.dry_run else 'WRITE'}: {name}")
        if not args.dry_run:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text("".join(lines), encoding="utf-8")

if __name__ == "__main__":
    main()
