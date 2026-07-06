"use client";

// Pitch Builder: a form that generates the ready-to-paste pitches.ts entry.
// Deliberately not a database write: the git commit is the timestamp, and
// that accountability story is the product. This form just removes the
// hand-writing of TypeScript.

import { useMemo, useState } from "react";

interface BuilderState {
  ticker: string;
  company: string;
  rating: "LONG" | "SHORT" | "WATCH";
  conviction: "High" | "Medium" | "Low";
  horizon: string;
  oneLiner: string;
  situation: string;
  complication: string;
  thesis: string;
  catalysts: string;
  risks: string;
  kpis: string;
  comps: string;
  compsAsOf: string;
  revenueBase: number;
  growthRate: number;
  fcfMargin: number;
  wacc: number;
  terminalGrowth: number;
  netCash: number;
  sharesOut: number;
  bear: number;
  base: number;
  bull: number;
}

const INITIAL: BuilderState = {
  ticker: "",
  company: "",
  rating: "LONG",
  conviction: "Medium",
  horizon: "12 to 18 months",
  oneLiner: "",
  situation: "",
  complication: "",
  thesis: "Pillar title :: One falsifiable paragraph supporting it",
  catalysts: "0 to 3 months :: Near-term event",
  risks: "Biggest risk :: Mitigant or the metric you will monitor",
  kpis: "Metric to watch (frequency)",
  comps: "TICK :: Company :: 25 :: 14 :: +8% :: Why it is a fair comp",
  compsAsOf: "Multiples entered at pitch date",
  revenueBase: 100,
  growthRate: 8,
  fcfMargin: 10,
  wacc: 9,
  terminalGrowth: 2.5,
  netCash: 0,
  sharesOut: 1000,
  bear: 0,
  base: 0,
  bull: 0,
};

function esc(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').trim();
}

function parsePairs(text: string): string[][] {
  return text
    .split("\n")
    .map((l) => l.split("::").map((c) => c.trim()))
    .filter((cols) => cols[0] && cols[0].length > 0);
}

function slugify(ticker: string, oneLiner: string): string {
  const tail = oneLiner
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .slice(0, 3)
    .join("-");
  return `${ticker.toLowerCase()}${tail ? `-${tail}` : ""}`;
}

function generate(s: BuilderState): string {
  const today = new Date().toISOString().slice(0, 10);
  const thesis = parsePairs(s.thesis)
    .map((c) => `      { title: "${esc(c[0] ?? "")}", body: "${esc(c[1] ?? "")}" },`)
    .join("\n");
  const catalysts = parsePairs(s.catalysts)
    .map((c) => `      { window: "${esc(c[0] ?? "")}", event: "${esc(c[1] ?? "")}" },`)
    .join("\n");
  const risks = parsePairs(s.risks)
    .map((c) => `      { risk: "${esc(c[0] ?? "")}", mitigant: "${esc(c[1] ?? "")}" },`)
    .join("\n");
  const kpis = s.kpis
    .split("\n")
    .filter((l) => l.trim())
    .map((l) => `      "${esc(l)}",`)
    .join("\n");
  const comps = parsePairs(s.comps)
    .map(
      (c) =>
        `      { ticker: "${esc(c[0] ?? "")}", name: "${esc(c[1] ?? "")}", pe: ${Number(c[2]) || "null"}, evEbitda: ${Number(c[3]) || "null"}, revGrowth: "${esc(c[4] ?? "")}", note: "${esc(c[5] ?? "")}" },`,
    )
    .join("\n");

  return `  {
    slug: "${slugify(s.ticker, s.oneLiner)}",
    ticker: "${esc(s.ticker).toUpperCase()}",
    company: "${esc(s.company)}",
    rating: "${s.rating}",
    conviction: "${s.conviction}",
    horizon: "${esc(s.horizon)}",
    pitchDate: "${today}",
    oneLiner: "${esc(s.oneLiner)}",
    situation: "${esc(s.situation)}",
    complication: "${esc(s.complication)}",
    thesis: [
${thesis}
    ],
    catalysts: [
${catalysts}
    ],
    risks: [
${risks}
    ],
    kpis: [
${kpis}
    ],
    comps: [
${comps}
    ],
    compsAsOf: "${esc(s.compsAsOf)}",
    dcf: {
      revenueBase: ${s.revenueBase},
      growthRate: ${s.growthRate},
      fcfMargin: ${s.fcfMargin},
      wacc: ${s.wacc},
      terminalGrowth: ${s.terminalGrowth},
      netCash: ${s.netCash},
      sharesOut: ${s.sharesOut},
    },
    targets: { bear: ${s.bear}, base: ${s.base}, bull: ${s.bull} },
  },`;
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", fontFamily: "var(--mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)", marginBottom: 4 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--panel-2)",
  border: "1px solid var(--border)",
  borderRadius: 6,
  color: "var(--ink)",
  padding: "9px 11px",
  fontSize: 14,
  fontFamily: "var(--sans)",
};

