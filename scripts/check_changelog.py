#!/usr/bin/env python3
"""Validate changelog.json for a release.

Usage: python3 scripts/check_changelog.py <tag or version> [--file PATH]
"""
import argparse
import datetime
import json
import os
import re
import sys

MAX_BYTES = 256 * 1024
ALLOWED_TYPES = ("feature", "fix", "improvement", "change", "breaking",
                 "security", "removed", "warning")
LANGS = ("de", "en")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def check(data, wanted):
    errors = []
    if not isinstance(data, dict):
        return ["Top level must be an object with key 'versions'."]
    versions = data.get("versions")
    if not isinstance(versions, list) or not versions:
        return ["'versions' must be a non-empty list."]

    seen = set()
    found = False
    for i, block in enumerate(versions):
        where = "versions[%d]" % i
        if not isinstance(block, dict):
            errors.append("%s: must be an object." % where)
            continue
        ver = block.get("version")
        if not isinstance(ver, str) or ver == "":
            errors.append("%s: 'version' must be a non-empty string." % where)
            ver = None
        else:
            where = "version %s" % ver
            if ver.startswith(("v", "V")):
                errors.append("%s: version must not start with 'v'." % where)
            if ver in seen:
                errors.append("%s: duplicate version." % where)
            seen.add(ver)
            if ver == wanted:
                found = True
        unreleased = ver == "UNRELEASED"
        if unreleased and i != 0:
            errors.append("%s: UNRELEASED is only allowed as the first block." % where)

        date = block.get("date")
        if not isinstance(date, str):
            errors.append("%s: 'date' must be a string." % where)
        elif unreleased:
            if date != "":
                errors.append("%s: date of UNRELEASED must be empty." % where)
        else:
            ok = bool(DATE_RE.match(date))
            if ok:
                try:
                    datetime.date.fromisoformat(date)
                except ValueError:
                    ok = False
            if not ok:
                errors.append("%s: date %r is not a real YYYY-MM-DD date." % (where, date))

        changes = block.get("changes")
        if not isinstance(changes, dict):
            errors.append("%s: 'changes' must be an object with 'de' and 'en'." % where)
            continue
        counts = {}
        for lang in LANGS:
            lst = changes.get(lang)
            if lst is None:
                errors.append("%s: language '%s' is missing." % (where, lang))
                continue
            if not isinstance(lst, list):
                errors.append("%s/%s: must be a list." % (where, lang))
                continue
            counts[lang] = len(lst)
            if not lst and not unreleased:
                errors.append("%s/%s: list must not be empty." % (where, lang))
            for j, entry in enumerate(lst):
                ew = "%s/%s[%d]" % (where, lang, j)
                if not isinstance(entry, dict):
                    errors.append("%s: entry must be an object." % ew)
                    continue
                t = entry.get("type")
                if not isinstance(t, str) or t not in ALLOWED_TYPES:
                    errors.append("%s: type %r not allowed (allowed: %s)."
                                  % (ew, t, ", ".join(ALLOWED_TYPES)))
                text = entry.get("text")
                if not isinstance(text, str) or not text.strip():
                    errors.append("%s: 'text' must be a non-empty string." % ew)
        if len(counts) == 2 and counts["de"] != counts["en"]:
            errors.append("%s: de has %d entries, en has %d (must be equal)."
                          % (where, counts["de"], counts["en"]))

    if not found:
        errors.append("No entry for version %s in changelog.json." % wanted)
    return errors


def main():
    default = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                           "..", "changelog.json")
    ap = argparse.ArgumentParser(description="Check changelog.json for a release.")
    ap.add_argument("version", help="tag or version, e.g. v4.2.2 or 4.2.2")
    ap.add_argument("--file", default=default, help="path to changelog.json")
    args = ap.parse_args()

    wanted = args.version.strip()
    if wanted[:1] in ("v", "V"):
        wanted = wanted[1:]
    if wanted == "" or wanted == "UNRELEASED":
        print("ERROR: version must be a real release version, not %r." % args.version,
              file=sys.stderr)
        return 1

    path = args.file
    try:
        size = os.path.getsize(path)
        if size > MAX_BYTES:
            print("ERROR: %s is %d bytes, limit is %d." % (path, size, MAX_BYTES),
                  file=sys.stderr)
            return 1
        with open(path, "rb") as f:
            raw = f.read(MAX_BYTES + 1)
    except OSError as e:
        print("ERROR: cannot read %s: %s" % (path, e), file=sys.stderr)
        return 1
    if len(raw) > MAX_BYTES:
        print("ERROR: %s exceeds %d bytes." % (path, MAX_BYTES), file=sys.stderr)
        return 1
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError as e:
        print("ERROR: %s is not valid UTF-8: %s" % (path, e), file=sys.stderr)
        return 1
    try:
        data = json.loads(text)
    except (ValueError, RecursionError) as e:
        print("ERROR: %s is not valid JSON: %s" % (path, e), file=sys.stderr)
        return 1

    errors = check(data, wanted)
    if errors:
        print("changelog.json check failed (%d problem(s)):" % len(errors), file=sys.stderr)
        for e in errors:
            print("  - " + e, file=sys.stderr)
        return 1
    print("OK: changelog.json has a valid entry for %s." % wanted)
    return 0


if __name__ == "__main__":
    sys.exit(main())
