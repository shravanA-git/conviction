// Dependency-free SVG line chart: pitch ticker vs SPY, both indexed to 100
// at the pitch date. Server component, no client JS.

import type { PriceSeries } from "@/lib/quotes";

function toPath(values: number[], w: number, h: number, min: number, max: number): string {
  if (values.length === 0) return "";
  const span = max - min || 1;
  return values
    .map((v, i) => {
      const x = values.length === 1 ? w / 2 : (i / (values.length - 1)) * w;
      const y = h - ((v - min) / span) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function PerformanceChart({
  ticker,
  series,
  benchSeries,
}: {
  ticker: string;
  series: PriceSeries;
  benchSeries: PriceSeries;
}) {
  const base = series.closes[0] ?? 1;
  const benchBase = benchSeries.closes[0] ?? 1;
  const indexed = series.closes.map((c) => (c / base) * 100);
  const benchIndexed = benchSeries.closes.map((c) => (c / benchBase) * 100);
  const all = [...indexed, ...benchIndexed];
  const min = Math.min(...all, 98);
  const max = Math.max(...all, 102);
  const W = 800;
  const H = 220;

  return (
    <svg viewBox={`0 0 ${W} ${H + 30}`} style={{ width: "100%", height: "auto" }} role="img" aria-label={`${ticker} vs SPY, indexed to 100 at pitch date`}>
      <line x1="0" y1={H - ((100 - min) / (max - min || 1)) * H} x2={W} y2={H - ((100 - min) / (max - min || 1)) * H} stroke="#262b35" strokeDasharray="4 4" />
      <path d={toPath(benchIndexed, W, H, min, max)} fill="none" stroke="#6d7686" strokeWidth="1.5" />
      <path d={toPath(indexed, W, H, min, max)} fill="none" stroke="#34d399" strokeWidth="2.5" />
      <text x="0" y={H + 22} fill="#6d7686" fontSize="12" fontFamily="ui-monospace, monospace">
        {series.dates[0] ?? ""}
      </text>
      <text x={W} y={H + 22} fill="#6d7686" fontSize="12" fontFamily="ui-monospace, monospace" textAnchor="end">
        {series.dates[series.dates.length - 1] ?? ""}
      </text>
      <text x="0" y="14" fontSize="12" fontFamily="ui-monospace, monospace">
        <tspan fill="#34d399">■ {ticker}</tspan>
        <tspan fill="#6d7686" dx="14">■ SPY</tspan>
        <tspan fill="#6d7686" dx="14">indexed to 100 at pitch date</tspan>
      </text>
    </svg>
  );
}