export default function NewPitchPage() {
  const [s, setS] = useState<BuilderState>(INITIAL);
  const [copied, setCopied] = useState(false);
  const code = useMemo(() => generate(s), [s]);

  const set = <K extends keyof BuilderState>(key: K, value: BuilderState[K]) =>
    setS((prev) => ({ ...prev, [key]: value }));

  const text = (key: keyof BuilderState, rows?: number, hint?: string) =>
    rows ? (
      <>
        <textarea
          style={{ ...inputStyle, fontFamily: "var(--mono)", fontSize: 13 }}
          rows={rows}
          value={String(s[key])}
          onChange={(e) => set(key, e.target.value as never)}
        />
        {hint && <p className="note" style={{ margin: "4px 0 0" }}>{hint}</p>}
      </>
    ) : (
      <input style={inputStyle} value={String(s[key])} onChange={(e) => set(key, e.target.value as never)} />
    );

  const num = (key: keyof BuilderState) => (
    <input
      style={{ ...inputStyle, fontFamily: "var(--mono)" }}
      type="number"
      value={Number(s[key])}
      onChange={(e) => set(key, Number(e.target.value) as never)}
    />
  );

  return (
    <>
      <p className="kicker">Pitch builder</p>
      <h1>Draft a new pitch</h1>
      <p className="lede">
        Fill in the note, copy the generated entry, paste it into{" "}
        <code>lib/pitches.ts</code>, and commit. The commit is the timestamp: that is the
        accountability model, so publishing stays a git action on purpose.
      </p>

      <h2>Header</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
        <Field label="Ticker">{text("ticker")}</Field>
        <Field label="Company">{text("company")}</Field>
        <Field label="Rating">
          <select style={inputStyle} value={s.rating} onChange={(e) => set("rating", e.target.value as BuilderState["rating"])}>
            <option>LONG</option>
            <option>SHORT</option>
            <option>WATCH</option>
          </select>
        </Field>
        <Field label="Conviction">
          <select style={inputStyle} value={s.conviction} onChange={(e) => set("conviction", e.target.value as BuilderState["conviction"])}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </Field>
        <Field label="Horizon">{text("horizon")}</Field>
      </div>
      <Field label="One-liner (the thesis in one sentence)">{text("oneLiner", 2)}</Field>

      <h2>Narrative</h2>
      <Field label="Situation (what the business is)">{text("situation", 3)}</Field>
      <Field label="Complication (what the market is arguing about)">{text("complication", 3)}</Field>
      <Field label="Thesis pillars">{text("thesis", 4, "One pillar per line: Title :: supporting paragraph")}</Field>
      <Field label="Catalysts">{text("catalysts", 3, "One per line: time window :: event")}</Field>
      <Field label="Risks and mitigants">{text("risks", 3, "One per line: risk :: mitigant or monitoring metric")}</Field>
      <Field label="KPIs you will watch">{text("kpis", 3, "One metric per line")}</Field>

      <h2>Valuation</h2>
      <Field label="Comparable companies">
        {text("comps", 4, "One per line: TICKER :: Name :: P/E :: EV/EBITDA :: rev growth :: note")}
      </Field>
      <Field label="Comps as-of note">{text("compsAsOf")}</Field>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12 }}>
        <Field label="Revenue ($B)">{num("revenueBase")}</Field>
        <Field label="Growth y1-5 (%)">{num("growthRate")}</Field>
        <Field label="FCF margin (%)">{num("fcfMargin")}</Field>
        <Field label="WACC (%)">{num("wacc")}</Field>
        <Field label="Terminal g (%)">{num("terminalGrowth")}</Field>
        <Field label="Net cash ($B)">{num("netCash")}</Field>
        <Field label="Shares (M)">{num("sharesOut")}</Field>
        <Field label="Bear target ($)">{num("bear")}</Field>
        <Field label="Base target ($)">{num("base")}</Field>
        <Field label="Bull target ($)">{num("bull")}</Field>
      </div>

      <h2>Generated entry</h2>
      <p className="note">
        Paste this object into the <code>PITCHES</code> array in <code>lib/pitches.ts</code>, then
        commit and deploy. Today&apos;s date is baked in as the pitch date.
      </p>
      <button
        onClick={() => {
          void navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
        style={{
          background: copied ? "var(--green)" : "var(--panel-2)",
          color: copied ? "#0c0e12" : "var(--ink)",
          border: "1px solid var(--border)",
          borderRadius: 6,
          padding: "8px 18px",
          fontFamily: "var(--mono)",
          fontSize: 13,
          cursor: "pointer",
          marginBottom: 10,
        }}
      >
        {copied ? "Copied" : "Copy to clipboard"}
      </button>
      <pre
        style={{
          background: "var(--panel)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: 16,
          overflowX: "auto",
          fontSize: 12,
          lineHeight: 1.5,
          fontFamily: "var(--mono)",
        }}
      >
        {code}
      </pre>
    </>
  );
}
