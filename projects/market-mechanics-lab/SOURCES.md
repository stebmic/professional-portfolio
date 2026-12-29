# Market Mechanics Lab — source notes

Reference check date: 29 December 2026. This is an educational research collection, not a recommendation service. Contract specifications can change; re-check the exchange rulebook and product page before calculating risk or tick value.

## Core VZO reference

**Waleed A. Khalil, “Volume Zone Oscillator (VZO),” IFTA Journal 2009 edition, cited as page 18.** The source copy below contains the 2009 article pages, although the first PDF page is labelled “2008 Edition”; its internal article pages explicitly show “IFTA Journal 2009 Edition”. Use the 2009 in-article heading and journal citation, not the misleading first-page label.

- IFTA Journal 2009 VZO article (PDF mirror): https://capitalsynergy.com/resources/IFTA09VZO.pdf
- Bibliographic cross-reference to “Khalil, Waleed A. ‘Volume Zone Oscillator (VZO).’ IFTA Journal 2009: p18”: https://www.researchgate.net/publication/341150054_Time_Cycle_Oscillators
- Follow-on exposition by Walid Khalil, “Defining the Trend”: https://www.traderslog.com/defining-the-trend
- Khalil & David Steckler, “In The Volume Zone,” *Technical Analysis of Stocks & Commodities*, May 2011: https://traders.com/Documentation/FEEDbk_docs/2011/05/Khalil.html
- Implementations published in Traders’ Tips: https://traders.com/Documentation/FEEDbk_docs/2011/05/TradersTips.html

The lab reproduces the core close-to-close sign rule:

R(t) = +V(t) if C(t) > C(t−1), otherwise −V(t)
VZO(t) = 100 × EMA(R,N) / EMA(V,N)

Default N=14; +40/−40 boundaries; +60/−60 extremes. The indicator assigns a sign to the whole bar's volume. It does not classify each trade by aggressor side, so it is not bid/ask delta. EMA seeding conventions and amount of warm-up history can cause small differences between implementations. This lab seeds each EMA with the first valid observation and marks readings as provisional before three lookback lengths of history.

## Exchange, market and microstructure references

- CME Group, Gold Futures Contract Specs: https://www.cmegroup.com/markets/metals/precious/gold/specs
- CME Group, Euro FX Futures Contract Specs (6E): https://www.cmegroup.com/markets/fx/g10/euro-fx/specs
- CME Group, 10-Year US Treasury Note Futures Specs (ZN): https://www.cmegroup.com/markets/interest-rates/us-treasury/10-year-us-treasury-note/specs
- CME Group, 30-Year US Treasury Bond Futures Specs (ZB): https://www.cmegroup.com/markets/interest-rates/us-treasury/30-year-us-treasury-bond/specs
- CME Group, Open Interest: https://www.cmegroup.com/education/lessons/open-interest
- CME Group, Volume and Open Interest Data: https://www.cmegroup.com/market-data/volume-open-interest/about.html
- CME Group, Market by Order (MBO) and Market by Price (MBP): https://www.cmegroup.com/articles/faqs/market-by-order-mbo.html
- CME Group, Futures Order Types: https://www.cmegroup.com/education/courses/futures-trading-mechanics-and-regulation/futures-order-types
- CME Group, Liquidity and Immediacy: https://www.cmegroup.com/education/courses/trading-and-analysis/liquidity-and-immediacy
- CME Group, US Treasury delivery process: https://www.cmegroup.com/education/courses/introduction-to-treasuries/learn-about-the-treasuries-delivery-process
- CME Group, CTD and Treasury futures: https://www.cmegroup.com/articles/2023/navigating-higher-yields-in-todays-market.html
- CME Group, Treasury conversion factors: https://www.cmegroup.com/articles/2024/calculating-us-treasury-futures-conversion-factors.html

## Macro and historical references

- Federal Reserve History, Nixon ends dollar convertibility to gold (August 1971): https://www.federalreservehistory.org/essays/gold-convertibility-ends
- ECB, Initial euro cash changeover (2002): https://www.ecb.europa.eu/euro/changeover/2002/html/index.en.html
- Banco de España, Introduction of the euro (1999–2002): https://www.bde.es/wbe/en/sobre-banco/actividad-europea/eurosistema-sebc/historia-eurosistema/euro/introduccion-euro/
- CFTC, About the Commitments of Traders reports: https://www.cftc.gov/MarketReports/CommitmentsofTraders/AbouttheCOTReports/index.htm

## Interpretation and data cautions

1. Volume, open interest, trade direction and displayed liquidity are different observations.
2. Spot FX is OTC and fragmented; broker tick volume is not consolidated global spot volume. CME 6E futures volume describes the exchange-traded futures market only.
3. A rolling median of bar closes is not a volume-at-price median.
4. True volume-at-price P50 requires executed volume classified by transaction price or an explicitly documented profile source. Whole-bar OHLCV volume cannot reveal its intrabar price distribution.
5. Market orders/marketable orders express immediacy; limit orders can supply liquidity but may not execute. These are behaviours, not fixed classes of participant.
6. MBO/MBP feeds reveal different levels of displayed book detail. Neither exposes every hidden order or the identity and motive of a trader.
7. Historical futures research must document contract month, roll method, session, timezone, daylight-saving treatment and volume provenance.
