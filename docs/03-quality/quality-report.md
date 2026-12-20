# Отчёт о качестве кода (Quality Report)

- **Проект:** Roger CRM (`AnnaYellowCat / roger-crm`)
- **Дата:** 2026-12-21
- **Тип репозитория:** Public
- **Инструменты:** SonarCloud, PHPUnit 12 + PCOV, Infection, Lizard, jscpd, Semgrep, Laravel Pint.

---

## 1. Размер кодовой базы

| Метрика | Значение | Источник |
|---|---:|---|
| Строк кода (Lines of code) | **~11 000 (11k)** | SonarCloud Overview |
| Файлов, проанализированных на дублирование | **91** (4 формата: PHP, TS/TSX, JSON, Dockerfile) | jscpd |
| Файлов, проверенных Semgrep в PR | **27** (изменённые файлы) | Semgrep CI |

---

## 2. Сложность кода (цикломатическая, Lizard)

| Метрика | Значение | Порог | Статус |
|---|---:|---:|---|
| Функций с CCN > 10 | **11** | 0 | ⚠️ превышение |
| Максимальная сложность (TSX) | **32 CCN** (`CottageBooking`) | ≤ 10 | ⚠️ |
| Максимальная сложность (PHP) | **23 CCN** (`BookingController::store`) | ≤ 10 | ⚠️ |
| Средняя сложность | ~4–5 CCN по проекту (оценка по распределению Lizard) | — | — |

### Функции, превысившие порог CCN ≤ 10 (Lizard)

| Файл | Функция | CCN | NLOC |
|---|---|---:|---:|
| `src/app/Http/Controllers/BookingController.php:89` | `store` | 23 | 136 |
| `src/app/Http/Controllers/BookingController.php:365` | `getOccupiedPoolPeriods` | 11 | 103 |
| `src/app/Http/Controllers/MapController.php:48` | `update` | 13 | 41 |
| `src/resources/js/wayfinder/index.ts:30` | `queryParams` | 17 | 46 |
| `.../CottageBooking/CottageBooking.tsx:70` | `(anonymous)` | 12 | 39 |
| `.../CottageBooking/CottageBooking.tsx:323` | `handleSubmit` | 11 | 52 |
| `.../CottageBooking/CottageBooking.tsx:20` | `CottageBooking` | **32** | 204 |
| `.../GazeboBooking/GazeboBooking.tsx:20` | `GazeboBooking` | **30** | 194 |
| `.../PoolBooking/PoolBooking.tsx:20` | `PoolBooking` | **29** | 176 |
| `.../BuildingForm/BuildingForm.tsx:13` | `(anonymous)` | 11 | 15 |
| `src/resources/js/pages/BookingsPage.tsx:154` | `(anonymous)` | 20 | 103 |

В CI шаг Lizard обёрнут в `continue-on-error: true`, при превышении выводится предупреждение `::warning title=Complexity exceeded`.

---

## 3. Дублирование кода

| Метрика | Значение | Порог | Статус |
|---|---:|---:|---|
| Дублирование по SonarCloud (Overall code) | **8.5 %** | ≤ 3 % (New Code) | ⚠️ превышение |
| Дублирование по jscpd | **6.6 %** (774 строки, 38 точных клонов) | ≤ 3 % | ⚠️ превышение |
| Затронуто файлов | 91 (4 формата) | — | — |

jscpd завершается с ошибкой порога, но шаг настроен как warn-only: `::warning title=Duplication exceeded::Code duplication is above 3%.`

Основные источники дублей: однотипные styled-components и повторяющиеся блоки расчёта/валидации в `CottageBooking`, `GazeboBooking`, `PoolBooking`, а также общие фрагменты в `BookingsPage` и `MapSidebar`.

---

## 4. Покрытие тестами

| Метрика | Значение | Цель | Статус |
|---|---:|---:|---|
| Покрытие строк (CI, бизнес-логика) | **81.8 %** | ≥ 70 % / ≥ 80 % (New Code) | ✅ цель достигнута |
| Тестов PHPUnit | **51** (302 assertions) | — | ✅ |
| Драйвер покрытия | PCOV 1.0.12 | — | ✅ |
| Покрытие на SonarCloud (Overall) | No data to display yet / Not computed | требует анализа default-ветки | ℹ️ |
| Quality Gate в PR #19 | **Passed** | — | ✅ |

> На странице Overview SonarCloud отображается `No data to display yet` и `Quality gate status: Not computed`, так как обзор строится по последнему анализу основной ветки / требует полного анализа после merge PR, тогда как на самом PR #19 SonarCloud Code Analysis прошёл со статусом **Quality Gate passed**.

---

## 5. Замечания по категориям (Overall code)

