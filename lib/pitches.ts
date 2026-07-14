// Single source of truth for all pitches. Add a pitch by appending to
// PITCHES; every page, stat, and chart derives from this file.

export type Rating = "LONG" | "SHORT" | "WATCH";

export interface CompRow {
  ticker: string;
  name: string;
  pe: number | null;
  evEbitda: number | null;
  revGrowth: string;
  note: string;
}

export interface RiskRow {
  risk: string;
  mitigant: string;
}

export interface DCFDefaults {
  revenueBase: number; // $B, trailing twelve months
  growthRate: number; // % per year, years 1 to 5
  fcfMargin: number; // % of revenue
  wacc: number; // %
  terminalGrowth: number; // %
  netCash: number; // $B (negative = net debt)
  sharesOut: number; // millions
}

export interface Pitch {
  slug: string;
  ticker: string;
  company: string;
  rating: Rating;
  conviction: "High" | "Medium" | "Low";
  horizon: string;
  pitchDate: string; // ISO date, the accountability timestamp
  sample?: boolean; // marks framework-demo pitches
  oneLiner: string;
  situation: string;
  complication: string;
  thesis: { title: string; body: string }[];
  catalysts: { window: string; event: string }[];
  risks: RiskRow[];
  kpis: string[];
  comps: CompRow[];
  compsAsOf: string;
  dcf: DCFDefaults;
  targets: { bear: number; base: number; bull: number };
}

