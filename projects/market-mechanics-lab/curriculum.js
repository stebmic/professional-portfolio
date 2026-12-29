window.COURSE_MODULES = [
{
 id:1, title:"Market language: volume, liquidity and open interest", short:"Define what is actually counted before interpreting it.", level:"Foundation", time:"2–3 hours",
 objective:"You will be able to distinguish traded activity, outstanding exposure, available liquidity and the cost of immediacy.",
 lessons:[
  {title:"1. A transaction is not a directional vote",body:[
   "Every completed transaction has both a buyer and a seller. A contract changes hands because one side buys and the other sells. Therefore, raw volume measures completed activity, not net bullishness or bearishness. The question becomes: who initiated the trade, how much resting liquidity was available, and what happened to price after the trade?",
   "For exchange-traded futures, volume counts contracts traded during a period. A contract traded once counts once even though there is a buyer and seller. Open interest is different: it counts outstanding contracts that remain open. A trade between two participants opening new positions can increase open interest; a trade closing an existing position can reduce it; a transfer of an open position can leave it unchanged.",
   "Volume is a flow over an interval. Open interest is a stock measured at a point in time. Do not read a high-volume bar as an automatic increase in open interest, and do not treat rising open interest as literal cash flowing one way into the market."
  ]},
  {title:"2. Liquidity is not the same as volume",body:[
   "Liquidity is the ability to trade a meaningful quantity with limited cost and price impact. Practical dimensions include the bid–ask spread, quantity available at the best prices, depth beyond the top of book, resiliency after trades, and execution speed. Volume records what traded. The order book shows displayed interest that may or may not trade.",
   "A market can print high volume while becoming less liquid: news may trigger a large burst of trades while quotes widen and depth vanishes. A quiet market can show low volume but a tight spread and stable depth. Always separate activity from the cost of immediacy.",
   "Market-by-Price (MBP) aggregates displayed quantity at each price. Market-by-Order (MBO) exposes individual anonymous orders and queue information. Neither gives you the identity or full intention of a participant. MBO is more granular, but it still does not reveal every hidden, off-exchange or cancelled intention."
  ]},
  {title:"3. Tick volume, real volume and venue coverage",body:[
   "Exchange futures provide centrally reported contract volume for that exchange and contract. Spot foreign exchange is an over-the-counter market spread across banks, dealers, ECNs and other venues. A spot-FX broker's tick volume measures quote updates or platform activity according to that feed; it is not a consolidated count of all EUR/USD trades.",
   "For EUR/USD, distinguish a spot proxy such as a broker feed from the centralized CME Euro FX futures contract (6E). 6E volume is real exchange-traded volume for that futures market, but it is not the total volume of global EUR/USD spot transactions.",
   "For Gold, distinguish OTC XAU/USD quotations from COMEX Gold futures (GC). The latter has exchange volume and a defined contract. A VZO computed on different feeds may differ because the underlying volume observations are not equivalent."
  ]}
 ],
 exercise:"Write a one-page data dictionary for each of GC, EUR/USD spot, 6E, ZN and ZB. For each series record venue, contract month, timezone, bar interval, volume type, whether volume is centralized, and whether open interest is available. Do not calculate indicators until this sheet is complete.",
 test:"Explain, without using the words 'buyers won' or 'sellers won', why a high-volume candle does not identify the aggressor side."
},
{
 id:2, title:"Microstructure: who waits and who demands immediacy?", short:"Understand passive liquidity, marketable orders, spread and price impact.", level:"Foundation → Intermediate", time:"3–4 hours",
 objective:"You will explain the economics of price-sensitive and price-insensitive execution and identify which data are needed to observe each.",
 lessons:[
  {title:"1. The price of immediacy",body:[
   "A trader who needs execution now may accept the best available price: a market order or marketable limit order crosses the spread and consumes resting liquidity. A trader who can wait may post a limit order at a chosen price and supply liquidity. A buyer's limit sets the maximum price they are willing to pay; a seller's limit sets the minimum they will accept.",
   "Waiting is not free. A passive order may never fill, may be filled just before price moves against it, or may lose queue priority after modification. Immediacy is not free either: it incurs the spread and potentially market impact. CME's teaching model emphasizes the need for immediacy and the supply of immediacy as two forces shaping liquidity.",
   "Price-sensitive and price-insensitive are situational execution behaviours, not permanent identities. An asset manager can patiently work a limit order for hours and later become urgent near a risk deadline. A market maker can be passive on one side and aggressive in a hedge."
  ]},
  {title:"2. Aggressor side and delta",body:[
   "When a trade executes at the offer, it is commonly classified as buyer-initiated; when it executes at the bid, it is commonly classified as seller-initiated. Bid/ask delta is often calculated as ask-traded volume minus bid-traded volume. Cumulative delta sums that difference over time.",
   "Trade classification can be imperfect. Quotes move, trades can occur inside the spread, feeds can differ, and the aggressor field may be defined by the venue or vendor. Tick-rule inference is not the same as exchange-provided aggressor information. Keep the classification method attached to every delta dataset.",
   "A large positive delta with little upward price progress can be consistent with sell-side absorption, but it does not prove it. Check whether offers are replenished, whether price accepts or rejects the level, whether the spread changes, and whether the next auction moves away."
  ]},
  {title:"3. Depth, cancellation and the queue",body:[
   "A displayed bid or offer is an opportunity to trade, not a promise to remain. Orders can be added, modified, cancelled or executed. A large displayed level may be genuine liquidity, a temporary reservation, an iceberg refresh, or an order that disappears before execution. A screenshot of depth is only a snapshot.",
   "MBO data can reveal anonymous individual orders and queue position; MBP aggregates size at price levels. Both are useful, but neither makes the market fully transparent. Hidden liquidity, internalized OTC flow, cross-venue hedges and participant identity remain outside the view.",
   "An execution event changes the book differently from a cancellation. A cancellation can reduce displayed supply without any trade; a marketable order consumes resting depth through executions. Learning to distinguish these events is central to microstructure."
  ]}
 ],
 exercise:"Construct three anonymized event sequences: (A) price-sensitive bid joins the book and waits; (B) urgent buyer consumes three offer levels; (C) displayed bid is cancelled with no trade. For each, write what volume, delta, depth and price would show — and what remains unknown.",
 test:"What is the difference between positive delta and positive VZO? Give one situation where they can disagree."
},
{
 id:3, title:"The Khalil Volume Zone Oscillator — IFTA Journal 2009", short:"Rebuild the original formula and learn the seven-zone interpretation.", level:"Intermediate", time:"3–4 hours",
 objective:"You will calculate VZO by hand, explain its zones, and distinguish the original interpretation from later platform variations.",
 lessons:[
  {title:"1. The original sign rule",body:[
   "Khalil's VZO takes the current bar's entire volume and assigns it a sign according to the change in close relative to the prior close. If today's close is higher than yesterday's, volume is positive. Otherwise it is negative. The signed volume is then exponentially smoothed, and divided by exponentially smoothed total volume.",
   "Let R(t)=+V(t) when C(t)>C(t−1), and R(t)=−V(t) otherwise. Then VP(t)=EMA(R,N), TV(t)=EMA(V,N), and VZO(t)=100×VP(t)/TV(t). The original default period is N=14. The scale is bounded approximately by −100 and +100 when volume is non-negative and the denominator is positive.",
   "The sign rule is deliberately simple. It is not a time-and-sales classifier. A green candle can contain heavy selling that is absorbed; a red candle can contain aggressive buying that fails. The VZO labels the full bar from close-to-close direction, not the actual aggressor of each trade."
  ],formula:"R(t) = +V(t) if C(t) > C(t−1), otherwise −V(t)\nVP(t) = EMA(R(t), N)\nTV(t) = EMA(V(t), N)\nVZO(t) = 100 × VP(t) / TV(t)\nEMA: α = 2 / (N + 1)"},
  {title:"2. Zones and the market regime",body:[
   "The IFTA Journal presentation describes +40 and −40 as the overbought and oversold boundaries. +60 and −60 mark extreme optimism or pessimism. The zero line is the balance point between the smoothed bullish and bearish volume assigned by the sign rule. These are interpretive zones, not universal probabilities or fixed price targets.",
   "In a strong uptrend, VZO tends to spend more time above zero, often fluctuating between zero and +40. In a strong downtrend, it tends to remain below zero, often between −40 and zero. In sideways conditions, it may oscillate between −40 and +40. Therefore, the same +40 reading can mean overextension in a range, but may be a normal strength zone in a trend.",
   "The original range tactic watches a move below −40 and a cross back above −40 for a bullish signal, and a move above +40 and a cross back below +40 for a bearish signal. In an uptrend, the original discussion also looks for a retracement from +40 that fails to reach −40, followed by a zero-line recovery. In a downtrend, a rebound from −40 that fails to reach +40 may show weakness. These patterns must be tested by market and timeframe."
  ]},
  {title:"3. The ±60 extremes and divergence",body:[
   "An extreme reading is a statement about the oscillator's own historical scale. It can accompany trend acceleration, exhaustion or a sentiment transition. It does not mean price must reverse immediately. The original study emphasizes context, trend, divergence, swings and support/resistance analysis.",
   "A positive divergence occurs when price continues to decline or makes a new low while VZO rises relative to its prior low. A negative divergence occurs when price makes a new or equal high while VZO makes a lower high. Divergence describes disagreement between price and the volume oscillator; it is not a standalone execution trigger.",
   "The source's original study also warns about VZO oscillating near zero and producing whipsaws. It discusses filters around zero-line signals. Your research should test whether thresholds such as 45/50 or a zero-line filter reduce noise without simply delaying every signal."
  ]},
  {title:"4. The VZO's domain limitations",body:[
   "The 2009 paper notes limitations: the oscillator depends on volume quality; forex volume data may be delayed or non-consolidated in the data source used; price spikes and limit conditions may distort its interpretation; and oscillation around zero can cause whipsaws. Do not apply one set of assumptions indiscriminately across spot FX and exchange-traded futures.",
   "For EUR/USD, first specify whether VZO uses broker tick volume, a particular venue's spot volume, or CME 6E futures contract volume. These answer different questions. For Gold, specify XAU/USD or COMEX GC. For ZN/ZB, ensure that the series is the chosen futures contract and that the rollover treatment is consistent.",
   "The IFTA Journal article is a historical method, not empirical validation for every modern market. Reproduce it faithfully first; only then test modifications such as different periods, thresholds, multiple timeframes, alternative sign rules or normalization."
  ]}
 ],
 exercise:"Worked reproducibility example (N=6): closes = 20, 20.5, 20, 21, 22, 21.5, 22.5, 23; volumes = 800, 1000, 700, 900, 1100, 500, 1200, 800. The close-to-close signed volumes are unavailable on bar 1, then +1000, −700, +900, +1100, −500, +1200, +800. With SMA-seeded EMA, EMA(R) at the final bar = 585.7143; EMA(V) = 898.6395; VZO = +65.18. Reproduce these values by hand and in the lab. Then change one close direction and predict which term changes. Explain any mismatch caused by EMA seed, missing history or data ordering.",
 test:"Why can VZO be +55 while bid/ask delta is negative on the same bar? Describe the possible data and price path."
},
{
 id:4, title:"P50, medians and volume-at-price", short:"Separate time-series medians, volume-weighted medians, VWAP and POC.", level:"Intermediate", time:"3 hours",
 objective:"You will choose the correct percentile definition for the question and avoid claiming more than the data supports.",
 lessons:[
  {title:"1. The time-series P50",body:[
   "A rolling P50 of closing prices is the median of the last N closing observations. It is robust to a single extreme close, but it treats every bar as one observation regardless of the volume traded in that bar. It is useful as a central reference for the recent path of closes.",
   "If the last five closes are 100, 101, 99, 105 and 102, the sorted values are 99, 100, 101, 102 and 105. P50 is 101. A close at 104 is above the recent median, but this alone does not imply overbought conditions.",
   "The median is not a moving average. It is a quantile. It may stay flat while price ranges, jump when an old observation leaves the rolling window, and differ materially from the mean or SMA."
  ],formula:"P50_close(t,N) = median(C(t−N+1), …, C(t))"},
  {title:"2. The volume-weighted P50 of traded prices",body:[
   "A volume-at-price distribution assigns executed volume to price levels. Sort the price levels from low to high and accumulate their volume. The volume P50 is the first price at which cumulative volume reaches at least half the total volume. Half the volume is at or below that price and approximately half at or above, subject to the price-bin convention.",
   "This can provide a central location in the distribution of traded activity. It does not show whether that activity came from passive or aggressive participants. It does not identify who held inventory, who was hedging, or who had to trade urgently.",
   "A true volume-at-price distribution requires transaction prices with volume at those prices, or a platform's documented profile data. OHLCV candle data does not reveal how much of the candle's volume traded at its high, low, midpoint or close. Assigning all candle volume to the typical price is a proxy, not a true footprint."
  ],formula:"P50_volume = first price p where Σ V(price ≤ p) ≥ 0.5 × Σ V(all prices)"},
  {title:"3. Do not confuse P50, VWAP and POC",body:[
   "VWAP is the volume-weighted average price. POC is commonly the price bin with the highest volume. Volume P50 is the median of the volume distribution. They answer different questions: mean location, modal price, and median location respectively.",
   "A skewed profile can place the P50, VWAP and POC at three different prices. For instance, a thin tail of high-price transactions can pull VWAP upward while the mode remains near a lower price. Median is less sensitive to extreme tails than the mean.",
   "A rolling close median and a volume-at-price median can also diverge because one measures the sequence of bar closes over time while the other measures the distribution of executed volume over price."
  ]}
 ],
 exercise:"Take one session of GC or 6E tick/footprint data. Build a price-volume table. Calculate the volume P50, VWAP and POC. Separately calculate rolling P50 of closes. Explain why each differs and which question each statistic can answer.",
 test:"What information is missing when someone claims to have calculated a true volume-at-price median from only OHLCV bars?"
},
{
 id:5, title:"Reading one bar across multiple horizons", short:"Combine price response, VZO periods and P50 without collapsing them into one signal.", level:"Intermediate → Advanced", time:"3–4 hours",
 objective:"You will create a repeatable one-bar readout with fast, medium and slow volume regimes and price-distribution references.",
 lessons:[
  {title:"1. One timestamp, several windows",body:[
   "Choose a bar at time t. Calculate VZO(14), VZO(36) and VZO(72) using observations only through t. These are not three timeframes; they are three smoothing horizons on the same data timeframe. Fast VZO reacts quickly, while longer periods respond more slowly and often carry more historical inertia.",
   "At the same timestamp, calculate P50(close,20), P50(close,50) and P50(close,100). Each describes a different recent price sample. You can compare the selected bar's close with each median to see whether price is above or below the centre of each lookback.",
   "Do not compare raw numerical values across different contracts without respecting tick size, price units, session and volatility. VZO is normalized to a bounded ratio; price P50 remains in the instrument's price units."
  ]},
  {title:"2. Disagreement is information, not a command",body:[
   "Suppose VZO(14) is +65, VZO(36) is +18 and VZO(72) is −4. A fast burst of positive close-signed volume has occurred inside a medium horizon that is only mildly positive and a longer horizon that remains slightly negative. This describes a possible transition, not proof of a durable reversal.",
   "Suppose close is above P50(20), but below P50(50) and P50(100). The latest close is stronger than its very recent centre but remains below the central price of the longer samples. This can be a short recovery inside a broader weak structure. Test how often this combination persists and what follows.",
   "A multi-horizon dashboard is useful when the raw values retain their meanings. Avoid inventing a blended score before understanding each component. If you later build a composite, document its units, weights, normalization and failure modes."
  ]},
  {title:"3. Effort versus result",body:[
   "Compare volume expansion with the price range and close location. High activity plus large price progress can indicate initiative. High activity with little net progress may be consistent with absorption or two-sided trade. Low activity while price drifts can indicate thin liquidity rather than strong conviction.",
   "The same candle shape can have different mechanics. A narrow bar on high volume may contain two-sided business and absorption; a narrow bar on low volume may simply be quiet. Use delta, depth, spread and the sequence of trades to distinguish those possibilities.",
   "A VZO extreme combined with price failing to advance can be a hypothesis about exhaustion or absorption. Confirm whether aggressive volume exists, whether it is being absorbed at a level, whether liquidity replenishes, and whether subsequent price accepts or rejects the area."
  ]}
 ],
 exercise:"Pick 30 historical sessions. At a fixed decision time, record VZO(14/36/72), P50(close,20/50/100), close-to-P50 distances in ticks, bar range, volume percentile and subsequent 5/20-bar outcomes. Do not use future data in the signal snapshot.",
 test:"Explain why VZO(14), VZO(36), VZO(72), P50(20), P50(50) and P50(100) at one bar are not six independent confirmations."
},
{
 id:6, title:"Gold: GC futures, XAU/USD and the macro regime", short:"Understand the difference between exchange futures and OTC spot gold.", level:"Applied market study", time:"2–3 hours",
 objective:"You will identify Gold's major macro drivers and select an appropriate volume dataset for each research question.",
 lessons:[
  {title:"1. What is being traded?",body:[
   "COMEX Gold futures (GC) are standardized exchange-traded contracts. The standard contract unit is 100 troy ounces and the minimum outright tick is $0.10 per ounce, equal to $10 per contract. XAU/USD spot quotations are OTC dealer prices and may have no single consolidated volume tape.",
   "A chart labelled Gold can therefore mean GC futures, a spot-metal feed, a CFD or a broker-specific derivative. Their prices may track closely, but their volume fields have different provenance. For research into centralized traded volume, begin with a specified GC contract month and documented roll method.",
   "When rolling from one futures month to another, volume migrates across contracts. A continuous back-adjusted chart may alter historical price levels; a non-back-adjusted chart may contain roll gaps. Record which continuous-contract construction you use."
  ]},
  {title:"2. Macro transmission",body:[
   "Gold is commonly sensitive to the opportunity cost of holding a non-yielding asset. Real interest rates, the US dollar, inflation expectations, central-bank reserve decisions, jewellery demand, investment flows and geopolitical risk can all matter. These relationships are conditional, not mechanical laws.",
   "A rise in nominal yields does not always mean Gold must fall. If inflation expectations rise faster than nominal yields, real yields may decline. If the dollar weakens, dollar-denominated Gold may receive support. If a risk event triggers dollar liquidity demand, Gold can initially behave differently from the safe-haven narrative.",
   "For macro research, distinguish the event from the market's prior expectation. Price reacts to the difference between what was priced and what was announced, and to the path of policy and positioning that follows."
  ]},
  {title:"3. Historical lens: the 1971 gold window",body:[
   "Under Bretton Woods, foreign official holders could convert US dollars into gold at the official price of $35 per ounce. On 15 August 1971, President Richard Nixon announced that the United States would suspend dollar convertibility into gold. That decision helped end the fixed-dollar/gold system and changed the monetary setting in which modern freely traded Gold markets operate.",
   "The lesson is not that Gold always rises after policy shocks. The lesson is that the institutional regime, monetary credibility and currency system can change the long-run role of Gold. A short-term VZO reading must be interpreted inside the macro regime, not as a substitute for it.",
   "When a major macro event arrives, study the sequence: pre-event positioning, liquidity before the release, the first impulse, depth recovery, subsequent sessions and whether the initial move is accepted or retraced."
  ]}
 ],
 exercise:"Compare a selected GC futures session with an XAU/USD broker chart. Document price differences, volume fields, session timestamps, spread and whether volume is exchange-reported. Explain which source can support a volume-based hypothesis and why.",
 test:"Why is GC exchange volume a different observation from the tick volume shown by a retail XAU/USD feed?"
},
{
 id:7, title:"EUR/USD: spot fragmentation and 6E futures", short:"Map the relationship between a decentralized spot market and centralized Euro FX futures.", level:"Applied market study", time:"2–3 hours",
 objective:"You will understand which FX volume observations are available and how central-bank expectations transmit into EUR/USD.",
 lessons:[
  {title:"1. Spot EUR/USD and CME 6E are not identical datasets",body:[
   "The global spot FX market is decentralized and OTC. It has no single exchange tape that consolidates every trade across dealers and venues. A retail platform's volume field should therefore be treated as a feed-specific activity measure unless the provider documents otherwise.",
   "CME Euro FX futures (6E) are exchange-traded contracts with a standard size of 125,000 euros. Their volume and order-book data describe the centralized futures venue. 6E is a useful reference for exchange-based participation, but it does not include the whole global spot EUR/USD market.",
   "The original 2009 VZO paper notes the limitation of applying the method to forex when the available volume data are delayed. In modern research, make the data source and delay explicit. A VZO built on 6E futures volume is not a VZO of all spot EUR/USD activity."
  ]},
  {title:"2. The relative-rate framework",body:[
   "EUR/USD expresses the value of one euro in US dollars. The pair is affected by relative expectations for ECB and Federal Reserve policy, expected real and nominal rates, inflation, growth, fiscal risk, external balances and global risk appetite.",
   "If expected US rates rise relative to euro-area rates, the rate differential may support the dollar and pressure EUR/USD, all else equal. But the pair can still rise if the news is less hawkish than priced, if euro-area expectations improve, or if risk flows dominate short-term rate repricing.",
   "Think in relative terms. A strong US data release is not automatically bullish USD if the market expected an even stronger release or had already built an extreme USD-long position. Track the surprise, revisions, rate-market reaction and the spot/futures basis."
  ]},
  {title:"3. Historical lens: the euro's launch",body:[
   "The euro was introduced as book money on 1 January 1999, with the Eurosystem and ECB monetary-policy framework beginning at that time. Euro banknotes and coins followed on 1 January 2002. This history matters because EUR/USD is not just a chart symbol: it reflects a shared monetary system and multiple national economies under a common central bank.",
   "During stress episodes, the pair can be pulled by differences between a common monetary policy and the fiscal/credit conditions of individual member states. Watch sovereign spreads, banking stress and ECB response alongside US policy expectations.",
   "For order-flow work, inspect when 6E liquidity is concentrated, how spreads respond around Europe and US data, and whether a futures move is confirmed in the spot feed you use."
  ]}
 ],
 exercise:"Build a paired study of a 6E futures feed and one EUR/USD spot feed for five sessions. Compare close direction, volume regime, spread if available, VZO and timestamp alignment. Record where the feeds disagree and explain the venue-coverage limitation.",
 test:"Can a positive 6E VZO establish that total global EUR/USD spot flow is buyer-initiated? Why or why not?"
},
{
 id:8, title:"ZN and ZB: Treasury futures, yields and delivery mechanics", short:"Connect the order book with interest-rate duration, the yield curve and CTD.", level:"Applied market study", time:"3–4 hours",
 objective:"You will understand why Treasury futures move opposite to yields and why contract delivery mechanics matter.",
 lessons:[
  {title:"1. Price and yield move in opposite directions",body:[
   "A fixed-coupon bond's price is the present value of its future cash flows. When market yields rise, existing fixed cash flows are discounted at a higher rate, so the bond price falls. When yields fall, the price generally rises. Duration approximates price sensitivity to a small yield change; convexity describes the curvature of the price-yield relationship.",
   "ZN is the CME/CBOT 10-Year US Treasury Note futures contract. ZB is the US Treasury Bond futures contract commonly associated with the 30-year sector. Both have a $100,000 face-value contract unit. ZN's minimum outright tick is 1/2 of 1/32 point ($15.625); ZB's is 1/32 point ($31.25). Always verify current specifications for the contract you trade.",
   "Treasury futures do not simply represent one fixed cash bond. Deliverable baskets and conversion factors link futures to eligible securities. The cheapest-to-deliver (CTD) security can dominate futures pricing, and the identity of the CTD can change."
  ]},
  {title:"2. The macro transmission chain",body:[
   "The front end of the curve is often more sensitive to central-bank policy expectations. The 10-year and 30-year sectors also reflect expected future short rates, inflation, real growth, term premium, Treasury supply and demand, and hedging flows.",
   "A stronger-than-expected inflation report can lift yields and pressure ZN/ZB prices. But the impact depends on the composition of inflation, the prior expectation, positioning, auction supply, risk sentiment and whether the news changes the expected policy path.",
   "The 30-year bond generally has greater duration exposure than the 10-year note, but actual risk depends on the deliverable basket and CTD. ZN and ZB can react differently to curve steepening or flattening, so avoid assuming that a single direction signal transfers one-for-one."
  ]},
  {title:"3. Delivery, CTD and the short's option",body:[
   "US Treasury futures are physically deliverable. The short position has choices over which eligible security to deliver and when to deliver within the contract rules. Each eligible security has a conversion factor based on its coupon, maturity and a standardized yield assumption. The invoice price uses the futures settlement price, conversion factor and accrued interest.",
   "The CTD is the eligible security that is most economical for the short to deliver. The futures contract can track the CTD more closely than a generic 10-year or 30-year yield series. Basis and implied repo analysis matter when studying relative value, hedging and delivery economics.",
   "Around roll periods, auctions, coupon supply, quarter-end balance-sheet effects and delivery windows, the market's microstructure can change. A volume spike may reflect a roll or hedge rebalance rather than a new directional view."
  ]},
  {title:"4. Historical lens: March 2020",body:[
   "The March 2020 dash for cash showed that even the deepest government-bond markets can experience acute liquidity stress. Investors sought cash and intermediaries faced constraints; price movements and Treasury-market liquidity did not behave like a simple safe-haven textbook example.",
   "For your research, this is a reminder that a high-quality asset is not immune to market-structure stress. During a liquidity event, bid-ask spreads, depth, price impact, cash-futures basis and dealer intermediation can matter as much as the macro story.",
   "Treat ZN and ZB separately. Compare their order-book depth, intraday volume distribution, spread behaviour, yield sensitivity and cross-curve relative moves. A common macro shock can produce different responses along the curve."
  ]}
 ],
 exercise:"Choose a ZN and a ZB contract month. Record the current CTD and conversion factor from a reliable source, identify the key US macro event calendar for your sample, and compare returns in futures ticks versus yield changes. Do not mix a continuous futures price with a single CTD's cash yield without documenting the mapping.",
 test:"Why can ZN futures price track the CTD security rather than a generic constant-maturity 10-year yield series?"
},
{
 id:9, title:"Multi-horizon decision architecture", short:"Turn the measurements into a disciplined sequence of questions.", level:"Advanced", time:"3 hours",
 objective:"You will build a decision framework that distinguishes regime, location, urgency, response and invalidation.",
 lessons:[
  {title:"1. A sequence of questions, not a single signal",body:[
   "Start with the instrument and data source. Ask: what venue is this, what contract month is this, what volume does this feed represent, and what session is being observed? If those facts are unknown, stop interpreting the indicator.",
   "Next, classify the broader environment. Is the market trending, ranging, event-driven, rolling or under liquidity stress? Then inspect slow VZO and longer P50 references. This establishes context, not an entry instruction.",
   "Then inspect fast VZO, bar range, close location, volume expansion, bid/ask delta and book changes. Ask whether urgent flow is producing price progress or being absorbed. Finally define what observation would invalidate the hypothesis."
  ]},
  {title:"2. A matrix for one selected bar",body:[
   "Build one readout for the same timestamp: VZO(14/36/72), close P50(20/50/100), volume P50 if a valid volume-at-price distribution exists, current close relative to each P50, bar range, volume percentile, delta and top-of-book/depth changes.",
   "The matrix is not a voting system. Three positive readings do not equal three independent sources if they all derive from the same close and volume. Identify shared inputs and dependence. A bar-direction VZO and a close median are both related to price history; they should not be counted as independent proof of demand.",
   "Separate descriptive state from decision rules. 'VZO(14)=+58' is a state description. 'Buy when VZO exceeds +50' is a rule. A rule requires a precise entry timestamp, exit, stop, transaction cost, position sizing, benchmark and statistical test."
  ]},
  {title:"3. Regime-conditional interpretation",body:[
   "In a range, +40/−40 can be useful boundaries to test for overextension, provided the range is independently identified. In a trend, a VZO pullback that holds above the opposite boundary may be more informative than an overbought/oversold label. In a news shock, the first print may be distorted by spread widening and thin depth.",
   "When fast VZO disagrees with slow VZO, describe the disagreement. When close is above P50(20) but below P50(100), describe the horizons. Do not silently turn disagreement into a direction prediction.",
   "Write the expected mechanism, the observation that should occur if the hypothesis is right, and the observation that would prove it wrong. Decision quality improves when invalidation is explicit."
  ]}
 ],
 exercise:"Create a one-page 'selected bar report' for 20 bars chosen before knowing their future outcomes. Include source/venue, timeframe, session, VZO(14/36/72), P50(20/50/100), delta/depth if available, hypothesis, invalidation and subsequent outcome.",
 test:"Which of your dashboard values are genuinely independent observations, and which share the same OHLCV inputs?"
},
{
 id:10, title:"Research design, backtesting and model governance", short:"Test whether the framework adds information after realistic costs.", level:"Advanced / Capstone", time:"4–6 hours",
 objective:"You will produce a reproducible research report with robust definitions, out-of-sample testing and implementation constraints.",
 lessons:[
  {title:"1. Specify the data before the hypothesis",body:[
   "Record provider, venue, symbol, contract month, roll adjustment, timestamp timezone, daylight-saving treatment, bar construction, session template, missing bars, volume definition and whether the series is final or provisional. Exchange volume, OTC tick volume and CFD volume must not be silently pooled.",
   "For multi-contract futures, define whether the study uses individual delivery months, a volume-rolled series, or a back-adjusted continuous series. Roll dates affect price and volume. Avoid stitching together a single synthetic series and then pretending it was one contract all along.",
   "Keep a clean distinction between bar-based OHLCV features, transaction-level data, order-book data and macroeconomic data. Each has a different observation time and availability."
  ]},
  {title:"2. No look-ahead and no selection leakage",body:[
   "A signal calculated from a completed bar may only be used after that bar has closed. A chart may display the final high, low, close and volume only after the bar is complete. If you decide intrabar, you need intrabar updates and a model that accounts for the fact the final candle is not yet known.",
   "If you select parameters after inspecting the entire sample, the reported performance is contaminated by selection. Use chronological train/validation/test splits, walk-forward evaluation, and a final holdout that is not repeatedly queried.",
   "Define a baseline before testing. If VZO+P50 only appears useful after trying dozens of periods, thresholds, instruments and exits, quantify the multiple-testing risk and seek a fresh sample."
  ]},
  {title:"3. Execution realism and statistical reporting",body:[
   "Include spread, commission, exchange fees, slippage, market impact, order type, partial fills, roll costs and event slippage. A limit order can fail to fill; a market order can pay through multiple levels. Do not price every hypothetical entry at the bar close unless that is an executable rule.",
   "Report sample size, average return, median return, distribution tails, win rate, payoff ratio, maximum drawdown, time in market, exposure, turnover, adverse/favourable excursion and performance by regime. Use confidence intervals or resampling when appropriate.",
   "The capstone is successful when another researcher can reproduce the data preparation, indicator values, timestamps, rule, costs and results. A plausible chart story is not evidence of an edge."
  ]}
 ],
 exercise:"Write a mini-research protocol and test one claim only: for example, whether VZO(14) crossing back above −40 has different forward-return and adverse-excursion distributions when VZO(72)>0 versus VZO(72)≤0. Specify a baseline, horizon, costs, test split and rejection criteria.",
 test:"What would convince you that an apparent VZO/P50 effect is an artifact of data choice, regime selection or execution assumptions?"
}
];