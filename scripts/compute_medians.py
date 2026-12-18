#!/usr/bin/env python3
import csv, statistics, sys
from collections import defaultdict
path = sys.argv[1] if len(sys.argv) > 1 else "docs/02-pipeline/data/baseline.csv"
durs = defaultdict(list)
with open(path) as f:
    for row in csv.DictReader(f):
        durs[row["job"]].append(int(row["duration_s"]))
print("| Job | Медиана, с |")
print("|---|---|")
for job, vals in sorted(durs.items()):
    print(f"| {job} | {statistics.median(vals):.0f} |")