# Market Mechanics Lab

A mobile-friendly, browser-based training and research workspace for understanding volume, order flow, the 2009 Khalil VZO, price percentiles and market-specific microstructure in Gold, EUR/USD, ZN and ZB.

## What is included

- Ten structured training modules, with detailed reading, mechanical explanations, exercises and knowledge checks.
- VZO formula implementation based on Waleed A. Khalil's IFTA Journal 2009 article.
- OHLCV CSV import processed locally in the browser.
- Candlestick + volume chart and a multi-period VZO chart.
- A selected-bar readout showing several VZO lookbacks and rolling close P50 windows at the same bar.
- A separate volume-at-price P50 calculator for genuine price-level volume distributions.
- Market profiles for GC, EUR/USD / CME 6E, ZN and ZB, including contract mechanics, macro relationships and historical context.
- A TradingView external chart embed for visual market context.
- Local learning progress and a research notebook with JSON export.
- Offline caching after the first successful load.

## Important distinctions built into the curriculum

- VZO is not bid/ask delta. It signs a whole bar's volume according to the close-to-close direction.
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
- The VZO EMA uses an SMA seed over the first N valid observations, then the recursive EMA update with α = 2/(N+1). The first bar has no close-to-close sign and is omitted from the signed-volume EMA. A three-period lookback warm-up label is a conservative display cue, not part of Khalil's original VZO definition. Different platforms may use different seeding or available history; verify a matched sample before treating values as identical.

Read `SOURCES.md` for references and source interpretation notes.