| Категория / инструмент | Кол-во | Рейтинг / Критичность | Детали |
|---|---:|---|---|
| **SonarCloud — всего Issues** | **124** | Open, Confirmed | — |
| SonarCloud — Security Issues | **15** | **Security Rating D** | High: 80 % (12), Medium: 13 % (2), Low: 7 % (1) |
| SonarCloud — Reliability Issues | **26** | **Reliability Rating C** | Medium: 96 % (25), Low: 4 % (1) |
| SonarCloud — Maintainability / Code Smells | **83** | Minor / Major | вычислено как остаток от 124 |
| SonarCloud — Analysis warnings | **1** | Warning | — |
| Semgrep (`p/security-audit`, `p/php`, 249 правил) | **0** | — | 27 файлов, 0 findings |
| Lizard (CCN > 10) | **11** | Warning | см. раздел 2 |
| jscpd (> 3 %) | **38 клонов / 6.6 %** | Warning | см. раздел 3 |
| ESLint (`complexity`) | — | Skipped | конфиг ESLint не найден |
| Laravel Pint (`--test`) | **0** | — | стиль соблюдён |

---

## 6. Мутационное тестирование (Infection)

Модуль: модели `app/Models` (`Booking.php`, `Building.php`, `Seat.php`, `Transaction.php`, `User.php`).

### Сводка по всем файлам

| Метрика | Значение |
|---|---:|
| Всего мутантов (Total) | **229** |
| Killed (убито) | **132** |
| Survived (выжило) | **79** |
| Timeout | **18** |
| No coverage | 0 |
| Ignored | 0 |
| Detected | 150 |
| Undetected | 79 |
| **Mutation Score Indicator (MSI)** | **65.50 %** |

### Разбивка по файлам

| Файл | MSI (Of total / Of covered) | Killed | Survived | Timeout | Total |
|---|---:|---:|---:|---:|---:|
| `Booking.php` | **51.16 %** | 44 | 42 | 0 | 86 |
| `Building.php` | **88.89 %** | 24 | 3 | 0 | 27 |
| `Seat.php` | **100.00 %** | 4 | 0 | 4 | 8 |
| `Transaction.php` | **100.00 %** | 17 | 0 | 3 | 20 |
| `User.php` | **61.36 %** | 43 | 34 | 11 | 88 |

### Анализ выживших мутантов и таймаутов

1. **`Booking.php` (42 survived)** — самая низкая защита (MSI 51.16%). Основные выжившие мутанты связаны с:
   - граничными условиями в расчёте времени/возврата (например, `<` vs `<=` при 24 часах);
   - проверками статусов (`active` / `cancelled` / `paid`) и фильтрами в `getGroup()`;
   - логикой `canBeCancelled()` и `isRefundable()`.
2. **`User.php` (34 survived, 11 timeout)** — MSI 61.36%:
   - выжившие мутанты в `getTransactionStats()`, `getPaymentHistory()` (фильтрация/сортировка/лимиты);
   - таймауты (11) связаны с мутациями в циклах/транзакциях `changeBalance()` и `DB::transaction` при параллельном запуске в SQLite `:memory:`.
3. **`Seat.php` и `Transaction.php`** — MSI 100%, но есть таймауты (4 и 3 соответственно): мутанты, меняющие логику `lock`/`unlock` или форматирования/типов, приводят к зависанию/долгому выполнению тестов.
4. **`Building.php`** — MSI 88.89% (3 survived): связаны с аксессорами цен и генерацией мест.

**План улучшения:**
- добавить граничные тесты для `Booking` (ровно 24 часа, повторная отмена, группировка по времени);
- усилить проверки `User` (точные суммы, формат, лимиты истории);
- уменьшить число таймаутов за счёт отказа от `while`-циклов в пользу `CarbonPeriod`/`diffInHours` и снижения параллелизма Infection (`--threads=4`).

---

## 7. Политика CI и Quality Gate

- **SonarCloud:** в PR #19 `SonarCloud Code Analysis` — **Quality Gate passed**.
- **Warn-only политика:** проверки покрытия, сложности, дублирования, ESLint, PHPStan, Semgrep и SonarCloud в CI настроены с `continue-on-error: true` / `::warning::`. Если покрытие ниже 70/80 %, сложность > 10 или дублирование > 3 %, пайплайн **не падает**, а выводит предупреждение и пишет метрики в `$GITHUB_STEP_SUMMARY`.
- **Обязательная проверка merge:** `Dependencies, Lint, Tests, Docker` (Pint, PHPUnit, сборка Docker) — успешно пройдена в PR #19.

---

## 8. Выводы

- Размер кодовой базы: **~11k LOC**.
- Сложность: **11 функций > 10 CCN**, максимум **32** (фронтенд) и **23** (бэкенд).
- Дублирование: **6.6 %** по jscpd (**8.5 %** по SonarCloud Overall) — требует выноса общих компонентов/хуков.
- Покрытие: **81.8 %** в CI (цель достигнута), Quality Gate на PR #19 пройден.
- SonarCloud Overall: **124 Issues**, Security Rating **D** (15 issues, 80% High), Reliability Rating **C** (26 issues, 96% Medium), **1** analysis warning.
- Semgrep: **0 findings**; ESLint пропущен из-за отсутствия конфига.
- Мутационное тестирование моделей: **MSI 65.50 %** (132 killed / 79 survived / 18 timeout из 229). Наибольший потенциал улучшения — `Booking.php` и `User.php`.