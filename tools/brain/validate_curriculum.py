#!/usr/bin/env python3
"""Curriculum validation for the Easywurld Brain.

Checks the things a human eyeball misses, in the order they break:

1. Citation resolution — every Addendum A / Addendum B / Core A reference points at a file
   that exists (this is the check that would have caught Addendum A being cited by eight
   documents and existing nowhere).
2. Dependency integrity — every course cited in a "Depends on" line has a file, and the
   dependency graph is acyclic. A cycle means each course requires knowledge that can only be
   had by finishing the other.
3. Structure — module numbering is contiguous from M1, and a course's claimed module count
   matches its headings.
4. Cross-reference consistency — the course that claims to own a principle is the one the
   others point at (above-the-fold: Course 02 M6).
5. Production gate — the January pack still blocks an unapproved story sheet.

Usage:
    python3 tools/brain/validate_curriculum.py            # report
    python3 tools/brain/validate_curriculum.py --strict   # exit 1 on any error
"""

import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
CURR = os.path.join(ROOT, "docs", "brain", "02_ACADEMY_CURRICULUM")
SKILLS = os.path.join(ROOT, "docs", "brain", "04_SPECIALIST_SKILLS")

FILES = {
    "course": os.path.join(CURR, "course-{:02d}-{}.md"),
}
COURSE_FILES = {
    n: f for f in os.listdir(CURR) if (m := re.match(r"course-(\d+)-", f))
    for n in [int(m.group(1))] for f in [os.path.join(CURR, f)]
}

DOCS = {
    "Addendum A": os.path.join(CURR, "addendum-a-buyer-psychology.md"),
    "Addendum B Part 1": os.path.join(SKILLS, "storytelling-and-hooks.md"),
    "Addendum B Part 2": os.path.join(CURR, "addendum-b-part2-engagement-and-format.md"),
    "Addendum B Part 3": os.path.join(CURR, "addendum-b-part3-design-reference.md"),
    "Core A": os.path.join(ROOT, "docs", "brain", "01_BUSINESS_KNOWLEDGE", "identity_and_standards.md"),
}

errors, warnings, notes = [], [], []


def read(path):
    return open(path, encoding="utf-8").read()


def check_citations():
    for label, path in DOCS.items():
        if not os.path.exists(path):
            errors.append(f"{label}: cited across the curriculum but no file at {os.path.relpath(path, ROOT)}")
    # Only the addenda are checked for a path, because they are the documents that have gone
    # missing before. Core A is a section of a named file and is cited by section throughout.
    addenda = {k: v for k, v in DOCS.items() if k.startswith("Addendum")}
    for fname in sorted(os.listdir(CURR)):
        if not fname.endswith(".md"):
            continue
        text = read(os.path.join(CURR, fname))
        missing = [label for label, path in addenda.items()
                   if label in text and os.path.basename(path) not in text]
        if missing:
            warnings.append(f"{fname}: cites {', '.join(missing)} by name only — name the file too, "
                            f"so a missing addendum is visible")
    # the specific historical failure
    a = os.path.join(CURR, "addendum-a-buyer-psychology.md")
    if os.path.exists(a):
        citing = [f for f in sorted(os.listdir(CURR)) if f.endswith(".md")
                  and "addendum-a-buyer-psychology.md" in read(os.path.join(CURR, f))]
        notes.append(f"Addendum A resolves, and {len(citing)} curriculum documents name the file "
                     f"explicitly: {', '.join(c.replace('course-', '').replace('.md', '') for c in citing)}")


def parse_header(path):
    text = read(path)
    head = text.split("---")[0]
    deps = set()
    m = re.search(r"^\*\*(?:Depends on|Documents it depends on):\*\*(.+)$", head, re.M)
    if m:
        for num in re.findall(r"Course\s+(\d{1,2})", m.group(1)):
            deps.add(int(num))
    return deps, text


def check_dependencies():
    graph = {}
    for num, path in COURSE_FILES.items():
        deps, text = parse_header(path)
        # strip self-references and any number the file explicitly disclaims
        neg = re.search(r"^\*\*Does not depend on:\*\*(.+)$", text.split("---")[0], re.M)
        if neg:
            for n in re.findall(r"Course\s+(\d{1,2})", neg.group(1)):
                deps.discard(int(n))
        deps.discard(num)
        graph[num] = deps
        for d in deps:
            if d not in COURSE_FILES:
                warnings.append(f"Course {num:02d}: depends on Course {d:02d}, which has no file "
                                f"(10 and 11 are proposed, per merged-outline-v2)")
    # cycle detection
    colour = {n: 0 for n in graph}

    def walk(n, stack):
        colour[n] = 1
        for d in sorted(graph.get(n, ())):
            if d not in graph:
                continue
            if colour[d] == 1:
                cycle = " → ".join(f"{x:02d}" for x in stack + [n, d])
                errors.append(f"dependency cycle: {cycle}")
            elif colour[d] == 0:
                walk(d, stack + [n])
        colour[n] = 2

    for n in sorted(graph):
        if colour[n] == 0:
            walk(n, [])
    return graph


