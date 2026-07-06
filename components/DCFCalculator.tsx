"use client";

import { useState } from "react";
import type { DCFDefaults } from "@/lib/pitches";
import { dcfPerShare, TG_GRID, WACC_GRID } from "@/lib/dcf";

const FIELDS: Array<{ key: keyof DCFDefaults; label: string; step: number }> = [
  { key: "revenueBase", label: "Revenue ($B)", step: 1 },
  { key: "growthRate", label: "Growth y1-5 (%)", step: 0.5 },
  { key: "fcfMargin", label: "FCF margin (%)", step: 0.1 },
  { key: "wacc", label: "WACC (%)", step: 0.25 },
  { key: "terminalGrowth", label: "Terminal g (%)", step: 0.25 },
  { key: "netCash", label: "Net cash ($B)", step: 1 },
  { key: "sharesOut", label: "Shares (M)", step: 1 },
];

export function DCFCalculator({ defaults, currentPrice }: { defaults: DCFDefaults; currentPrice: number | null }) {
  const [inputs, setInputs] = useState<DCFDefaults>(defaults);
  const fair = dcfPerShare(inputs);
  const upside = currentPrice && Number.isFinite(fair) ? (fair / currentPrice - 1) * 100 : null;

  return (
    <div>
      <div className="dcf-inputs">
        {FIELDS.map(({ key, label, step }) => (
          <div key={key}>
            <label htmlFor={`dcf-${key}`}>{label}</label>
            <input
              id={`dcf-${key}`}
              type="number"
              step={step}
              value={inputs[key]}
              onChange={(e) =>
                setInputs((prev) => ({ ...prev, [key]: Number(e.target.value) }))
              }
            />
          </div>
        ))}
      </div>

      <div className="statgrid">
        <div className="stat">
          <div className="label">Implied value / share</div>
          <div className="value">{Number.isFinite(fair) ? `$${fair.toFixed(0)}` : "n/a"}</div>
        </div>
        <div className="stat">
          <div className="label">Current price</div>
          <div className="value">{currentPrice ? `$${currentPrice.toFixed(0)}` : "n/a"}</div>
        </div>
        <div className="stat">
          <div className="label">Implied upside</div>
          <div className={`value ${upside === null ? "" : upside >= 0 ? "pos" : "neg"}`}>
            {upside === null ? "n/a" : `${upside >= 0 ? "+" : ""}${upside.toFixed(1)}%`}
          </div>
        </div>
      </div>

      <h3>Sensitivity: implied value per share (WACC × terminal growth)</h3>
      <table className="sens">
        <thead>
          <tr>
            <th>WACC \ g</th>
            {TG_GRID.map((g) => (
              <th key={g} style={{ textAlign: "center" }}>{g.toFixed(1)}%</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {WACC_GRID.map((w) => (
            <tr key={w}>
              <td className="num">{w.toFixed(1)}%</td>
              {TG_GRID.map((g) => {
                const v = dcfPerShare({ ...inputs, wacc: w, terminalGrowth: g });
                const cls =
                  !Number.isFinite(v) || !currentPrice
                    ? ""
                    : v >= currentPrice * 1.05
                      ? "hot"
                      : v <= currentPrice * 0.95
                        ? "cold"
                        : "";
                return (
                  <td key={g} className={cls}>
                    {Number.isFinite(v) ? `$${v.toFixed(0)}` : "–"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">
        Green cells imply 5%+ upside to the current price, red cells 5%+ downside. Adjust the
        inputs above; the grid recomputes live.
      </p>
    </div>
  );
}
