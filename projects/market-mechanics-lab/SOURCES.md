# Market Mechanics Lab — source notes

Reference check date: 29 December 2026. This is an educational research collection, not a recommendation service. Contract specifications can change; re-check the exchange rulebook and product page before calculating risk or tick value.

## Core VZO reference

**Waleed A. Khalil, “Volume Zone Oscillator (VZO),” IFTA Journal 2009 edition, cited as page 18.** The source copy below contains the 2009 article pages, although the first PDF page is labelled “2008 Edition”; its internal article pages explicitly show “IFTA Journal 2009 Edition”. Use the 2009 in-article heading and journal citation, not the misleading first-page label.

- IFTA Journal 2009 VZO article (PDF mirror): https://capitalsynergy.com/resources/IFTA09VZO.pdf
- Bibliographic cross-reference to “Khalil, Waleed A. ‘Volume Zone Oscillator (VZO).’ IFTA Journal 2009: p18”: https://www.researchgate.net/publication/341150054_Time_Cycle_Oscillators
- Follow-on exposition by Walid Khalil, “Defining the Trend”: https://www.traderslog.com/defining-the-trend
- Khalil & David Steckler, “In The Volume Zone,” *Technical Analysis of Stocks & Commodities*, May 2011: https://traders.com/Documentation/FEEDbk_docs/2011/05/Khalil.html
- Implementations published in Traders’ Tips: https://traders.com/Documentation/FEEDbk_docs/2011/05/TradersTips.html

The lab uses the signed-activity construction:\n\nR(t) = Sign(C(t) − C(t−1)) × MV(t)\nVP(t) = EMA(R,N)\nTV(t) = EMA(MV,N)\nVZO(t) = 100 × VP(t) / TV(t)\n\nSign(0)=0. An unchanged close therefore contributes zero signed activity. The 2011 Traders' Tips implementation of Khalil and Steckler's VZO shows a platform-specific activity selector: MV uses absolute Volume for data compression at daily or higher and Ticks for intraday data. This matters for the user's data specification: the lab consumes the single imported activity field and asks the analyst to declare what that field represents. Do not claim exact original parity if the activity input or EMA convention differs. The published code and levels are described here as implementation references, not as evidence that all platforms use identical inputs.\n\nDefault period N=14; +40/−40 boundaries; +60/−60 extremes. The indicator classifies bar-level activity by close-to-close sign; it does not classify individual trades by aggressor side, so it is not bid/ask delta.\n\n**Initialization used in this lab:** each EMA is seeded with the arithmetic mean of its first N valid inputs, then updated recursively with α = 2/(N+1). The first bar has no prior close, so it contributes no signed-volume observation to EMA(R), while its total volume is included in EMA(V). The lab flags a reading as provisional until at least 3×N bars are available; that is a conservative warm-up display rule, not an original Khalil zone or trading rule. Platforms may initialize EMA differently or have a different history window, so compare a matched sample before expecting exact parity.\n\n**Reproducibility check:** for the article's 8-bar illustration (closes 20, 20.5, 20, 21, 22, 21.5, 22.5, 23; volumes 800, 1000, 700, 900, 1100, 500, 1200, 800), with N=6, the last EMA(R) is 585.7143, the last EMA(V) is 898.6395, and VZO is approximately +65.18. This provides a numerical check on the initialization and recursive update used in the lab.

## Order-flow and execution references

- CME Group, Market by Order (MBO) vs Market by Price (MBP): https://www.cmegroup.com/articles/faqs/market-by-order-mbo.html. The page describes MBO as individual anonymous order/queue data and MBP as aggregated quantity by price; neither identifies the beneficial owner.
- CME Group, Futures order types and liquidity/immediacy: https://www.cmegroup.com/education/courses/futures-trading-mechanics-and-regulation/futures-order-types and https://www.cmegroup.com/education/courses/trading-and-analysis/liquidity-and-immediacy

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
2. For the published VZO implementation code, `Sign(Close-Close[1])` is the exact sign operation: an unchanged close gives zero, not a negative volume assignment. The TradeStation implementation's intraday `Ticks` versus daily-or-higher `AbsValue(Volume)` branch is platform-specific and must be matched to the input field used in research.
3. Spot FX is OTC and fragmented; broker tick volume is not consolidated global spot volume. CME 6E futures volume describes the exchange-traded futures market only.
4. A rolling median of bar closes is not a volume-at-price median.
5. True volume-at-price P50 requires executed volume classified by transaction price or an explicitly documented profile source. Whole-bar OHLCV volume cannot reveal its intrabar price distribution.
6. Market orders/marketable orders express immediacy; limit orders can supply liquidity but may not execute. These are behaviours, not fixed classes of participant.
7. MBO/MBP feeds reveal different levels of displayed book detail. Neither exposes every hidden order or the identity and motive of a trader.
8. Historical futures research must document contract month, roll method, session, timezone, daylight-saving treatment and volume provenance.
