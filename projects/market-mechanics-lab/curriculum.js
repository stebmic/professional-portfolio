window.COURSE_MODULES = [
  {
    "id": 1,
    "title": "Theatre assessment: define the market you are actually observing",
    "short": "Establish the instrument, venue, data universe and intelligence confidence before interpreting a single bar.",
    "level": "Analyst qualification",
    "time": "3 hours",
    "objective": "Produce an instrument-and-data intelligence dossier that explains exactly what the observations represent, what is missing, and which conclusions the dataset can support.",
    "mission": "You are asked to brief a decision-maker on whether volume and price behaviour across GC, EUR/USD, ZN and ZB can be compared in one research model. The request appears simple; the datasets are not. Your task is to determine what each feed actually observes and where apparent agreement is false convergence.",
    "keyJudgment": "No indicator reading is admissible until its observation universe is defined. A chart symbol is not a data specification.",
    "keyJudgments": [
      "GC and ZN/ZB are exchange-traded futures with contract-month, roll and session considerations. XAU/USD and spot EUR/USD feeds are not equivalent to their exchange-traded futures references.",
      "A volume field may represent contracts, shares, ticks, quote updates, broker activity or a vendor transformation. The same label 'Volume' does not guarantee the same measurement.",
      "A continuous futures series can introduce roll effects, back-adjustment changes and contract migration. Researching a roll-adjusted price series while reading unadjusted volume without recording the construction can produce false findings.",
      "Your comparison must separate a common clock from a common market. Synchronised timestamps do not make two instruments' transactions or liquidity pools equivalent."
    ],
    "tasking": [
      "Construct a source register for every dataset: provider, venue, symbol, contract month, data type, volume field definition, timestamp timezone, session template, bar construction, delay, missing-data policy and contract-roll method.",
      "Create a market structure map for GC, XAU/USD, EUR/USD spot, CME 6E, ZN and ZB. State which data are centralized, fragmented, broker-specific, or derived.",
      "For each dataset, specify the strongest claim that can be made from OHLCV alone, the stronger claim requiring trade-level data, and the claim requiring order-book data.",
      "Audit at least ten randomly chosen timestamps against the original source or platform. Record missing bars, duplicated timestamps, abnormal volume, roll discontinuities and session breaks."
    ],
    "requiredOutputs": [
      "A one-page instrument coverage matrix.",
      "A field dictionary for OHLCV, tick volume, exchange volume, delta, open interest, MBP and MBO.",
      "A data-quality register with severity, consequence and remediation.",
      "A written admissibility statement: which research questions each dataset can and cannot support."
    ],
    "redTeam": [
      "Could a difference between spot EUR/USD VZO and 6E VZO be caused by venue coverage rather than a genuine difference in market pressure?",
      "What happens to the analysis if the timestamp is local broker time but the macro release time is UTC or New York time?",
      "Could a continuous futures roll create an apparent volume climax or a discontinuity in price percentiles?"
    ],
    "decisionStandard": "Do not proceed with a market-specific inference until the dataset has a documented source, volume meaning, session and contract construction. Unknown fields are labelled unknown, not guessed.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Establish the observation universe",
        "body": [
          "Your first deliverable is not a chart. It is a statement of what the chart measures. For every series, trace the instrument to its venue, contract, quote/trade source and aggregation method. A GC futures bar and a broker's XAU/USD bar may describe related price movements, but their volume numerators do not belong to the same transaction universe.",
          "For EUR/USD, distinguish the OTC spot feed from CME 6E futures. The latter provides a centralized exchange record for its own contract. It is not a consolidated tape of all global spot EUR/USD trading. A spot broker's tick count must be treated as that provider's activity measure unless a documented definition says otherwise.",
          "Your evidence register must include the date range, timezone, trading session, daylight-saving convention, roll methodology and bar construction. Do not normalize or merge until those fields are understood."
        ]
      },
      {
        "title": "Analytical brief 2 — Build the market's observation hierarchy",
        "body": [
          "Rank evidence by what it observes. OHLCV gives aggregated price path and bar-level activity. Time-and-sales gives individual executions and their time/price/size. Bid/ask-classified trade data adds an aggressor-side estimate or venue-defined side. MBP gives aggregated displayed depth by price. MBO reveals individual anonymous resting orders and queue structure. Open interest provides outstanding contract counts at a reporting point, not intraday directional flow.",
          "A stronger data source does not make every inference valid. MBO is more granular than MBP, but it still does not identify a trader's institution, beneficial owner, complete intent or hidden orders outside the feed. Your report must distinguish what is observed from what is inferred.",
          "Use an evidence ledger: observation, source, timestamp, transformation, inference, alternative explanation and confidence. This becomes the audit trail for every later market judgment."
        ],
        "formula": "Observation → Classification → Inference → Competing explanation → Decision"
      },
      {
        "title": "Analytical brief 3 — Build the instrument dossier",
        "body": [
          "For GC, record contract month, multiplier, tick size, venue session, settlement and roll practice. For XAU/USD, identify the broker or OTC source and volume field. For EUR/USD, document the spot venue/feed separately from 6E. For ZN and ZB, record contract month, delivery basket, CTD reference, conversion factor, roll and session.",
          "The purpose is not to memorize specifications. It is to prevent a risk-unit error, a false data comparison or a liquidity interpretation that ignores the contract. Your dossier should make it possible for another analyst to reproduce the series without asking you what you meant by 'Gold hourly volume'."
        ]
      }
    ],
    "exercise": "Submit the instrument dossier for GC, XAU/USD, EUR/USD spot, 6E, ZN and ZB. Include one worked example showing how a roll, timezone mismatch or different volume definition could create a false analytical conclusion.",
    "test": "Present the three most consequential data limitations in your current trading/research setup. Rank them by how much they could distort a decision."
  },
  {
    "id": 2,
    "title": "Volume intelligence: measure effort, response and market impact",
    "short": "Convert raw activity into a time-of-day-normalized assessment of participation and price response.",
    "level": "Analyst qualification",
    "time": "3–4 hours",
    "objective": "Produce a volume-regime model that differentiates ordinary activity, exceptional activity, price progress, failed progress and liquidity stress.",
    "mission": "A market prints a volume spike. One analyst calls it institutional accumulation; another calls it panic distribution. Neither has measured the expected activity for that time of day or the price response per unit of flow. You must adjudicate the competing assessments.",
    "keyJudgment": "The intelligence question is not 'Was volume high?' It is 'How unusual was activity for this instrument and session, and what price response did that activity purchase?'",
    "keyJudgments": [
      "Raw volume must be benchmarked against the same instrument, contract phase, session and time-of-day bucket.",
      "A high activity reading with large directional progress has a different signature from high activity with negligible progress, even before delta or depth are introduced.",
      "Range, close location, spread, depth and time-to-recover after a shock are separate dimensions of the response.",
      "Volume per price increment and price impact per unit of aggressive volume are descriptive efficiency measures, not proof of participant identity."
    ],
    "tasking": [
      "Create a time-of-day relative-volume baseline. Compare the current bar's volume with the median and percentile distribution for the same time bucket over a fixed historical sample.",
      "Calculate volume percentile, volume z-score or robust median ratio. Explain why the selected statistic is appropriate for skewed volume distributions.",
      "Measure price response: range in ticks, close location within range, net progress over the next defined interval, and—where delta exists—ticks of price progress per unit of aggressive volume.",
      "Build an effort-response classification table: high effort/high progress; high effort/low progress; low effort/high progress; low effort/low progress. State at least two explanations for each cell.",
      "Separate ordinary session opening/closing activity, scheduled macro releases, contract rolls and expiry effects from abnormal activity."
    ],
    "requiredOutputs": [
      "Relative-volume model and documented baseline.",
      "A 30-session event table with volume percentile, range, close location and forward price response.",
      "An effort-response dashboard with explicit definitions.",
      "A 2-page assessment of three unusual volume events, each with competing explanations."
    ],
    "redTeam": [
      "Would your 'volume climax' still be unusual after comparing it with the same five-minute period on the last 20 sessions?",
      "Could high volume with no net progress be a two-sided auction rather than absorption by one dominant participant?",
      "Could price move sharply on low volume because displayed liquidity was thin rather than because directional conviction was high?"
    ],
    "decisionStandard": "A volume event may be classified as exceptional only after an appropriate baseline. A directional interpretation requires price response and, where claimed, order-flow evidence.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Establish the normal activity distribution",
        "body": [
          "Build a conditional baseline instead of comparing all bars indiscriminately. A GC 08:30 New York five-minute bar should be benchmarked against comparable 08:30 bars, not against the overnight session. The same principle applies to the London and New York trading windows in 6E, and the cash-open, data-release and Treasury-auction windows for ZN/ZB.",
          "For each time bucket, calculate median volume, 75th/90th/95th percentiles, interquartile range and the current observation's percentile. Volume distributions are often skewed; a robust median ratio can be more interpretable than a mean-based z-score when a few event bars dominate the history.",
          "Maintain separate baselines for pre-release, release, post-release, regular session and roll/expiry windows. If the sample is small, report that weakness instead of pretending the percentile is stable."
        ],
        "formula": "Relative Volume = Current Bar Volume / Median Volume for the matched time bucket"
      },
      {
        "title": "Analytical brief 2 — Quantify the response purchased by activity",
        "body": [
          "For each event, record the bar's high-low range in ticks, close location within the range, net price change, next-5-bar and next-20-bar progress, and adverse excursion. If trade-level aggressor data exists, add buy-initiated and sell-initiated volume separately. If it does not, do not manufacture delta from candle colour.",
          "A useful descriptive metric is price impact per unit of classified aggressive flow: absolute mid-price change divided by aggressive traded quantity over a defined interval. Use it only where the aggressor classification and interval boundaries are documented. Compare pre-event, event and post-event values.",
          "A second useful comparison is price progress per 1,000 contracts for futures. This measures how much movement the market produced per unit of activity, but it is contract-specific and should not be compared across GC, 6E, ZN and ZB without a defensible risk or tick normalization."
        ],
        "formula": "Impact Efficiency = |Δ Midprice in ticks| / Aggressive Volume\n\nUse only when classified trade-side data exists."
      },
      {
        "title": "Analytical brief 3 — Diagnose four effort-response regimes",
        "body": [
          "High activity/high progress may indicate initiative flow meeting insufficient opposing liquidity; it can also be a news repricing where liquidity providers reprice rather than passively absorb. High activity/low progress may be consistent with absorption, two-sided trade, inventory transfer or a temporary balance zone. Additional order-flow evidence is needed to distinguish them.",
          "Low activity/high progress may indicate a thin book, quote withdrawal, stop-triggered movement or a small number of urgent orders traversing shallow depth. Low activity/low progress may simply be a balanced or inactive period. Do not describe any cell as accumulation/distribution without evidence about execution direction and subsequent price acceptance.",
          "For each classification, write the disconfirming observation. A hypothesis about absorption should weaken if price subsequently accepts beyond the supposed absorbing level and no replenishment is observed."
        ]
      }
    ],
    "exercise": "Build a matched-time relative-volume baseline for one instrument and timeframe. Select 30 high-activity events. For each, classify the effort-response regime and write two competing explanations. Identify which additional dataset would decide between them.",
    "test": "Choose one bar with 2.4× its time-of-day median volume but only two ticks of net progress. Give an assessment, two alternative explanations and three observations that would change your confidence."
  },
  {
    "id": 3,
    "title": "Order-flow reconstruction: rebuild the auction from executions and the book",
    "short": "Move from indicator interpretation to event-by-event reconstruction of aggressive flow, liquidity consumption and replenishment.",
    "level": "Advanced analyst",
    "time": "4 hours",
    "objective": "Reconstruct market events using trade classification, bid/ask delta, footprint, depth changes and price response; distinguish confirmed observations from absorption hypotheses.",
    "mission": "At a key reference price, aggressive buying accelerates. Price does not advance. Offers keep appearing at the same level. Your task is to determine whether the market is absorbing buyer urgency, whether the offer is simply replenishing, whether data classification is misleading, or whether the observation is too weak to support a judgment.",
    "keyJudgment": "An order-flow conclusion requires a sequence: aggressor activity, available opposing liquidity, execution/replenishment behaviour, and subsequent price acceptance or rejection.",
    "keyJudgments": [
      "Delta is defined by a specific aggressor-side classification method. Your report must state whether the feed provides exchange-side classification or a vendor inference.",
      "A positive delta is not a bullish outcome. The price response determines whether aggressive buyers obtained progress.",
      "Absorption is a candidate explanation when aggressive flow repeatedly executes into liquidity without commensurate price progress; it is not established by a single footprint imbalance.",
      "MBP and MBO have different observability. Aggregated depth cannot reconstruct individual queue behaviour with the same precision as order-level data."
    ],
    "tasking": [
      "For a selected 3–10 minute event, align time-and-sales, bid/ask quotes, footprint and order-book updates. Confirm timezones and feed timestamps.",
      "Calculate ask-traded volume, bid-traded volume, net delta, delta ratio, cumulative delta and the price change over identical intervals.",
      "At the suspected absorption level, record displayed size before executions, quantity executed, replenishment, cancellation, spread change, queue depletion and price response.",
      "Classify each event as observed execution, observed displayed-liquidity change, inferred replenishment, or hypothesis. Do not collapse these categories.",
      "Reconstruct the sequence before, during and after the event; determine whether price accepted beyond the level, rejected it, or remained balanced."
    ],
    "requiredOutputs": [
      "A synchronized event timeline with 1-second or best-available resolution.",
      "A footprint/delta exhibit and order-book exhibit.",
      "An event reconstruction with evidence citations to timestamps and records.",
      "A judgment: absorption candidate, initiative continuation, liquidity withdrawal, two-sided auction, or indeterminate."
    ],
    "redTeam": [
      "Does the vendor classify aggressor side by trade-at-bid/ask, tick rule, or another method? What happens to trades inside the spread?",
      "Could apparent replenishment be a new order from a different participant rather than the same seller refreshing?",
      "What would the price need to do after the observed buying for the absorption thesis to be considered wrong?"
    ],
    "decisionStandard": "Do not use 'absorption' as a synonym for low price progress. Require classified aggressive volume, a price-level context, repeated execution or replenishment evidence, and a defined acceptance/rejection test.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Rebuild the aggressor-side tape",
        "body": [
          "Start with the event window and the reference price. For every execution, preserve timestamp, price, size, trade condition and the side-classification source. Where trades execute at the ask, they are commonly classified as buyer-initiated; at the bid, commonly seller-initiated. Trades inside the spread, quote changes and feed latency can make classification uncertain. Keep an unclassified bucket rather than forcing every print into buy or sell.",
          "Calculate delta for exactly the same event interval as the price response. Δ = ask-traded volume − bid-traded volume. Record gross ask and bid volume as well as net delta: a near-zero delta can conceal very large two-sided activity.",
          "Build the event timeline in chronological order. Do not align bar close values with intrabar events without preserving when each datum became available."
        ],
        "formula": "Delta(t) = Ask-initiated traded volume(t) − Bid-initiated traded volume(t)\n\nDelta ratio = Delta / (Ask volume + Bid volume)"
      },
      {
        "title": "Analytical brief 2 — Test the absorption hypothesis",
        "body": [
          "A candidate absorption sequence has four observations: aggressive volume directed at one side; substantial executions at or through a price; limited price progress relative to the effort; and subsequent evidence that the level continues to hold or the opposing side takes control. A large positive delta that stalls at the offer is a starting clue, not the final judgment.",
          "With MBO, inspect order-level additions, modifications, cancellations and executions at the price. With MBP, inspect aggregate quantity and order count where provided, but do not claim to know whether the same individual order replenished. A reduction in displayed size could be execution or cancellation; a restored total may consist of new orders.",
          "Measure the consequence: does price eventually break the level and sustain trade beyond it, or reject and move away? Define acceptance before looking at the outcome, such as consecutive closes, time-at-price or volume beyond the level. Select a criterion suited to the instrument and bar size."
        ],
        "formula": "Absorption candidate = high classified aggressive volume + constrained price progress + persistent opposing liquidity evidence\n\nThis is a testable event pattern, not an actor identity."
      },
      {
        "title": "Analytical brief 3 — Distinguish consumption, cancellation and replenishment",
        "body": [
          "When an offer disappears, ask whether it was executed, cancelled, modified or displaced by a price change. When depth returns, ask whether the returned quantity represents new orders, refreshed quantity, implied liquidity or a feed aggregation effect. A screenshot before and after the event is insufficient to reconstruct the sequence.",
          "CME MBO disseminates individual anonymous order and queue information, while MBP aggregates quantity by price. MBO is better suited to queue reconstruction, but both remain anonymous and neither reveals ultimate beneficial ownership or all hidden liquidity.",
          "Your report should show the event sequence and confidence. If the feed lacks order IDs or enough depth updates, write 'persistent displayed offer at price' rather than 'same seller reloaded'."
        ]
      }
    ],
    "exercise": "Choose one historical GC or 6E event where price repeatedly tests a level. Reconstruct the trade-side and book sequence. Produce a timestamped exhibit and a one-page judgment. If you do not have MBO, state exactly which conclusions are impossible.",
    "test": "Construct a case where positive delta and falling price are both possible without a feed error. Explain which observations would separate active seller control from passive absorption."
  },
  {
    "id": 4,
    "title": "Execution economics: patient liquidity versus urgent demand",
    "short": "Infer the cost and urgency of execution from order choice, spread, queue and market impact — without pretending to know who the trader is.",
    "level": "Advanced analyst",
    "time": "3–4 hours",
    "objective": "Build an execution-behaviour assessment that identifies when the market is paying for immediacy, when liquidity is being supplied, and when adverse selection changes the economics of waiting.",
    "mission": "A participant needs to execute a large position before a deadline. The market is near a volume P50 reference. One strategy waits with a passive limit; another crosses the spread and consumes depth. You must quantify the trade-off and decide what observable evidence says about execution urgency.",
    "keyJudgment": "Patient and urgent behaviour should be inferred from execution choices and market response, not assigned as permanent identities to classes of traders.",
    "keyJudgments": [
      "A resting limit order supplies displayed liquidity, but its fill is uncertain and may carry adverse-selection risk.",
      "A marketable order seeks immediacy, crossing the spread and potentially consuming multiple levels. Its cost includes spread, slippage and market impact.",
      "The market can shift from passive to urgent behaviour within the same participant's execution programme.",
      "A volume P50 is a price-distribution reference; it is not evidence that an actor's reservation price or execution benchmark is located there."
    ],
    "tasking": [
      "Reconstruct a hypothetical buy programme using passive limit, marketable limit and market orders. Measure fill probability, average execution price, time-to-complete, missed quantity and price movement during execution.",
      "Calculate quoted spread, effective spread and implementation shortfall against a documented arrival price. Include unfilled opportunity cost where applicable.",
      "Measure the depletion and replenishment of depth at the best bid/offer and at the next price levels. Identify the point at which the execution switches from passive to marketable.",
      "Create behavioural signatures for patient liquidity provision and urgent liquidity consumption, then list confounders such as hedging, stop execution, spread arbitrage and algorithmic slicing.",
      "Test whether the observed urgency is concentrated around a time constraint, macro release, margin/risk event or loss of displayed liquidity."
    ],
    "requiredOutputs": [
      "Execution comparison table for passive, marketable-limit and market orders.",
      "A cost decomposition: spread, slippage, market impact, fees and missed-fill opportunity cost.",
      "A market-behaviour assessment with confidence and alternative explanations.",
      "An execution policy recommendation tied to liquidity state and urgency, not a generic order-type preference."
    ],
    "redTeam": [
      "Could aggressive buying represent a hedge rather than a directional long view?",
      "Could a passive order be withdrawn because the information set changed, not because its owner never wanted the trade?",
      "Can you infer a participant's time horizon or inventory pressure from the observed execution alone?"
    ],
    "decisionStandard": "Describe observable execution behaviour and its cost. Do not claim to identify institutional intent, a specific participant, or a reservation price from price and volume alone.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Quantify the price of immediacy",
        "body": [
          "For a buy, compare the arrival mid or arrival offer with the volume-weighted average execution price. For a sell, compare the arrival mid or arrival bid with the execution price. Preserve the benchmark time and quote state; otherwise your implementation-shortfall calculation is not reproducible.",
          "Separate the quoted spread from effective spread and market impact. A market order can fill quickly but pay through several levels. A passive limit can reduce explicit spread cost while failing to execute or being filled just before the market moves against it.",
          "Your task is to explain which cost the participant is minimizing: price concession, completion risk, signalling risk, market impact, or time. These objectives can conflict."
        ],
        "formula": "Implementation Shortfall (buy) = Average Fill Price − Arrival Price\n\nReport unfilled quantity and opportunity cost separately; do not hide it in average fill."
      },
      {
        "title": "Analytical brief 2 — Identify execution signatures",
        "body": [
          "A patient buyer may post at the bid, maintain queue priority, replenish or improve the price slowly. An urgent buyer may lift the offer repeatedly, accept spread, consume multiple price levels and tolerate impact to complete. These are behaviours visible in the order/event sequence, not proof that a particular firm is trading.",
          "A passive order can be opportunistic, inventory-driven or part of an algorithm with a deadline. An urgent order can be a hedge, stop, portfolio rebalance, arbitrage leg or risk reduction. The same market participant may display both behaviours at different moments.",
          "Build a confidence-weighted assessment. State the most likely execution mode, what supports it, which alternative remains plausible and what additional data would discriminate."
        ]
      },
      {
        "title": "Analytical brief 3 — The relationship with P50",
        "body": [
          "Place a volume P50, a time-series close P50 and the current best bid/offer on the same price scale. Observe whether trades cluster on one side of the volume median, whether the median shifts as new volume enters, and whether aggressive executions produce progress away from or back through the reference.",
          "Do not say 'price-sensitive buyers are defending P50' unless you have direct, repeated evidence of bids being posted/maintained at the level and executions occurring there. The percentile itself is a distribution statistic, not a displayed order or a trader's limit price.",
          "A useful question is whether the price distribution is migrating: is the volume median moving with price, remaining anchored while price departs, or moving in response to new acceptance? Then compare that migration with aggressor flow and depth."
        ],
        "formula": "Volume P50 = first price p where cumulative volume at prices ≤ p reaches 50% of total profile volume"
      }
    ],
    "exercise": "Compare two execution paths for a simulated 500-contract buy in ZN: (A) passive bid work over 20 minutes; (B) marketable execution over 90 seconds. Use realistic historical depth if available. Calculate completion, average price, implementation shortfall, adverse selection and missed-fill cost. State which path is preferable under three different urgency constraints.",
    "test": "What observable evidence supports the statement 'the market became urgent'? What evidence would be needed before claiming the urgency came from a particular participant type?"
  },
  {
    "id": 5,
    "title": "VZO intelligence assessment: reproduce Khalil, then test the zones",
    "short": "Audit the original VZO construction, multi-period readings, thresholds, regime dependence and failure cases.",
    "level": "Advanced model analyst",
    "time": "4 hours",
    "objective": "Reproduce the source methodology, identify implementation divergences and construct a regime-conditional interpretation of VZO(14/36/72).",
    "mission": "A report states that VZO +60 indicates exhaustion and that a reversal is imminent. You are asked to approve or reject that conclusion for GC, EUR/USD, ZN and ZB. Your task is to establish what +60 actually measures, whether the implementation matches the source, and what context is needed before a decision.",
    "keyJudgment": "VZO is an exponentially smoothed, close-direction-signed activity ratio. It is a measure of the distribution of signed bar activity under a specified sign rule, not direct aggressor delta, institutional inventory or a reversal probability.",
    "keyJudgments": [
      "Use the exact sign convention: Sign(Close − prior Close) × selected activity measure. An unchanged close contributes zero signed activity.",
      "The activity input may differ by platform and aggregation. Published TradeStation code uses a volume/tick selection rule; MetaStock code illustrates a separate implementation path. Record the variant used.",
      "+40/−40 are the principal overbought/oversold boundaries in the published exposition; +60/−60 are extreme zones. A zone label does not determine whether the current trend is exhausted.",
      "Read VZO(14), VZO(36) and VZO(72) at the same bar as fast, intermediate and slow signed-activity regimes. They are related measures, not independent votes.",
      "A VZO reading near zero can be noisy; thresholds and regime filters must be tested for the instrument and interval."
    ],
    "tasking": [
      "Write the exact VZO equation, input conventions, EMA seeding and warm-up policy. Reconcile your platform with the published implementation before interpreting any chart.",
      "Calculate VZO(14/36/72) for every completed bar using only observations available by that bar. Record all three at the selected bar.",
      "Classify observations into range, trend, news shock, roll/expiry and liquidity-stress regimes. Compare how often ±40 and ±60 are reached in each regime.",
      "Test at least four statements separately: extreme reading predicts reversal; extreme reading predicts continuation; return through ±40 is informative in a range; a slow VZO regime conditions the fast VZO signal.",
      "Inspect the sign rule's edge cases, zero-close-change bars, missing volume, abnormal ticks, contract rolls and data-source changes."
    ],
    "requiredOutputs": [
      "A VZO implementation note with formula, input field, source references and numerical parity tests.",
      "A selected-bar table for 14/36/72 with regime classification.",
      "A threshold-event study for ±40 and ±60 by instrument and regime.",
      "A conclusion that separates descriptive classification from predictive evidence."
    ],
    "redTeam": [
      "Does your implementation give a zero signed contribution when Close equals the previous Close?",
      "If the slow VZO is negative and the fast VZO is +65, what has changed and what remains unresolved?",
      "If +60 is followed by continued price extension, was the signal wrong, or did you misuse the range-market interpretation in a trend?",
      "Would the result survive a different volume source or a change in the lookback?"
    ],
    "decisionStandard": "Do not call a VZO extreme a reversal signal unless the regime, data construction, price response and a tested conditional outcome support that claim.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Source-fidelity audit",
        "body": [
          "Khalil's VZO assigns the selected activity measure a sign derived from the change in close. The compact implementation form is R(t)=Sign(C(t)−C(t−1))×MV(t), VP=EMA(R,N), TV=EMA(MV,N), VZO=100×VP/TV. When the close is unchanged, Sign(0)=0 and the signed contribution is zero.",
          "The published TradeStation code reproduced in Traders' Tips uses MV = AbsValue(Volume) on data compression at daily or higher and Ticks on intraday data. Other platform implementations use the supplied volume field directly. Do not silently assume all implementations are identical: document whether your input is trade volume, tick count, tick volume or another series.",
          "Check EMA initialization. For parity testing, use a controlled dataset and compare each EMA line, not only the final VZO. Document whether the platform seeds from the first observation, an initial SMA or another convention."
        ],
        "formula": "R(t) = Sign(C(t) − C(t−1)) × MV(t)\nVP(t) = EMA(R(t), N)\nTV(t) = EMA(MV(t), N)\nVZO(t) = 100 × VP(t) / TV(t)\n\nSign(0) = 0"
      },
      {
        "title": "Analytical brief 2 — Zone assessment under regime",
        "body": [
          "Treat +40 and −40 as overbought/oversold zones in the VZO framework; +60 and −60 denote extremes. Then ask whether the market is trending, ranging or responding to a shock. In a range, a move beyond ±40 followed by a return through the boundary may describe a failed directional excursion. In a strong trend, VZO can remain in its positive or negative half for extended periods; the same reading may be trend participation, not exhaustion.",
          "For a selected bar, distinguish level, direction of change and persistence. VZO(14)=+62 is a level; a rising VZO from +35 to +62 is a change; repeated closes with VZO above +40 indicate persistence. These are different statements and should not be collapsed.",
          "The later Khalil/Steckler source materials also show +15 and −5 as additional trend/strategy reference levels in some implementations. Do not confuse those with the ±40 and ±60 overbought/oversold bands or assume they are universal."
        ],
        "formula": "Fast state: VZO(14) | Intermediate state: VZO(36) | Slow state: VZO(72)\n\nAt one timestamp, report the triplet and each value's change from the prior bar."
      },
      {
        "title": "Analytical brief 3 — Design the VZO event study",
        "body": [
          "Define the event before measuring the outcome. Example: first completed-bar cross above +60 after at least ten bars below +40. Define the decision price, forward horizons, maximum favourable/adverse excursion, and the regime label as it was known at the event time. Do not use a future trend label to classify the event.",
          "Compare conditional results against unconditional returns and against a simple baseline such as close-to-close momentum or a price-only range/trend rule. Report sample size and confidence intervals. Separate trend and range samples; a pooled average can conceal opposite conditional behaviours.",
          "If fast, medium and slow VZO all use the same underlying bars, they are correlated transformations of one source. Treat the triplet as a state vector, not three independent confirmations."
        ]
      }
    ],
    "exercise": "Rebuild the exact VZO formula and test an 8-bar hand-calculation, including one unchanged close. Then run an event study for first crosses above +60 and below −60 on one market. Split outcomes by slow VZO sign and by independently defined trend/range regime. Produce a two-page assessment with results that would falsify your initial view.",
    "test": "At the same bar: VZO(14)=+66, VZO(36)=+24, VZO(72)=−8. Give a source-accurate key judgment, two competing explanations and the next three measurements you require. Do not label it an automatic sell."
  },
  {
    "id": 6,
    "title": "P50 intelligence: locate the centre of price and the centre of traded volume",
    "short": "Distinguish rolling close medians from volume-at-price medians and test their migration across horizons.",
    "level": "Advanced model analyst",
    "time": "3–4 hours",
    "objective": "Build a percentile framework that can place the selected bar against several historical price distributions and a valid volume-at-price distribution.",
    "mission": "A market report says that price is 0.6 ATR above P50, so price-sensitive buyers must be waiting below. You are asked to assess whether that conclusion is supported. Reconstruct what P50 was calculated from, what it means, and what additional evidence is needed to assess participant behaviour near it.",
    "keyJudgment": "P50 locates the median of a defined sample. Its meaning depends entirely on the population being ranked: bars, closes, trades, or traded volume by price.",
    "keyJudgments": [
      "P50 of closes is the median of the last N bar closes. Every bar contributes one observation regardless of traded volume.",
      "Volume-at-price P50 is the price level where cumulative executed volume reaches 50% of the distribution. It requires price-level volume, not just OHLCV candles.",
      "VWAP is a volume-weighted mean; POC is the highest-volume price bin; P50 is the median. These may occupy different price levels.",
      "A volume distribution does not disclose trader identity, order intent, aggressor side, or a participant's reservation price.",
      "The same price reference can act differently in an auction depending on whether price is accepted, rejected, traversed quickly, or repeatedly traded without progress."
    ],
    "tasking": [
      "Calculate P50(close,20/50/100) at every completed bar. Record each value and the current close's distance in ticks and ATR units.",
      "Construct a genuine volume-at-price distribution from tick/footprint or vendor profile data. Calculate its P50 separately from VWAP and POC.",
      "Compare developing session volume P50 with fixed prior-session P50 and rolling P50(close). Record reference migration, sample window and reset rules.",
      "For each test of a P50 reference, capture trade-side volume, spread, depth, price impact and post-test acceptance/rejection where available.",
      "Test whether P50 location adds information after controlling for trend, volatility, time of day and the VZO triplet."
    ],
    "requiredOutputs": [
      "A percentile definition sheet specifying the sample population and window.",
      "A one-bar percentile panel with P50(close,20/50/100), volume P50, VWAP and POC where available.",
      "A reference-migration study across at least 20 sessions.",
      "A decision note that separates a statistical price reference from observed resting liquidity or inferred actor preference."
    ],
    "redTeam": [
      "Does your 'volume P50' assign candle volume to a price proxy? If so, why is that not a true volume-at-price calculation?",
      "Would the reference move materially if the profile reset at session open instead of using a rolling 24-hour window?",
      "Can you identify price-sensitive actors from a P50 chart alone? What direct data would be required?"
    ],
    "decisionStandard": "Every percentile statement must name the sample, window, weighting, price increment and session/reset rule. Never use P50 as proof of resting orders or participant identity.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Declare the percentile population",
        "body": [
          "P50(close,N) takes N completed bar closes, sorts them and selects the median. With an even sample count, use the documented middle-pair convention. It is a time-series statistic. It answers: where is the centre of the recent sequence of bar closes?",
          "Volume P50 sorts price levels and accumulates the executed volume at each level. It answers: at what price has half of the observed volume traded at or below? A valid calculation requires an actual price-volume distribution, such as trade-level transactions or an exchange/vendor footprint/profile with a documented binning method.",
          "A whole candle's OHLCV volume does not disclose the intrabar price distribution. Weighting each close by its total bar volume creates a weighted median of bar closes, not a true intrabar volume-at-price P50. The lab must label these separately."
        ],
        "formula": "P50(close,N) = median of N completed closes\n\nP50(volume-at-price) = first p where Σ V(price ≤ p) ≥ 0.5 × Σ V"
      },
      {
        "title": "Analytical brief 2 — Separate P50, VWAP and POC",
        "body": [
          "Calculate the same session's P50 volume, VWAP and POC. VWAP is the volume-weighted mean price. POC is the highest-volume price bin. P50 is the median price of the volume distribution. A skewed distribution can separate all three.",
          "For rolling close medians, keep the sample length fixed and calculate the current close's distance in ticks and in ATR units. For session profiles, document whether the profile is developing, completed, composite or anchored to a specific event.",
          "Track reference migration. A P50 that moves with price indicates the centre of the observed distribution is changing. A static prior-session reference provides a different comparison. Do not mix a rolling window and a session-reset profile under the same label."
        ]
      },
      {
        "title": "Analytical brief 3 — Test the reference as an auction location",
        "body": [
          "When price reaches a volume P50, record the approach path, time spent at the level, volume executed through it, delta, spread, depth and the price's subsequent acceptance or rejection. A quick traverse with little trade differs from repeated two-sided execution and replenishment.",
          "To argue that patient liquidity is present at a level, observe displayed resting orders and their lifecycle. A volume P50 itself is not an order. To argue that urgent flow is pushing price through the level, measure classified marketable executions and resulting price impact.",
          "Your output should state whether the reference acted as a centre of trade, a point of balance, a point of rejection or no statistically useful level in the tested sample."
        ]
      }
    ],
    "exercise": "Use one completed GC or 6E session with price-level volume. Calculate P50 volume, VWAP, POC and close P50(20/50/100). Record 20 subsequent tests of these references and measure time-at-price, delta, spread and post-test response. State which reference best explains the auction and whether that result survives a second sample.",
    "test": "Your chart shows close P50(20)=101.25, close P50(100)=103.80 and volume P50=102.10. Current price is 102.60. What exactly can be inferred, and what must not be inferred?"
  },
  {
    "id": 7,
    "title": "One-bar intelligence fusion: VZO × P50 × order flow across horizons",
    "short": "Produce a single-timestamp market situation assessment without double-counting correlated evidence.",
    "level": "Senior analyst",
    "time": "4 hours",
    "objective": "Fuse the fast/medium/slow VZO state, multi-window P50 references, volume distribution, aggressor flow, liquidity response and market regime into a defensible assessment.",
    "mission": "At a single selected 15-minute close, your desk receives six indicator readings and a footprint snapshot. A colleague counts five bullish readings and one bearish reading and declares a high-conviction long. You must determine whether those readings are independent, whether the market is accepting higher prices, and which evidence is decisive.",
    "keyJudgment": "The selected bar is a state estimate, not a voting contest. First identify regime and data source, then map participation, price location and auction response; only then state a decision.",
    "keyJudgments": [
      "VZO(14/36/72) are overlapping transformations of the same close/volume sequence. Their agreement is persistence across horizons, not independent confirmation.",
      "P50(close,20/50/100) are nested price-history references. Their agreement also reflects common data.",
      "Delta, depth changes and price impact provide additional dimensions, but they are not independent of market events and may share feed or classification errors.",
      "A high VZO with low price progress can be a candidate exhaustion/absorption state; a high VZO with strong progress may reflect initiative continuation. Regime and order-flow context decide which hypothesis is more plausible.",
      "The memo must record a primary judgment, confidence, alternatives, invalidation and monitoring plan."
    ],
    "tasking": [
      "Select a completed bar. Freeze the snapshot at its close; do not use any future data in the initial assessment.",
      "Record VZO(14/36/72), changes from the prior bar, P50(close,20/50/100), close-to-reference distances in ticks/ATR, volume P50 if available, VWAP and POC.",
      "Add relative volume percentile, bar range, close location, bid/ask delta, spread and depth/replenishment if the data source supports them.",
      "Classify evidence into: regime/context; directional activity; price location; liquidity/auction response; and data confidence. Mark shared inputs to prevent double-counting.",
      "Write the primary judgment and two competing hypotheses. Specify the next observation that would increase or decrease confidence."
    ],
    "requiredOutputs": [
      "A standard selected-bar intelligence sheet at one timestamp.",
      "A causal multi-horizon dashboard and explanation of input dependence.",
      "A market situation assessment with bottom line up front, confidence, evidence, alternatives and invalidation.",
      "A monitoring plan that identifies which new events would change the judgment."
    ],
    "redTeam": [
      "Which of the six values derive from the same input data? Have you counted one price move multiple times?",
      "What evidence supports the claim that aggressive flow is being absorbed rather than simply failing to find follow-through?",
      "What would make you withdraw the current judgment before the next bar closes?"
    ],
    "decisionStandard": "The analytical product must separate state description from prediction, identify correlated inputs, define invalidation before the outcome, and state what data would change the assessment.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Build the one-bar state vector",
        "body": [
          "At timestamp t, record the completed-bar values: VZO(14), VZO(36), VZO(72); the prior-bar change of each; close P50(20), P50(50), P50(100); close-to-P50 distances in ticks and ATR units; volume P50, VWAP and POC where a valid profile exists; relative volume; range; close location; delta; spread; and depth changes.",
          "Keep all values synchronized to the same information cut-off. If the decision is made at bar close, do not allow a developing next-bar quote or a revised macro data point to leak into the snapshot. Preserve the source and timestamp for each field.",
          "Create a five-layer view: regime; signed activity; distribution location; execution/liquidity; data confidence. These layers organize evidence without pretending that each field is independent."
        ],
        "formula": "State Vector(t) = {VZO14, VZO36, VZO72, P50c20, P50c50, P50c100, P50vol, Δ, Depth, Spread, RVOL, Regime}"
      },
      {
        "title": "Analytical brief 2 — Diagnose cross-horizon disagreement",
        "body": [
          "Example simulation: VZO(14)=+62, VZO(36)=+21, VZO(72)=−7. The fast horizon is strongly positive, the intermediate horizon modestly positive and the slow horizon still negative. The correct first judgment is that recent close-signed activity has shifted positive inside a longer negative history. It is not yet a trend reversal.",
          "Suppose at the same bar price is above P50(close,20) but below P50(close,100). The short price sequence has recovered above its near-term centre while remaining below the longer-window centre. That is a short-horizon recovery inside a weaker long-horizon distribution, unless the independent regime model says otherwise.",
          "Now add positive delta but only one tick of progress, with repeated offer replenishment. This raises an absorption or supply-restoration hypothesis. It does not prove seller identity or guarantee reversal. The next decision point is whether price accepts above the replenished offer and whether the delta/impact relationship changes."
        ]
      },
      {
        "title": "Analytical brief 3 — Write the judgment, not the indicator commentary",
        "body": [
          "Start with the bottom line: 'The evidence indicates a short-term positive activity impulse within a still-negative longer-horizon structure; the auction is not yet accepting higher prices.' Then state confidence and the facts that support it. Keep each inference traceable to an exhibit.",
          "Provide two alternatives: (A) emerging reversal supported by improving medium-horizon VZO and sustained acceptance above P50(50); (B) countertrend rally being absorbed at supply, supported by poor price impact and repeated offer replenishment. State the discriminating observation for each.",
          "Define invalidation and next monitoring action. Examples: a completed close above the reference with sustained trade and improved impact weakens the absorption thesis; a return below near-term P50 with delta reversal weakens the recovery thesis. Thresholds must be pre-specified and tested on the market/timeframe."
        ]
      }
    ],
    "exercise": "Complete 30 frozen one-bar assessments on one instrument. For each, record all fields, a bottom-line judgment, confidence (low/moderate/high), two alternatives, invalidation and outcome after 5/20 bars. Review the cases where your confidence exceeded the evidence.",
    "test": "Using the simulated readings in the brief, write a 120-word bottom-line assessment. Include one primary judgment, one alternative, one confidence statement and one explicit invalidation."
  },
  {
    "id": 8,
    "title": "Gold and EUR/USD: cross-market intelligence under macro repricing",
    "short": "Analyse GC/XAUUSD and EUR/USD/6E as distinct market structures responding to common macro information.",
    "level": "Market specialist",
    "time": "4 hours",
    "objective": "Build separate market models for Gold and EUR/USD, then test how macro repricing appears in prices, rates, dollar relationships, volume and order flow.",
    "mission": "A US inflation release surprises the market. Gold rises, the dollar initially strengthens, and 6E futures show high volume with a positive VZO. The desk asks whether this is a coherent macro repricing, temporary liquidity dislocation, or a positioning squeeze. Your job is to reconstruct the sequence and report what is known.",
    "keyJudgment": "A macro headline is not a market explanation. Identify the surprise relative to expectations, the rate/FX transmission, positioning and execution response in each instrument separately.",
    "keyJudgments": [
      "GC futures volume and spot XAU/USD broker activity are not interchangeable; select one as the primary activity dataset and use the other only as a corroborating price reference.",
      "EUR/USD spot is fragmented OTC activity; CME 6E is a centralized futures venue with its own volume and depth. The two should be synchronized and compared, not blended.",
      "Gold's response depends on the real-rate, dollar, reserve-demand, investment-flow and risk channels; a safe-haven narrative alone is insufficient.",
      "EUR/USD responds to relative ECB/Fed expectations, not isolated US news. The surprise, revisions, rate differentials and market pricing determine the transmission."
    ],
    "tasking": [
      "Create an event timeline for three historical US CPI or FOMC events and one ECB event. Record consensus, actual, revision, surprise, time and initial market response.",
      "For GC, align price/volume with Treasury real yields, nominal yields and the dollar index. State which relationships are contemporaneous, lagged or unstable across events.",
      "For EUR/USD, compare the chosen OTC spot feed with CME 6E futures volume/delta. Record basis/lead-lag carefully and the limitations of each venue.",
      "At the event time, evaluate VZO(14/36/72), P50 references, relative volume, spread, delta, price impact and post-event acceptance.",
      "Write separate Gold and EUR/USD assessments, then a cross-market consistency judgment. Do not force one interpretation across both instruments."
    ],
    "requiredOutputs": [
      "Gold market-structure and macro-transmission sheet.",
      "EUR/USD spot versus 6E data-coverage sheet.",
      "Three event reconstructions with release surprise and order-flow response.",
      "A cross-market intelligence brief showing where Gold, dollar, rates and EUR/USD confirm or contradict one another."
    ],
    "redTeam": [
      "Could the first Gold move reflect real-yield repricing while the dollar move reflects a liquidity squeeze?",
      "Could a positive 6E VZO be generated by close-direction-signed volume without positive ask-side delta?",
      "Are you analysing actual release surprise or only the direction of the headline number?"
    ],
    "decisionStandard": "A macro-market judgment must identify the transmission channel, the surprise relative to priced expectations, the instrument's data coverage and the execution response. A correlation is not a causal mechanism.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Gold: build the transmission map",
        "body": [
          "For GC, map the event through real yields, nominal yields, inflation compensation, the dollar, central-bank reserve demand and risk positioning. Record the sequence: pre-release liquidity and positioning; first post-release price impulse; change in spread/depth; VZO and delta response; price acceptance; subsequent session.",
          "A rise in nominal yields does not imply a uniform Gold response. If real yields fall while nominal yields rise because inflation compensation increases, the opportunity-cost channel may be different from a rise driven by real yields. A dollar move may also be offset by a larger real-rate or risk-premium move.",
          "Keep the spot XAU/USD series separate from the GC contract data. The spot quote can help compare price behaviour, but the GC order book and contract volume are the exchange-measured activity evidence for that futures venue."
        ]
      },
      {
        "title": "Analytical brief 2 — EUR/USD: relative policy, fragmented spot and 6E",
        "body": [
          "Build a relative-rate event sheet: ECB policy expectations, Fed policy expectations, two-year yield differential, inflation and growth surprises, sovereign/banking risk and global dollar demand. A US data release is bullish USD only relative to what was expected and already priced.",
          "Use 6E futures for centralized exchange volume and order-book reconstruction. Use your selected spot feed for the price series you actually trade. Align timestamps and record basis/lead-lag; do not label broker tick volume as consolidated EUR/USD volume.",
          "If the spot feed and 6E disagree, first inspect timestamps, session, contract roll, liquidity and source definitions. Only then propose genuine cross-venue divergence."
        ]
      },
      {
        "title": "Analytical brief 3 — Historical regime case: the 1971 Gold window and the euro launch",
        "body": [
          "The suspension of dollar convertibility into Gold in August 1971 is a regime-change case: monetary institutions and reserve rules alter the structural demand framework. The lesson is not a directional signal; it is that the market's macro transmission model can change when the monetary regime changes.",
          "The euro's introduction as book money in 1999 and cash changeover in 2002 created a common currency across multiple economies. EUR/USD therefore expresses relative monetary conditions between a monetary union and the United States, while internal euro-area sovereign and banking conditions can still influence the common currency.",
          "Use historical anecdotes to formulate hypotheses, not to claim repeated causality. Your event study should identify which macro channel was active in each sample."
        ]
      }
    ],
    "exercise": "Choose three CPI/FOMC events for GC and three ECB/Fed events for EUR/USD. Build an event matrix with surprise, real yield, dollar, price, VZO triplet, P50 location, relative volume and—where available—delta/depth. Write two separate market judgments and one cross-market conclusion.",
    "test": "Gold rises while real yields fall and the dollar rises. Give two plausible explanations and identify the next data you need before choosing between them."
  },
  {
    "id": 9,
    "title": "Treasury futures intelligence: ZN, ZB, curve, CTD and auction microstructure",
    "short": "Translate yield-curve repricing and delivery economics into futures price, volume and order-flow assessments.",
    "level": "Market specialist",
    "time": "4–5 hours",
    "objective": "Produce a ZN/ZB report that links macro rate shocks to duration exposure, CTD/basis, curve dynamics, liquidity and contract roll.",
    "mission": "A strong Treasury auction is followed by a rally in ZN while ZB lags. A colleague interprets positive VZO across both as confirmation of a common bullish bond trade. You must test whether the move is a parallel rally, curve reconfiguration, CTD/basis distortion, auction-flow effect or contract-roll event.",
    "keyJudgment": "Treasury futures are not generic yield charts. Their behaviour reflects the curve, duration, deliverable basket, CTD, basis, positioning and the execution venue.",
    "keyJudgments": [
      "ZN and ZB have different duration and tick-risk characteristics. Compare in ticks, basis points, DV01 or another appropriate risk unit, not raw price changes alone.",
      "Futures prices generally move inversely to yields, but the relationship to a generic constant-maturity yield series is mediated by the contract's deliverable basket and CTD.",
      "The cheapest-to-deliver security, conversion factor, implied repo and delivery option can influence the futures/cash basis.",
      "Auction supply, dealer balance-sheet conditions, roll and delivery windows can produce volume spikes that are not a simple directional macro vote."
    ],
    "tasking": [
      "For the selected ZN and ZB contracts, record delivery month, eligible basket, current CTD, conversion factor, basis, implied repo and roll schedule from documented sources.",
      "Map the yield curve across 2Y/5Y/10Y/30Y sectors and classify the event as parallel move, steepening, flattening, butterfly or localized sector repricing.",
      "Calculate futures price changes in ticks and estimate DV01-equivalent risk for the selected contract/CTD. Record CTD identity and assumptions used.",
      "Study 10 Treasury auctions and major macro releases. Compare pre-event/post-event volume, VZO triplet, delta, spread, depth, cash-futures basis and price response.",
      "Separate outright directional activity from calendar spreads, curve trades, basis positions and hedging flows where the available data permit."
    ],
    "requiredOutputs": [
      "ZN/ZB contract, CTD and basis reference sheet.",
      "Curve-regime classification and event study.",
      "A relative-value exhibit comparing ZN and ZB in risk-normalized units.",
      "A market assessment that separates cash/futures basis, auction flow, macro duration repricing and technical price action."
    ],
    "redTeam": [
      "Could ZN and ZB VZO agree because both close higher, while the curve trade is still a flattening or steepening?",
      "Could a volume spike be dominated by calendar spread roll rather than outright direction?",
      "Does the CTD or basis change explain a futures move that the generic constant-maturity yield does not?"
    ],
    "decisionStandard": "Do not issue a Treasury directional assessment without a curve view, CTD/contract context and an explicit distinction between outright, relative-value and basis flows.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Reconstruct the yield-curve event",
        "body": [
          "Classify the move using multiple maturities. A 2s10s steepener and a 10s30s flattener can occur together; a single 10-year yield cannot summarize the curve. Record the rate changes and the event catalyst.",
          "Map ZN and ZB futures price changes to their CTD/cash references. A contract's futures price is influenced by deliverable basket, conversion factors, basis and delivery economics. The CTD can change, especially when relative carry and repo conditions move.",
          "Separate outright futures price, cash yield, basis and calendar spread activity. A futures volume increase alone cannot tell you which of these books is being adjusted."
        ]
      },
      {
        "title": "Analytical brief 2 — Auction and delivery microstructure",
        "body": [
          "For each auction, record the offering size, tenor, bid-to-cover, indirect/direct dealer take-up where available, tail/stop-through versus when-issued, and the market's response before and after the result. Interpret the result against expectations, not as an isolated label such as 'strong'.",
          "Around roll and delivery windows, track volume migration across delivery months, open interest, calendar spreads and the CTD. A continuous chart may hide which contract actually traded and whether activity is outright or spread-related.",
          "For MBO/MBP, inspect depth and price impact in the active contract. Be precise about whether order-book data cover the outright contract only or the relevant spread/strategy book."
        ]
      },
      {
        "title": "Analytical brief 3 — Translate the curve into a risk-normalized judgment",
        "body": [
          "ZN and ZB do not have identical price sensitivity. Use tick value, DV01, CTD duration and contract specifications to compare risk. When analysing a common macro shock, report the response in futures ticks and a defensible DV01-equivalent measure.",
          "A ZN rally with a weaker ZB rally may indicate curve reconfiguration, long-end supply/term-premium pressure or CTD/basis effects rather than a contradiction in the VZO. Your assessment must identify which explanation fits the observable curve and basis evidence.",
          "Conclude with the dominant mechanism and what would falsify it: a change in curve shape, CTD/basis normalization, auction response or a subsequent order-flow reversal."
        ]
      }
    ],
    "exercise": "Reconstruct ten auction or CPI/FOMC events for ZN and ZB. Record curve changes, contract month, CTD, basis, VZO triplet, P50 references, relative volume and depth. Produce one outright and one relative-value assessment; clearly identify which evidence distinguishes them.",
    "test": "ZN and ZB both show positive VZO(14), but ZN outperforms while the 10s30s curve flattens. Explain why the VZO agreement does not establish a parallel bullish Treasury move."
  },
  {
    "id": 10,
    "title": "Decision architecture: research validation, trade thesis and executive brief",
    "short": "Convert market observations into a falsifiable, cost-aware and auditable decision process.",
    "level": "Senior decision-maker / capstone",
    "time": "5–7 hours",
    "objective": "Deliver a complete market intelligence product: bottom line, key judgments, evidence, alternatives, confidence, action conditions, invalidation, risk and post-event review.",
    "mission": "You are responsible for a decision brief on one of four markets. The desk has competing interpretations of the same volume/order-flow evidence. Your task is to decide what the evidence supports, define a conditional plan and state clearly what would make you stand down.",
    "keyJudgment": "The quality of the decision is determined by the traceability of the evidence, calibration of confidence, explicit alternatives, executable conditions and the quality of the review — not by whether the market later happened to move in your favour.",
    "keyJudgments": [
      "A descriptive market state, a predictive hypothesis and an execution instruction are three different products.",
      "Every hypothesis must have a baseline, a measurable outcome, a defined horizon and a failure condition.",
      "A backtest must be causal, include costs and use chronological validation. A good in-sample story is not evidence of an operational edge.",
      "The executive brief must say what is known, what is likely, what is unresolved, and what decision is justified now."
    ],
    "tasking": [
      "Select one instrument and one market regime. Declare the primary data source and prove the implementation of VZO/P50 calculations.",
      "Write a falsifiable hypothesis using VZO multi-horizon state, P50 location and order-flow response. Define the feature timestamp, event trigger, forward horizon and outcome metric.",
      "Construct a chronological research split and a baseline. Include transaction fees, spread, slippage, market impact, unfilled limit orders and futures roll costs as applicable.",
      "Run robustness tests across parameter sets, time periods, regimes and at least one related instrument. Report sample size, confidence interval, drawdown, adverse excursion and turnover.",
      "Prepare an executive decision brief with action conditions, stand-down conditions, invalidation, exposure/risk limits and the evidence required for an updated judgment.",
      "After the outcome is known, complete a post-mortem distinguishing a good process/bad outcome from a bad process/good outcome."
    ],
    "requiredOutputs": [
      "A reproducible research protocol and dataset manifest.",
      "A causal event study/backtest with baseline and cost model.",
      "A one-page executive market intelligence brief.",
      "A decision checklist and monitoring plan.",
      "A post-event review with model changes recorded and justified."
    ],
    "redTeam": [
      "Did you choose the parameters after seeing the outcomes? If so, where is the truly untouched holdout?",
      "Does the strategy assume a limit fill simply because price touched the level?",
      "Would the judgment still stand if the order-flow feed had a classification error or the contract was rolling?",
      "What exact observation changes the decision from act to wait, or from wait to stand down?"
    ],
    "decisionStandard": "A capstone passes only if another analyst can reproduce the data, calculation, inference, decision conditions and cost assumptions without asking for undocumented judgment calls.",
    "lessons": [
      {
        "title": "Analytical brief 1 — Separate state, hypothesis and action",
        "body": [
          "State: what is observable now? Hypothesis: what mechanism could explain it? Action: what conditions justify allocating risk? Keep these layers separate. 'VZO(14) is +61' is state. 'Aggressive buying is being absorbed at an offer' is a hypothesis. 'Do not initiate until price accepts above the reference and impact improves' is an action condition.",
          "Write the hypothesis in a falsifiable form. Example: 'When VZO(14) crosses above +40 while VZO(72) remains negative and price is below P50(close,100), the next 10-bar return distribution differs from the unconditional baseline only when delta/price impact is positive and sustained.' This statement can be tested and rejected.",
          "Define the observation time and the forward horizon. No future data can be used in the signal. Define the exact close, next-bar execution assumption, stop, exit, and conditions for no trade."
        ]
      },
      {
        "title": "Analytical brief 2 — Research and execution governance",
        "body": [
          "Use chronological train, validation and holdout sets. Keep the final holdout untouched during feature/parameter selection. Compare the model with unconditional returns and simpler baselines. Report how many parameter combinations were tried to make the chosen one look good.",
          "Include commissions, exchange fees, spread, slippage, market impact, queue position, partial fills, unfilled opportunities and roll costs. A touched limit price does not guarantee a fill. Market orders should be charged the actual available depth or a conservative slippage model.",
          "Report sample size, mean/median, tails, hit rate, payoff ratio, exposure, turnover, maximum drawdown, adverse/favourable excursion and performance by regime. Use confidence intervals or resampling where appropriate."
        ]
      },
      {
        "title": "Analytical brief 3 — Write for the decision-maker",
        "body": [
          "Use a fixed order: Bottom Line Up Front; Key Judgments; What Happened; Mechanism Assessment; Evidence and Confidence; Competing Explanations; Decision Conditions; Invalidation; Monitoring; Data Limitations. The first paragraph should state the actual judgment, not describe the chart.",
          "For every key judgment, mark confidence as low, moderate or high and state why. Confidence should reflect source quality, evidence completeness, causal plausibility and the strength of alternatives—not conviction or eloquence.",
          "Record the decision that was justified at the time. Later outcome review must not rewrite the original evidence. Preserve the original snapshot and compare the forecast with realized behaviour."
        ],
        "formula": "Executive brief standard:\nBOTTOM LINE → KEY JUDGMENTS → EVIDENCE → ALTERNATIVES → CONFIDENCE → DECISION CONDITIONS → INVALIDATION → MONITORING"
      }
    ],
    "exercise": "Produce a complete capstone on GC, 6E/EURUSD, ZN or ZB. Use at least 60 market sessions or a justified event sample. Include a frozen data manifest, one-bar multi-horizon assessments, one tested hypothesis, baseline, out-of-sample result, cost assumptions, alternative explanations and an executive decision brief. Do not recommend a live position without documented execution and risk rules.",
    "test": "Write the bottom line of your capstone in no more than 100 words. It must state what the evidence supports, what remains unresolved, what you would do now, and the exact condition that invalidates the judgment."
  }
];