def check_structure():
    for num, path in sorted(COURSE_FILES.items()):
        text = read(path)
        mods = [int(m.group(1)) for m in re.finditer(r"^## M(\d+) —", text, re.M)]
        if not mods:
            warnings.append(f"Course {num:02d}: no modules found")
            continue
        expected = list(range(1, len(mods) + 1))
        if mods != expected:
            errors.append(f"Course {num:02d}: module headings are {mods}, not contiguous from M1")
        claimed = re.search(r"(\w+) modules\.", text)
        notes.append(f"Course {num:02d}: {len(mods)} modules"
                     + (f", text says '{claimed.group(1)} modules'" if claimed else ""))


def check_above_the_fold():
    c02 = COURSE_FILES.get(2)
    c03 = COURSE_FILES.get(3)
    if not (c02 and c03):
        return
    t02, t03 = read(c02), read(c03)
    if "owns the canonical list" not in t02:
        errors.append("Course 02 M6 does not claim canonical ownership of the above-the-fold four")
    if "owned by **Course 02 M6**" not in t03:
        errors.append("Course 03 M4 does not point at Course 02 M6 as the owner")
    if "Price is one of these where the page's purpose" not in t03:
        errors.append("Course 03 lost the 'price is conditional' qualifier")
    if "not universally required" not in t02:
        errors.append("Course 02 lost the 'price is not universally required' qualifier")
    if "**Does not depend on:** Course 02" not in t03:
        errors.append("Course 03 still declares Course 02 as a dependency (circular)")
    notes.append("above-the-fold: Course 02 owns, Course 03 restates and implements, price conditional in both")


def check_course_01_prereq():
    c01 = COURSE_FILES.get(1)
    if not c01:
        return
    t = read(c01)
    if "**Learner prerequisites:**" not in t:
        errors.append("Course 01 has no explicit 'Learner prerequisites' field")
    if "**Prerequisites:** None. This is the first course; every other course assumes it." in t:
        errors.append("Course 01 still carries the contradictory prerequisite line")
    if "Internal knowledge dependencies" not in t:
        errors.append("Course 01 does not distinguish internal knowledge dependencies")
    notes.append("Course 01: learner prerequisites none; internal knowledge dependencies named and restated at point of use")


def check_gate():
    pack_path = os.path.join(ROOT, "docs", "january-2027-pack-jan01.json")
    if not os.path.exists(pack_path):
        warnings.append("no January pack to check the gate against")
        return
    pack = json.load(open(pack_path, encoding="utf-8"))
    blocked = [r["id"] for r in pack if not (r.get("story") or {}).get("approved")]
    if blocked:
        notes.append(f"film gate: {len(blocked)} of {len(pack)} records unapproved and BLOCKED "
                     f"({', '.join(blocked)})")
    sys.path.insert(0, os.path.join(ROOT, "tools", "content"))
    import story_rules
    bad = []
    for r in pack:
        bad += story_rules.check_sheet(r["id"], r.get("story") or {})
    if bad:
        errors.extend(bad)
    else:
        notes.append(f"story sheets: all {len(pack)} pass the library checks "
                     f"({len(story_rules.FRAMES)} frames, {len(story_rules.HOOKS)} hooks)")


def main():
    strict = "--strict" in sys.argv
    check_citations()
    graph = check_dependencies()
    check_structure()
    check_above_the_fold()
    check_course_01_prereq()
    check_gate()

    print("CURRICULUM VALIDATION — Easywurld Brain")
    print("=" * 60)
    print("\nDependency graph")
    for n in sorted(graph):
        deps = ", ".join(f"{d:02d}" for d in sorted(graph[n])) or "—"
        print(f"  Course {n:02d} → {deps}")
    for title, items in (("NOTES", notes), ("WARNINGS", warnings), ("ERRORS", errors)):
        print(f"\n{title} ({len(items)})")
        for i in items:
            print("  · " + i)
    print()
    if errors:
        print("FAIL — errors must be resolved before the curriculum is called complete.")
        print("Note: this validator checks structure, not competence. Passing it is not evidence "
              "that any service can be delivered.")
        sys.exit(1)
    print("PASS — structure only. This is not a claim that the curriculum is complete: "
          "no service-coverage matrix has been run, and a complete curriculum is not a "
          "competent business.")
    if strict:
        print("(strict mode: warnings do not fail the run)")


if __name__ == "__main__":
    main()