export const PITCHES: Pitch[] = [
  {
    slug: "costco-quality-compounder",
    ticker: "COST",
    company: "Costco Wholesale",
    rating: "LONG",
    conviction: "Medium",
    horizon: "12 to 18 months",
    pitchDate: "2026-07-06",
    sample: true,
    oneLiner:
      "A membership annuity mispriced as a retailer: renewal economics, untapped fee power, and e-commerce mix shift support durable double-digit earnings growth.",
    situation:
      "Costco operates roughly 900 warehouses with industry-leading inventory turns and a membership model that converts retail traffic into a subscription revenue stream. Renewal rates have held above 90% worldwide and above 92% in North America for over a decade, through recessions, inflation spikes, and the e-commerce transition.",
    complication:
      "The market prices Costco like a defensive staple at a premium multiple, and bears argue the valuation leaves no room for error: comparable-sales growth is normalizing post-inflation, and the stock's multiple has expanded well beyond its ten-year average. The debate is whether the premium is froth or structurally earned.",
    thesis: [
      {
        title: "Membership is an underpriced annuity",
        body: "Membership fees fall almost entirely to operating income. The fee increase cycle (historically every 5 to 6 years) remains a lever the market persistently undermodels, and the executive-tier mix shift raises average fee per member without a headline increase.",
      },
      {
        title: "Unit economics still have runway",
        body: "International warehouses generate returns on capital comparable to the US at less than a third of the density. A 25 to 30 warehouse annual cadence compounds square footage mid-single digits with proven site-selection discipline.",
      },
      {
        title: "Mix shift quietly raises margins",
        body: "Kirkland Signature penetration, ancillary businesses (pharmacy, optical, travel), and retail media are all structurally higher margin than the core box. None requires heroic assumptions; together they add basis points every year against a famously conservative management guide.",
      },
    ],
    catalysts: [
      { window: "0 to 3 months", event: "Monthly comparable-sales releases confirming traffic-led growth" },
      { window: "3 to 12 months", event: "Membership fee increase announcement (cycle timing suggests it is due)" },
      { window: "6 to 18 months", event: "Retail media contribution becoming visible in gross margin commentary" },
    ],
    risks: [
      {
        risk: "Multiple compression if rates rise or staples de-rate",
        mitigant: "Position sized for a 15% drawdown; earnings growth alone supports high-single-digit IRR at a de-rated multiple",
      },
      {
        risk: "Comparable-sales deceleration below 4%",
        mitigant: "Traffic (not ticket) drives Costco comps; membership growth is the leading indicator to monitor monthly",
      },
      {
        risk: "Fee increase delayed beyond 2027",
        mitigant: "Thesis does not require it in year one; executive-tier mix shift provides interim fee-per-member growth",
      },
    ],
    kpis: [
      "Worldwide renewal rate (quarterly, must hold above 90%)",
      "US traffic comps (monthly)",
      "Paid household member growth (quarterly)",
      "E-commerce comparable sales (monthly)",
    ],
    comps: [
      { ticker: "COST", name: "Costco", pe: 52, evEbitda: 30, revGrowth: "+7%", note: "Premium justified by renewal annuity" },
      { ticker: "WMT", name: "Walmart", pe: 38, evEbitda: 18, revGrowth: "+5%", note: "Closest scale comp, lower membership mix" },
      { ticker: "BJ", name: "BJ's Wholesale", pe: 24, evEbitda: 13, revGrowth: "+6%", note: "Pure club comp, regional footprint" },
      { ticker: "TGT", name: "Target", pe: 15, evEbitda: 8, revGrowth: "+1%", note: "Illustrates the non-membership discount" },
    ],
    compsAsOf: "Sample figures entered at pitch date for framework demonstration",
    dcf: {
      revenueBase: 275,
      growthRate: 8,
      fcfMargin: 3.0,
      wacc: 8.0,
      terminalGrowth: 3.0,
      netCash: 5,
      sharesOut: 444,
    },
    targets: { bear: 780, base: 1050, bull: 1240 },
  },
  {
    slug: "microsoft-ai-tollroad",
    ticker: "MSFT",
    company: "Microsoft",
    rating: "LONG",
    conviction: "High",
    horizon: "12 to 24 months",
    pitchDate: "2026-07-15",
    oneLiner:
      "An AI toll-road hiding inside a software annuity: Azure share gains and Copilot upsell monetize the AI capex the market treats as a leak.",
    situation:
      "Microsoft runs the broadest enterprise software franchise there is — Windows, Microsoft 365, Azure, LinkedIn, GitHub, and security — on roughly $280B of revenue with high-90s% gross retention on commercial subscriptions. Azure is the #2 public cloud, still growing near 30%, and Copilot is being embedded across an installed base of 400M+ paid M365 seats.",
    complication:
      "The stock trades at a premium (mid-30s forward earnings) just as AI capital spending has exploded past $80B a year, compressing free cash flow. The central debate is whether AI monetization ever justifies the build-out, or whether this is a capex bubble dressed up as growth.",
    thesis: [
      {
        title: "Azure is a durable share-gainer",
        body: "Enterprise cloud migration is still under 40% penetrated, and Azure's native AI services (the OpenAI models, Foundry) are a differentiated on-ramp competitors can't easily match. Consumption growth and remaining performance obligations are monitorable leading indicators, not faith.",
      },
      {
        title: "Copilot is a price increase in disguise",
        body: "Layering ~$30/seat of AI onto a 400M-seat base that already renews near 90% is the highest-ROIC upsell in software. Even modest attach rates compound average revenue per seat without any new customer acquisition.",
      },
      {
        title: "The capex is a moat, not a leak",
        body: "Owning AI datacenter capacity at Microsoft's scale is a barrier smaller rivals cannot fund. As utilization rises against today's depressed FCF margin, free cash flow normalizes upward — the spend front-loads a moat.",
      },
    ],
    catalysts: [
      { window: "0 to 6 months", event: "Quarterly Azure constant-currency growth holding or reaccelerating" },
      { window: "6 to 18 months", event: "Copilot seat count and ARPU disclosure quantifying the AI upsell" },
      { window: "12 to 24 months", event: "Capex growth decelerating as AI datacenters reach utilization, lifting FCF" },
    ],
    risks: [
      { risk: "AI capex overbuild with soft monetization", mitigant: "Azure backlog (RPO) and consumption trends are quarterly, falsifiable leading indicators — the thesis breaks visibly, not silently" },
      { risk: "Multiple compression on rates or an AI-sentiment reversal", mitigant: "Sized for a 20% drawdown; low-double-digit earnings growth alone supports the IRR at a de-rated multiple" },
      { risk: "Regulatory or OpenAI-relationship disruption", mitigant: "Revenue is diversified across five franchises; no single product or partner is load-bearing" },
    ],
    kpis: [
      "Azure constant-currency growth (quarterly)",
      "Commercial remaining performance obligations / backlog (quarterly)",
      "M365 Copilot seats and ARPU (as disclosed)",
      "Capex as % of revenue (trend)",
    ],
    comps: [
      { ticker: "MSFT", name: "Microsoft", pe: 34, evEbitda: 24, revGrowth: "+14%", note: "Premium for cloud + AI optionality on a subscription base" },
      { ticker: "GOOGL", name: "Alphabet", pe: 24, evEbitda: 16, revGrowth: "+12%", note: "Cheaper cloud comp with a Search overhang" },
      { ticker: "AMZN", name: "Amazon", pe: 38, evEbitda: 18, revGrowth: "+11%", note: "AWS peer, lower-margin retail mix" },
      { ticker: "ORCL", name: "Oracle", pe: 28, evEbitda: 20, revGrowth: "+9%", note: "Legacy-to-cloud comp, smaller AI footprint" },
    ],
    compsAsOf: "Author estimates as of July 15, 2026 — verify against live data before relying on multiples",
    dcf: { revenueBase: 280, growthRate: 15, fcfMargin: 32, wacc: 8.5, terminalGrowth: 3.5, netCash: 40, sharesOut: 7430 },
    targets: { bear: 350, base: 470, bull: 560 },
  },
  {
    slug: "visa-cash-disappearance-toll",
    ticker: "V",
    company: "Visa",
    rating: "LONG",
    conviction: "High",
    horizon: "18 to 36 months",
    pitchDate: "2026-07-15",
    oneLiner:
      "A toll on the disappearance of cash: an asset-light network that earns a fee on every transaction and takes none of the credit risk.",
    situation:
      "Visa operates the largest payments network on earth — well over $16T in annual volume — with 50%+ operating margins and no credit exposure (issuers hold the risk). It earns a small, recurring toll on each transaction, a two-sided network with the classic winner-take-most economics of a rail.",
    complication:
      "Three overhangs have pushed the multiple toward the low end of its history: interchange and regulatory pressure, fintech 'disintermediation' (account-to-account rails, real-time payments, stablecoins), and a maturing US card market. The question is whether the rails get bypassed.",
    thesis: [
      {
        title: "Cash-to-card conversion still has a long runway",
        body: "Most cross-border and emerging-market spend is still cash. Visa monetizes the secular shift to digital payments regardless of which bank or fintech app sits on top of the transaction.",
      },
      {
        title: "Disintermediation fears are overstated",
        body: "Visa increasingly is the rails fintechs build on — Visa Direct, tokenization, payouts. New flows (B2B, remittance, disbursements) expand the addressable market faster than account-to-account rails erode the core.",
      },
      {
        title: "Yield rises through mix and value-added services",
        body: "Cross-border (the highest-yield volume) and value-added services (fraud, data, consulting) grow faster than core payments, lifting revenue per dollar of volume even in a mature card market.",
      },
    ],
    catalysts: [
      { window: "0 to 6 months", event: "Cross-border volume growth sustaining above domestic" },
      { window: "6 to 18 months", event: "Value-added services revenue growth disclosed as a distinct, faster-growing line" },
      { window: "12 to 36 months", event: "Resolution of interchange litigation removing a valuation overhang" },
    ],
    risks: [
      { risk: "Adverse interchange or network regulation", mitigant: "Global diversification and value-added services growth offset US-specific pressure; no single market dominates the model" },
      { risk: "Consumer recession cutting payment volumes", mitigant: "Payment volume is defensive and staples-weighted; people keep buying groceries and fuel through downturns" },
      { risk: "Long-run stablecoin / A2A rails bypassing networks", mitigant: "Visa is integrating stablecoin settlement rather than ignoring it — participating in the new rails, not defending only the old" },
    ],
    kpis: [
      "Payments volume growth (quarterly)",
      "Cross-border volume ex intra-Europe (quarterly)",
      "Value-added services revenue growth",
      "Operating margin (stability above 50%)",
    ],
    comps: [
      { ticker: "V", name: "Visa", pe: 30, evEbitda: 24, revGrowth: "+10%", note: "Largest network, highest volume, no credit risk" },
      { ticker: "MA", name: "Mastercard", pe: 34, evEbitda: 27, revGrowth: "+11%", note: "Closest network comp, slightly faster, richer multiple" },
      { ticker: "AXP", name: "American Express", pe: 19, evEbitda: null, revGrowth: "+9%", note: "Closed loop but carries credit risk — different model" },
      { ticker: "PYPL", name: "PayPal", pe: 16, evEbitda: 11, revGrowth: "+7%", note: "Illustrates the discount the market puts on non-network payments" },
    ],
    compsAsOf: "Author estimates as of July 15, 2026 — verify against live data before relying on multiples",
    dcf: { revenueBase: 37, growthRate: 11, fcfMargin: 54, wacc: 8.0, terminalGrowth: 3.5, netCash: -4, sharesOut: 1950 },
    targets: { bear: 320, base: 430, bull: 500 },
  },
  {
    slug: "alphabet-mispriced-quality",
    ticker: "GOOGL",
    company: "Alphabet",
    rating: "LONG",
    conviction: "High",
    horizon: "12 to 24 months",
    pitchDate: "2026-07-15",
    oneLiner:
      "The widest moat in tech — Search, YouTube, and a now-profitable cloud — compounding through the AI transition, with Waymo and DeepMind as free options on top.",
    situation:
      "Alphabet owns Search, YouTube (the #1 platform by watch-time), a now-profitable Google Cloud, Android/Play, and Waymo, on ~$360B of revenue and a ~$90B net-cash balance sheet — a portfolio of category-leading businesses with few structural peers.",
    complication:
      "The market's recurring fear is that AI chatbots — including Alphabet's own Gemini — will cannibalize the Search ad auction that funds everything. That single narrative, 'AI will kill Search,' drives the sentiment swings in the stock more than the fundamentals do.",
    thesis: [
      {
        title: "Search disruption is overstated",
        body: "Google is embedding Gemini into Search (AI Overviews) while keeping the ad auction intact, and its distribution — Chrome, Android, default placements — is a moat. Query volume and commercial-intent monetization have held; the falsification test is public and quarterly.",
      },
      {
        title: "Cloud is an under-appreciated profit inflection",
        body: "Google Cloud has crossed into sustained operating profit with AI-driven demand. At scale, a profitable #3 cloud re-rates the entire sum-of-the-parts the market is currently ignoring.",
      },
      {
        title: "Optionality the market underwrites for free",
        body: "Waymo's autonomous-driving lead, DeepMind's research, and a ~$90B net-cash balance sheet funding aggressive buybacks are call options layered on top of the core advertising and cloud engines — upside the base thesis doesn't need to work.",
      },
    ],
    catalysts: [
      { window: "0 to 6 months", event: "Search revenue growth holding through AI Overviews rollout" },
      { window: "6 to 18 months", event: "Google Cloud operating margin expansion re-rating the SOTP" },
      { window: "6 to 24 months", event: "Accelerated buybacks against the net-cash pile; Waymo commercial milestones" },
    ],
    risks: [
      { risk: "AI-driven query shift genuinely erodes Search economics", mitigant: "Search revenue growth is reported quarterly and is the direct falsification test — the thesis is monitorable, not a leap of faith" },
      { risk: "Antitrust remedies (ad tech, default agreements)", mitigant: "The business is diversified; even a forced unbundling tends to surface, not destroy, sum-of-the-parts value" },
      { risk: "AI capex weighs on free cash flow", mitigant: "Same cloud-scale logic as the hyperscalers — capacity is a moat, and the net-cash balance sheet funds it without strain" },
    ],
    kpis: [
      "Search advertising revenue growth (quarterly)",
      "Google Cloud operating margin (quarterly)",
      "YouTube advertising + subscriptions growth",
      "Total operating margin",
    ],
    comps: [
      { ticker: "GOOGL", name: "Alphabet", pe: 24, evEbitda: 16, revGrowth: "+12%", note: "Mega-cap compounder; multiple swings on the Search-vs-AI debate" },
      { ticker: "MSFT", name: "Microsoft", pe: 34, evEbitda: 24, revGrowth: "+14%", note: "Cloud peer trading at a large premium" },
      { ticker: "META", name: "Meta Platforms", pe: 26, evEbitda: 16, revGrowth: "+16%", note: "Closest ads comp, re-rated after its own efficiency turn" },
      { ticker: "AMZN", name: "Amazon", pe: 38, evEbitda: 18, revGrowth: "+11%", note: "Cloud + ads comp on a richer multiple" },
    ],
    compsAsOf: "Author estimates as of July 15, 2026 — verify against live data before relying on multiples",
    dcf: { revenueBase: 360, growthRate: 12, fcfMargin: 24, wacc: 8.5, terminalGrowth: 3.5, netCash: 90, sharesOut: 12100 },
    targets: { bear: 320, base: 440, bull: 520 },
  },
  {
    slug: "asml-euv-chokepoint",
    ticker: "ASML",
    company: "ASML Holding",
    rating: "LONG",
    conviction: "High",
    horizon: "24 to 36 months",
    pitchDate: "2026-07-15",
    oneLiner:
      "The one company AI cannot be built without: the sole supplier of the EUV lithography that every leading-edge chip requires, with a decade-plus moat and an installed-base annuity.",
    situation:
      "ASML is the only company in the world that makes EUV lithography machines — the tools required to print leading-edge chips for TSMC, Samsung, and Intel. No EUV means no advanced AI silicon. On ~€30B+ of revenue it carries a deep order backlog and a ~90% attach of high-margin service and upgrades on its installed base.",
    complication:
      "Semiconductors are cyclical, export controls to China threaten a slice of revenue, and the stock swings violently on near-term order timing. Bears fixate on a China air-pocket and the next cyclical downturn.",
    thesis: [
      {
        title: "A monopoly on the critical bottleneck",
        body: "EUV — and now High-NA EUV — is a literal single-supplier chokepoint protected by a decade-plus R&D and supply-chain moat. AI compute demand structurally raises leading-edge wafer starts, and every one needs ASML.",
      },
      {
        title: "The installed base is an annuity",
        body: "Service, upgrades, and spares on a growing fleet generate recurring high-margin revenue that smooths the cycle and grows independent of new-tool order timing — the part of the model bears ignore.",
      },
      {
        title: "The 2030 model anchors a long runway",
        body: "ASML's own 2030 revenue and gross-margin targets imply years of double-digit compounding driven by AI-era leading-edge wafer demand — a structural growth path that the sharp cyclical swings in the stock tend to obscure.",
      },
    ],
    catalysts: [
      { window: "3 to 12 months", event: "Net bookings inflection — the leading indicator of the next up-cycle" },
      { window: "12 to 24 months", event: "High-NA EUV shipments and customer adoption ramping" },
      { window: "12 to 36 months", event: "AI-driven capex commitments from foundry customers converting to orders" },
    ],
    risks: [
      { risk: "A deeper or longer semiconductor downturn", mitigant: "The service annuity and multi-quarter backlog cushion revenue; the 24-36 month horizon is set to ride through the cycle, not time it" },
      { risk: "Escalating China export controls", mitigant: "China is a minority of backlog; leading-edge AI demand — not mature-node China sales — is the growth driver" },
      { risk: "Customer concentration (TSMC / Samsung / Intel)", mitigant: "Those customers' capex is underwritten by AI end-demand; concentration reflects the monopoly, it doesn't threaten it" },
    ],
    kpis: [
      "Quarterly net bookings",
      "Order backlog (euro value)",
      "Service + upgrade revenue growth",
      "Gross margin trajectory toward the 2030 model",
    ],
    comps: [
      { ticker: "ASML", name: "ASML", pe: 34, evEbitda: 26, revGrowth: "+15%", note: "Sole EUV supplier — no true peer for the monopoly" },
      { ticker: "AMAT", name: "Applied Materials", pe: 22, evEbitda: 16, revGrowth: "+8%", note: "Broad WFE comp, competitive segments" },
      { ticker: "LRCX", name: "Lam Research", pe: 24, evEbitda: 18, revGrowth: "+9%", note: "Etch/deposition comp, more cyclical exposure" },
      { ticker: "KLAC", name: "KLA Corp", pe: 26, evEbitda: 20, revGrowth: "+8%", note: "Process control, closest quality comp within WFE" },
    ],
    compsAsOf: "Author estimates as of July 15, 2026 — verify against live data before relying on multiples",
    dcf: { revenueBase: 32, growthRate: 16, fcfMargin: 27, wacc: 8.5, terminalGrowth: 3.5, netCash: 5, sharesOut: 394 },
    targets: { bear: 1550, base: 2200, bull: 2700 },
  },
  {
    slug: "eli-lilly-incretin-lead",
    ticker: "LLY",
    company: "Eli Lilly",
    rating: "LONG",
    conviction: "Medium",
    horizon: "24 to 48 months",
    pitchDate: "2026-07-15",
    oneLiner:
      "Selling the decade's biggest new drug market at a widening lead — the obesity TAM is early, under-penetrated, and Lilly's pipeline extends the moat.",
    situation:
      "Eli Lilly is a leader in the incretin (GLP-1) class, with obesity and diabetes drugs addressing a market many estimate above $100B. Revenue is growing 30%+, and the pipeline runs well beyond incretins into oral GLP-1, Alzheimer's, and immunology.",
    complication:
      "The stock trades at a large premium (40x+ earnings), so the thesis demands sustained hyper-growth, a successful manufacturing scale-up, and holding share against Novo Nordisk and coming entrants. Any supply, safety, or reimbursement stumble is punished hard.",
    thesis: [
      {
        title: "The obesity market is early and under-penetrated",
        body: "Only a small fraction of eligible patients are treated today. Cardiovascular, sleep-apnea, and kidney label expansions convert obesity treatment from cosmetic to reimbursed chronic care, widening the funnel structurally.",
      },
      {
        title: "Lilly is widening, not defending, the moat",
        body: "Oral GLP-1 (orforglipron) and next-generation molecules (retatrutide) push efficacy and convenience ahead of the field, while the manufacturing capex is itself a barrier to entry, not just a cost line.",
      },
      {
        title: "It is more than incretins",
        body: "A genuine multi-franchise pipeline — Alzheimer's, immunology — gives optionality the market underweights while it fixates on GLP-1. The base business de-risks the premium.",
      },
    ],
    catalysts: [
      { window: "6 to 18 months", event: "Oral GLP-1 trial readouts and launch milestones" },
      { window: "12 to 36 months", event: "Label expansions (cardiovascular, sleep apnea, chronic kidney disease)" },
      { window: "6 to 24 months", event: "New manufacturing capacity coming online, easing the supply constraint" },
    ],
    risks: [
      { risk: "A premium multiple that de-rates on any growth wobble", mitigant: "Conviction deliberately set to Medium and sized accordingly; 30%+ growth cushions even a meaningful multiple contraction" },
      { risk: "Share loss to Novo Nordisk or new entrants", mitigant: "Lilly's efficacy data and oral pipeline currently lead; the KPI to watch is quarterly incretin revenue share" },
      { risk: "Manufacturing or supply constraints capping the ramp", mitigant: "Capacity build-out is the explicit catalyst to monitor — a bottleneck would be visible in gross-to-net and supply commentary before it hits results" },
    ],
    kpis: [
      "Mounjaro / Zepbound revenue growth (quarterly)",
      "Oral GLP-1 trial readouts and filings",
      "Gross-to-net and supply commentary",
      "New indication approvals",
    ],
    comps: [
      { ticker: "LLY", name: "Eli Lilly", pe: 45, evEbitda: 34, revGrowth: "+30%", note: "Premium for incretin leadership and pipeline optionality" },
      { ticker: "NVO", name: "Novo Nordisk", pe: 30, evEbitda: 22, revGrowth: "+22%", note: "The other incretin leader — direct competitive read" },
      { ticker: "MRK", name: "Merck", pe: 15, evEbitda: 11, revGrowth: "+6%", note: "Large-cap pharma baseline without the GLP-1 growth" },
      { ticker: "PFE", name: "Pfizer", pe: 11, evEbitda: 9, revGrowth: "+2%", note: "Illustrates the multiple on ex-growth pharma" },
    ],
    compsAsOf: "Author estimates as of July 15, 2026 — verify against live data before relying on multiples",
    dcf: { revenueBase: 48, growthRate: 20, fcfMargin: 24, wacc: 8.0, terminalGrowth: 4.0, netCash: -25, sharesOut: 900 },
    targets: { bear: 1000, base: 1400, bull: 1700 },
  },
  {
    slug: "ferrari-scarcity-moat",
    ticker: "RACE",
    company: "Ferrari",
    rating: "LONG",
    conviction: "Medium",
    horizon: "24 to 48 months",
    pitchDate: "2026-07-15",
    oneLiner:
      "Hermès with an engine: Ferrari caps production below demand and sells scarcity, earning luxury-goods economics the market still half-prices as an automaker.",
    situation:
      "Ferrari deliberately limits production to roughly 14,000 cars a year — below demand — which generates luxury economics: 25%+ EBIT margins, a multi-year order book, and pricing power closer to Hermès than to any carmaker, on ~€7B of revenue.",
    complication:
      "The market debates whether Ferrari's luxury-like multiple (40x+) survives the EV transition, and whether a China or US luxury slowdown dents the order book. The bear case is simple: 'it's still a car company.'",
    thesis: [
      {
        title: "Scarcity is the moat",
        body: "Capping volume below demand means pricing, mix, and brand — not units — drive growth, and the multi-year order book insulates revenue from the macro cycle. Ferrari chooses to under-supply, which is the entire point.",
      },
      {
        title: "Mix and personalization compound margins",
        body: "Bespoke options and limited-edition series carry extraordinary margins, and each model cycle lifts average selling price without adding a single unit of volume. The customer, not the factory, funds the growth.",
      },
      {
        title: "EV is an opportunity, not a threat",
        body: "Ferrari can charge for exclusivity regardless of powertrain. A limited, high-priced EV extends the brand to a new occasion rather than commoditizing it — the opposite of the mass-market EV squeeze.",
      },
    ],
    catalysts: [
      { window: "6 to 18 months", event: "New model launches at higher average selling prices" },
      { window: "12 to 36 months", event: "First EV reception and its pricing/positioning" },
      { window: "6 to 24 months", event: "Personalization revenue mix and margin-guidance raises" },
    ],
    risks: [
      { risk: "A luxury demand cycle (China / US) softening the order book", mitigant: "A multi-year backlog and waitlist provide unusual revenue visibility; brand desirability has historically been defensive" },
      { risk: "The EV transition diluting brand equity", mitigant: "Managed through scarcity and pricing rather than volume — the model never depended on the engine, only on exclusivity" },
      { risk: "A simple DCF badly under-values the brand", mitigant: "The 5-year DCF is treated as a conservative floor; like Hermès, Ferrari's pricing power compounds beyond a five-year window, so the thesis leans on comps and quality, not the model alone" },
    ],
    kpis: [
      "Shipments (deliberately near-flat) vs. pricing and mix",
      "Order book length (quarters of visibility)",
      "EBIT margin",
      "Personalization revenue mix",
    ],
    comps: [
      { ticker: "RACE", name: "Ferrari", pe: 45, evEbitda: 25, revGrowth: "+11%", note: "Priced between luxury and autos — the re-rating is toward luxury" },
      { ticker: "RMS", name: "Hermès", pe: 48, evEbitda: 32, revGrowth: "+12%", note: "The scarcity-and-pricing-power analogue Ferrari deserves" },
      { ticker: "MC", name: "LVMH", pe: 24, evEbitda: 14, revGrowth: "+5%", note: "Broad luxury comp, more cyclical exposure" },
      { ticker: "P911", name: "Porsche AG", pe: 14, evEbitda: 8, revGrowth: "+4%", note: "The automaker multiple Ferrari is escaping" },
    ],
    compsAsOf: "Author estimates as of July 15, 2026 — verify against live data before relying on multiples",
    dcf: { revenueBase: 7.2, growthRate: 10, fcfMargin: 20, wacc: 8.0, terminalGrowth: 4.0, netCash: -2, sharesOut: 180 },
    targets: { bear: 330, base: 460, bull: 560 },
  },
];

export function getPitch(slug: string): Pitch | undefined {
  return PITCHES.find((p) => p.slug === slug);
}
