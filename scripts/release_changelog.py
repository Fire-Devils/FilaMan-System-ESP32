#!/usr/bin/env python3
"""Turn the UNRELEASED block of changelog.json into a release version.

Usage: python3 scripts/release_changelog.py <version> [--file PATH] [--date YYYY-MM-DD]

The UNRELEASED block is renamed to the version (plus date) and a new empty
UNRELEASED block is put above it. The file is edited as text so the
formatting stays exactly as it is; the result is validated with
check_changelog.check() and written atomically.
"""
import argparse
import datetime
import json
import os
import re
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_changelog  # noqa: E402

VERSION_RE = re.compile(r"^\d+\.\d+\.\d+([-.][0-9A-Za-z.]+)?$")
EMPTY_BLOCK = [
    '    {',
    '      "version": "UNRELEASED",',
    '      "date": "",',
    '      "changes": {',
    '        "de": [],',
    '        "en": []',
    '      }',
    '    },',
]


def fail(msg):
    print("ERROR: " + msg, file=sys.stderr)
    return 1


def main():
    default = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                           "..", "changelog.json")
    ap = argparse.ArgumentParser(description="Release the UNRELEASED block of changelog.json.")
    ap.add_argument("version", help="new version, e.g. 4.2.3 or v4.2.3")
    ap.add_argument("--file", default=default, help="path to changelog.json")
    ap.add_argument("--date", default=None, help="YYYY-MM-DD (default: today, local time)")
    args = ap.parse_args()

    version = args.version.strip()
    if version[:1] in ("v", "V"):
        version = version[1:]
    if not VERSION_RE.match(version):
        return fail("invalid version %r (expected X.Y.Z)." % args.version)

    date = args.date if args.date is not None else datetime.date.today().isoformat()
    ok = bool(re.match(r"^\d{4}-\d{2}-\d{2}$", date))
    if ok:
        try:
            datetime.date.fromisoformat(date)
        except ValueError:
            ok = False
    if not ok:
        return fail("invalid date %r (expected real YYYY-MM-DD date)." % date)

    path = args.file
    try:
        with open(path, "rb") as f:
            raw = f.read()
        text = raw.decode("utf-8")
        data = json.loads(text)
    except OSError as e:
        return fail("cannot read %s: %s" % (path, e))
    except UnicodeDecodeError as e:
        return fail("%s is not valid UTF-8: %s" % (path, e))
    except (ValueError, RecursionError) as e:
        return fail("%s is not valid JSON: %s" % (path, e))

    versions = data.get("versions") if isinstance(data, dict) else None
    if not isinstance(versions, list) or not versions or not isinstance(versions[0], dict):
        return fail("%s has no valid 'versions' list." % path)

    exists = any(isinstance(b, dict) and b.get("version") == version for b in versions)
    first = versions[0]
    first_is_unreleased = first.get("version") == "UNRELEASED"
    changes = first.get("changes") if first_is_unreleased else None
    de = changes.get("de") if isinstance(changes, dict) else None
    en = changes.get("en") if isinstance(changes, dict) else None
    has_entries = bool(de) or bool(en)

    if exists:
        if has_entries:
            print("NOTE: version %s already exists in %s; UNRELEASED has entries and "
                  "stays untouched (file unchanged)." % (version, path))
        else:
            print("OK: version %s already exists in %s; nothing to do." % (version, path))
        return 0

    if not first_is_unreleased:
        return fail("first block of %s is not UNRELEASED." % path)
    if not isinstance(de, list) or not isinstance(en, list):
        return fail("UNRELEASED needs lists 'de' and 'en'.")
    if not has_entries:
        return fail("UNRELEASED is empty: add the changes for %s to changelog.json first "
                    "(de and en)." % version)
    if len(de) != len(en):
        return fail("UNRELEASED has %d de entries but %d en entries (must be equal)."
                    % (len(de), len(en)))

    # Text-level edit to keep the formatting.
    lines = text.split("\n")
    start = None
    for i, ln in enumerate(lines):
        if ln.strip() == '"version": "UNRELEASED",':
            start = i - 1
            break
    if start is None or lines[start] != "    {":
        return fail("cannot locate the UNRELEASED block in the expected format.")
    end = None
    for i in range(start + 1, len(lines)):
        if lines[i] == "    },":
            end = i
            break
    if end is None:
        return fail("cannot locate the end of the UNRELEASED block.")

    block = lines[start:end + 1]
    done = 0
    for i, ln in enumerate(block):
        if ln == '      "version": "UNRELEASED",':
            block[i] = '      "version": "%s",' % version
            done += 1
        elif ln == '      "date": "",':
            block[i] = '      "date": "%s",' % date
            done += 1
    if done != 2:
        return fail("UNRELEASED block does not have the expected version/date lines.")

    new_text = "\n".join(lines[:start] + EMPTY_BLOCK + block + lines[end + 1:])
    if not new_text.endswith("\n"):
        new_text += "\n"

    try:
        new_data = json.loads(new_text)
    except ValueError as e:
        return fail("internal error, result is not valid JSON: %s" % e)
    errors = check_changelog.check(new_data, version)
    if errors:
        print("ERROR: result would not pass check_changelog (file unchanged):", file=sys.stderr)
        for e in errors:
            print("  - " + e, file=sys.stderr)
        return 1

    directory = os.path.dirname(os.path.abspath(path))
    fd, tmp = tempfile.mkstemp(prefix=".changelog.", suffix=".tmp", dir=directory)
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(new_text.encode("utf-8"))
        try:
            os.chmod(tmp, os.stat(path).st_mode & 0o7777)
        except OSError:
            pass
        os.replace(tmp, path)
    except OSError as e:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        return fail("cannot write %s: %s" % (path, e))

    print("OK: UNRELEASED -> %s (%s), new empty UNRELEASED block added." % (version, date))
    return 0


if __name__ == "__main__":
    sys.exit(main())
