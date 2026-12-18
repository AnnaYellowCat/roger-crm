#!/usr/bin/env bash
# usage: ./scripts/measure_pipeline.sh <N> <out.csv> [branch]
set -euo pipefail
RUNS=${1:-5}
OUT=${2:-docs/02-pipeline/data/out.csv}
BRANCH=${3:-perf/pipeline-optimization}

echo "run,job,started_at,completed_at,duration_s" > "$OUT"

gh run list --workflow=ci.yml --branch="$BRANCH" --limit "$RUNS" --json databaseId \
  | jq -r '.[].databaseId' \
  | nl -w1 -s$'\t' \
  | while IFS=$'\t' read -r idx id; do
      gh run view "$id" --json jobs \
        | jq -r --arg idx "$idx" '.jobs[] |
            [$idx, .name, .startedAt, .completedAt] | @tsv' \
        | while IFS=$'\t' read -r run job start end; do
            # очищаем имя job от запятых и пробелов, чтобы не ломать CSV
            job_clean=$(printf '%s' "$job" | tr ',' '_' | tr -d ' ')
            dur=$(python3 -c "from datetime import datetime as d; \
              print(int((d.fromisoformat('$end'.replace('Z','+00:00')) - \
                         d.fromisoformat('$start'.replace('Z','+00:00'))).total_seconds()))")
            echo "$run,$job_clean,$start,$end,$dur" >> "$OUT"
          done
    done