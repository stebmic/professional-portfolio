# Market Mechanics Lab

A mobile-friendly, browser-based executive market-intelligence and research workspace. Its ten analyst dossiers train source validation, event reconstruction, execution-behaviour assessment, Khalil VZO, price percentiles, cross-horizon synthesis and market-specific intelligence for Gold, EUR/USD, ZN and ZB.

## What is included

- Ten executive analyst dossiers: intelligence requirements, key judgments, collection tasking, required exhibits, red-team questions, decision standards and practical assignments.
- VZO formula implementation based on Waleed A. Khalil's IFTA Journal 2009 article.
- OHLCV CSV import processed locally in the browser.
- Candlestick + volume chart and a multi-period VZO chart.
- A selected-bar readout showing several VZO lookbacks and rolling close P50 windows at the same bar.
- A separate volume-at-price P50 calculator for genuine price-level volume distributions.
- Market profiles for GC, EUR/USD / CME 6E, ZN and ZB, including contract mechanics, macro relationships and historical context.
- A TradingView external chart embed for visual market context.
- Analyst-product sign-off tracking, an executive assessment register and JSON export.
- Offline caching after the first successful load.

## Analyst operating standard

Every module now requires a decision product, not a summary of reading. The expected output is a bottom-line judgment, timestamped evidence, mechanism assessment, competing explanations, confidence, action conditions, invalidation and next collection requirement. The red-team questions are designed to challenge unsupported conclusions.

## Important distinctions built into the curriculum

- VZO is not bid/ask delta. The signed activity is calculated as Sign(Close − prior Close) × the declared activity input; an unchanged close contributes zero. Input provenance must be declared.
- Rolling P50 of closes is not volume P50.
- The volume-weighted median of bar closes is only a proxy; it is not true intrabar volume-at-price.
- OHLCV bars do not disclose volume distribution inside the candle.
- Spot EUR/USD and CME 6E futures do not represent the same data universe.
- Price-sensitive and price-insensitive describe execution behaviour at a moment, not permanent identities.

## Run locally

Open `index.html` in a modern browser. For service-worker/offline functionality, serve the folder over HTTPS or localhost rather than opening it as a file.

## Deploy

The project is stored at:

`projects/market-mechanics-lab/`

If GitHub Pages is configured to publish the `professional-portfolio` repository from its root, the expected route is:

https://stebmic.github.io/professional-portfolio/projects/market-mechanics-lab/

The URL is conditional on the repository Pages configuration and deployment. Do not assume the route is live until tested.

## Data and privacy

- CSVs are read in-browser and are not sent to a server by this static website.
- Notes and module progress are stored in browser localStorage. Export notes regularly if they matter.
- Imported chart data is held in memory for the current browser session; import the CSV again after a reload.
- TradingView is an external embedded service and may receive normal browser requests. Exchange data access is governed by the provider's entitlements.

## Current limitations

- There is no backend, account system, cloud synchronization or automatic market-data API.
- The external TradingView chart is for context and may be delayed or subscription-restricted.
- The chart lab calculates indicators from the user's imported data; it does not directly connect to a broker.
- The VZO implementation uses an SMA seed over the first N valid signed observations, then the recursive EMA update with α = 2/(N+1). The first bar has no prior close and is omitted from the signed-volume EMA. A three-period lookback warm-up label is a conservative display cue, not an original VZO zone. The analyst must choose and document the activity field used; the platform's published implementation may use a different intraday/daily activity input and EMA convention. Verify a matched sample before claiming platform parity.

Read `SOURCES.md` for references and source interpretation notes.
