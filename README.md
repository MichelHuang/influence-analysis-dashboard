# Influence Analysis – Task Monitoring Dashboard

A dark-themed monitoring dashboard (数据大屏) for a content-analysis platform. Operations staff use it to watch crawl, sync and analysis tasks across processing channels: how many tasks are running, waiting or failing, the throughput, and how long tasks take.

**Stack:** HTML · CSS · jQuery · Bootstrap · ECharts · Swiper · Moment.js / daterangepicker · jqPaginator

![Overview](screenshots/01-overview.png)

| Task list | Trends |
|---|---|
| ![Task list](screenshots/02-task-list.png) | ![Trends](screenshots/03-trends.png) |

## Features

- **Multi-screen layout.** Four dashboard screens in a Swiper carousel: overview, task list, channel overview and trends.
- **KPI rings and animated counters.** Created, failed, sync speed and synced volume, with the change against the previous day.
- **ECharts visualisations.** Smooth line charts for hourly throughput and failed tasks per source, bar charts for channel load, and a `dataZoom` slider to scroll through time ranges.
- **Date-range filter** with daterangepicker. There is a "real-time" or "custom" toggle that redraws the charts.
- **Task table.** Filters by status, channel and user, colour-coded status chips (waiting / running / failed), an action menu, and client-side pagination with jqPaginator.
- **Channel overview.** Task counts by type and the average completion time per channel (small / medium / large / standby).

## Running locally

It is a static site with no build step:

```bash
npx serve .
# open http://localhost:3000
```

It is designed for 1920 × 1080 large screens. Sample data is in `js/index_part1.js`.

## Notes

- This is a real project, built in 2021 for a content-analysis team's internal monitoring screen. The data in this repository has been replaced with mock data.
- The project was moved here from a private repository with a fresh history.
- Vendor libraries (`global/`, `base/`, `js/echarts/`) are included so the project runs offline.
