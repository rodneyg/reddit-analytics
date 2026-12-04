# Changelog

Dates reflect when each change merged into `main` (UTC).

## 2026-12-04

- Stack the analysis controls on narrow screens and make the submit button full width, so the form fits mobile screens without horizontal scrolling. [#62](https://github.com/rodneyg/reddit-analytics/pull/62)

## 2026-12-03

- Load analysis charts, bulk results, and comparison views only when requested, with loading skeletons while they load. [#60](https://github.com/rodneyg/reddit-analytics/pull/60)

## 2026-12-02

- Name the subreddit inputs for screen readers and enlarge the help and keyboard shortcut buttons to a 44px touch target. [#58](https://github.com/rodneyg/reddit-analytics/pull/58)

## 2026-11-30

- Explain when a subreddit is private or restricted, or when Reddit is limiting requests, in single and bulk analysis. [#54](https://github.com/rodneyg/reddit-analytics/pull/54)

## 2026-11-29

- Document the 21 character subreddit name limit in the README and changelog. [#51](https://github.com/rodneyg/reddit-analytics/pull/51)

## 2026-11-28

- Reject subreddit names longer than 21 characters in single and bulk analysis, returning a validation error before backend analysis. [#50](https://github.com/rodneyg/reddit-analytics/pull/50)

## 2026-11-27

- Convert posting times using the current week so local recommendations follow daylight saving changes. [#46](https://github.com/rodneyg/reddit-analytics/pull/46)
- Keep completed results when Escape closes the export menu or subreddit suggestions. [#47](https://github.com/rodneyg/reddit-analytics/pull/47)
- Show how many posts support each best time, heatmap slot, and single or bulk slot export. [#48](https://github.com/rodneyg/reddit-analytics/pull/48)

## 2026-11-26
- Reuse subreddit lookups in bulk analysis when inputs repeat, while keeping one result row for each input. [#41](https://github.com/rodneyg/reddit-analytics/pull/41)
- Use **Save image** to download a PNG of your single or bulk results. [#13](https://github.com/rodneyg/reddit-analytics/pull/13)
- Keep completed results and downloads tied to the submitted subreddit and date range while you edit the form. [#37](https://github.com/rodneyg/reddit-analytics/pull/37)
- See how many posts were sampled and the dates and times of the oldest and newest posts in UTC. Single and bulk results also show when the Reddit listing was cut short. [#38](https://github.com/rodneyg/reddit-analytics/pull/38)

## 2026-11-25

- Show a branded image when the analyzer link is shared, and add a canonical homepage URL, robots.txt, and a sitemap for search crawlers. [#35](https://github.com/rodneyg/reddit-analytics/pull/35)

## 2026-11-23

- Reject invalid subreddit names and day counts in both analysis APIs. In the bulk form, show invalid parsed entries on their own result tabs. [#33](https://github.com/rodneyg/reddit-analytics/pull/33)

## 2026-11-21

- Download successful bulk results as JSON, best-times CSV, or heatmap CSV. [#25](https://github.com/rodneyg/reddit-analytics/pull/25)
- Read a summary of the highest-scoring observed posting time, plus the lowest-scoring time when it differs, using the analysis data. [#26](https://github.com/rodneyg/reddit-analytics/pull/26)
- Explain when there are no posts to analyze, and show the correct UTC hour in heatmap tooltips and single and bulk CSV exports. [#28](https://github.com/rodneyg/reddit-analytics/pull/28)
- Add Vercel Web Analytics for page views when enabled on the project. [#29](https://github.com/rodneyg/reddit-analytics/pull/29)
- Make the time range picker keyboard accessible, label the help buttons for screen readers, and improve text contrast. [#31](https://github.com/rodneyg/reddit-analytics/pull/31)

## 2026-11-20

- Show the analyzer's name in the browser tab and link to the correct Ko-fi page. [#22](https://github.com/rodneyg/reddit-analytics/pull/22)
- Show a message and a Retry button when the analyzer backend is waking up during single or bulk analysis. [#24](https://github.com/rodneyg/reddit-analytics/pull/24)

## 2025-08-19

- Save a single-subreddit result as a PNG. [#18](https://github.com/rodneyg/reddit-analytics/pull/18)
- Compare analyses side by side, get subreddit suggestions as you type, choose from five date ranges, and use keyboard shortcuts and text exports. [#20](https://github.com/rodneyg/reddit-analytics/pull/20)

## 2025-06-26

- Fix local day and hour conversions in the best-times cards. [#16](https://github.com/rodneyg/reddit-analytics/pull/16)

## 2025-06-13

- Automatically retry eligible server errors during single and bulk analysis. [#9](https://github.com/rodneyg/reddit-analytics/pull/9)

## 2025-06-10

- Run bulk analyses in parallel batches to reduce wait times. [#10](https://github.com/rodneyg/reddit-analytics/pull/10)

## 2025-06-09

- Download single-subreddit results as JSON, best-times CSV, or heatmap CSV. [#6](https://github.com/rodneyg/reddit-analytics/pull/6)
- Analyze up to 10 subreddits in one request and browse the results in tabs. [#4](https://github.com/rodneyg/reddit-analytics/pull/4)
- Show UTC and local posting times in best-times cards and heatmap tooltips. [#2](https://github.com/rodneyg/reddit-analytics/pull/2)
