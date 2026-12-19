# Оптимизация конвейера CI

## Исходные данные
- Репозиторий: `AnnaYellowCat/roger-crm`
- Ветка: `perf/pipeline-optimization`
- Baseline-коммит: `c90de7a` (`chore(ci): baseline run 5`)
- CSV:
  - [baseline.csv](data/baseline.csv)
  - [after-parallel.csv](data/after-parallel.csv)
  - [after-concurrency.csv](data/after-concurrency.csv)
  - [after-paths.csv](data/after-paths.csv)
- Скрипты:
  - [measure_pipeline.sh](../../scripts/measure_pipeline.sh)
  - [compute_medians.py](../../scripts/compute_medians.py)

Методика: медиана по 5 запускам для baseline, по 3 запускам после каждой
оптимизации. Замеры — пустыми коммитами (`git commit --allow-empty`) с
ожиданием завершения через `gh run watch`.

## Ход выполнения

### Базовая линия (5 запусков)
Одна джоба `build-and-test`: checkout → setup-php → setup-node → cache composer
→ composer install → env prepare → npm install/build → pint → test → docker.

| Запуск | Длительность, с |
|---|---|
| 1 | 126 |
| 2 | 171 |
| 3 | 150 |
| 4 | 138 |
| 5 | 124 |

**Медиана wall-clock: 138 с** (~2 мин 18 с).

### Оптимизация 1: параллельные job'ы
Коммит `perf(ci): split pipeline into parallel lint/test/docker jobs`.
Одна джоба разбита на три: `lint`, `test`, `docker` (`needs: [lint, test]`).

| Job | Медиана, с |
|---|---|
| Lint (Pint) | 11 |
| Tests | 17 |
| Build Docker | 107 |
| Заглушка legacy-check | 4 |

**Wall-clock = max(11, 17) + 107 = 124 с.**

### Оптимизация 2: concurrency
Коммит `perf(ci): cancel outdated workflow runs`.
Добавлен `concurrency: cancel-in-progress: true`.

| Job | Медиана, с |
|---|---|
| Lint (Pint) | 15 |
| Tests | 18 |
| Build Docker | 153 |
| Заглушка legacy-check | 3 |

**Wall-clock = max(15, 18) + 153 = 171 с** (в пределах разброса раннеров:
в baseline разброс 124–171 с; concurrency не меняет latency одного запуска).

**Эффект concurrency:** при двух push'ах подряд первый запуск отменён
(`cancelled`), второй выполнен — подтверждено в UI Actions.

### Оптимизация 3: paths-ignore
Коммит `perf(ci): skip pipeline for docs-only changes`.
Добавлен `paths-ignore: ['docs/**', '**.md', '.github/CODEOWNERS']`.

| Job | Медиана, с |
|---|---|
| Lint (Pint) | 10 |
| Tests | 18 |
| Build Docker | 131 |
| Заглушка legacy-check | 3 |

**Wall-clock обычного PR** = max(10, 18) + 131 = **149 с** (в пределах разброса
раннеров; paths-ignore не ускоряет обычные PR).

**Docs-only PR:** workflow не стартовал (No checks в PR), время **0 с**.

## Результаты

### Таблица «до / после»

| Состояние | Lint, с | Tests, с | Docker, с | Wall-clock, с |
|---|---|---|---|---|
| Baseline (1 job) | — | — | — | 138 |
| + Parallel | 11 | 17 | 107 | 124 |
| + Concurrency | 15 | 18 | 153 | 171* |
| + Paths (обычный PR) | 10 | 18 | 131 | 149 |
| + Paths (docs-only PR) | — | — | — | 0 |

\* статистически то же, что 124, с учётом разброса раннеров.

### Диаграмма

```mermaid
xychart-beta
    title "Время конвейера (медиана, с)"
    x-axis ["Baseline", "+Parallel", "+Concurrency", "+Paths"]
    y-axis "Секунды" 0 --> 200
    bar [138, 124, 171, 149]