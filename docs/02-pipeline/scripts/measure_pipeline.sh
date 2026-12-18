#!/usr/bin/env bash
# usage: ./scripts/measure_pipeline.sh <N> <out.csv>
set -euo pipefail
RUNS=${1:-5}
OUT=${2:-docs/02-pipeline/data/out.csv}
echo "run,job,started_at,completed_at,duration_s" > "$OUT"
gh run list --workflow=ci.yml --limit "$RUNS" --json databaseId \
  | jq -r '.[].databaseId' | nl -w1 -s, \
  | while IFS=, read -r idx id; do
      gh run view "$id" --json jobs \
        | jq -r --arg idx "$idx" '.jobs[] |
            [$idx, .name, .startedAt, .completedAt] | @tsv' \
        | while IFS=$'\t' read -r run job start end; do
            dur=$(python3 -c "from datetime import datetime as d; \
              print(int((d.fromisoformat('$end'.replace('Z','+00:00')) - \
                         d.fromisoformat('$start'.replace('Z','+00:00'))).total_seconds()))")
            echo "$run,$job,$start,$end,$dur" >> "$OUT"
          done
    done