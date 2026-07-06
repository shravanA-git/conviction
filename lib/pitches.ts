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
];

export function getPitch(slug: string): Pitch | undefined {
  return PITCHES.find((p) => p.slug === slug);
}
