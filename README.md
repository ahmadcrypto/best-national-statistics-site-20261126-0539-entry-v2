# Indonesia in Numbers

[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ahmadcrypto/best-national-statistics-site-20261126-0539-entry-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ahmadcrypto/best-national-statistics-site-20261126-0539-entry-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

National statistics of Indonesia, in one place: population, economy, employment, education and health — the latest figures from BPS (Statistics Indonesia), with the release each figure comes from.

An entry for the make.fun bounty “Make the best national statistics site” ($50, 10 places), which closes 29 November 2026 at 12:39 WIB.

## What it is

A static site that runs offline in a web browser, on a desktop and on a phone, from its own files. No build step, no network requests: every page, chart and stylesheet is a local file under `app/`.

- **Overview** — the four headline figures (population 281,6 million, GDP Rp22.139 trillion, unemployment 4,76%, life expectancy 74,15 years) with population and GDP-growth charts.
- **Population** — population 2020–2025, density, the Java share, and a searchable table of the ten largest provinces.
- **Economy** — GDP growth and inflation charts, 2020–2025, with a year explorer that highlights any year.
- **Employment** — labour force, unemployment by year and by group, formal vs informal work.
- **Education** — expected and mean years of schooling, school completion, Human Development Index.
- **Health** — life expectancy, stunting, poverty and inequality.
- **Sources** — every figure traced to the release it comes from.

Charts are inline SVG drawn from the figures in `app/data.js`. Every control works: navigation, the province search, and the year explorer.

## Run it locally

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Figures

All figures are from published releases of BPS — Statistics Indonesia (and, where noted, Bank Indonesia and the Ministry of Health's SSGI survey). See the Sources page in the site for the release behind each number. This site is an independent entry and is not affiliated with BPS.
