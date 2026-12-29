#!/usr/bin/env python3
"""Turn docs/january-2027-topics-5x.md into a CSV a scheduler can import.

The markdown table in §3 is the single source; this script only reshapes it.
Run after any edit to the table:  python3 tools/content/topics_5x_to_csv.py
"""

import csv
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
SRC = os.path.join(ROOT, "docs", "january-2027-topics-5x.md")
DST = os.path.join(ROOT, "docs", "january-2027-topics-5x.csv")

FIELDS = ["n", "date", "day", "slot", "time", "tag", "topic", "format"]
NUM = re.compile(r"^\d+$")


def rows():
    with open(SRC, encoding="utf-8") as fh:
        for line in fh:
            if not line.startswith("|"):
                continue
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) != 8 or not NUM.match(cells[0]):
                continue
            yield cells


def main():
    data = list(rows())
    if len(data) != 155:
        raise SystemExit(f"expected 155 rows, found {len(data)}")
    times = {"1": "07:30", "2": "10:00", "3": "13:00", "4": "16:30", "5": "20:00"}
    for cells in data:
        if times[cells[3]] != cells[4]:
            raise SystemExit(f"slot/time mismatch on row {cells[0]}: {cells[3]} / {cells[4]}")
    with open(DST, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(FIELDS)
        w.writerows(data)
    print(f"{os.path.relpath(DST, ROOT)}  {len(data)} rows")


if __name__ == "__main__":
    main()
