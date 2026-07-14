# Стабильная версия: блок «История» (горизонтальный скролл)

Зафиксировано: 14 июля 2026

## Что сохранено

Рабочая схема скролла:
- Retail → История поднимается к центру без горизонтального движения
- В центре экрана — листание карточек справа налево
- После карточки 2026 — ещё один скролл, затем следующий блок
- Без наложений блоков друг на друга (sticky + GSAP timeline, без pin)

## Файлы снимка

- `HistoryTimeline.tsx` — основная логика скролла
- `TrainMarker.tsx` — маркер поезда на таймлайне

Актуальные пути в проекте:
- `src/components/history/HistoryTimeline.tsx`
- `src/components/history/TrainMarker.tsx`

## Как восстановить

### Способ 1 — из git-тега (рекомендуется)

```bash
cd /Users/margarita/Projects/leningradsky-station
git checkout history-scroll-stable -- src/components/history/HistoryTimeline.tsx src/components/history/TrainMarker.tsx
```

Восстановить весь проект на момент тега:

```bash
cd /Users/margarita/Projects/leningradsky-station
git checkout history-scroll-stable
```

### Способ 2 — из папки снимка

```bash
cd /Users/margarita/Projects/leningradsky-station
cp snapshots/history-scroll-stable/HistoryTimeline.tsx src/components/history/HistoryTimeline.tsx
cp snapshots/history-scroll-stable/TrainMarker.tsx src/components/history/TrainMarker.tsx
```

### Способ 3 — посмотреть коммит

```bash
cd /Users/margarita/Projects/leningradsky-station
git show history-scroll-stable:src/components/history/HistoryTimeline.tsx
```

## Git-метки

- **Тег:** `history-scroll-stable`
- **Ветка:** `cursor/wikipedia-station-history`
