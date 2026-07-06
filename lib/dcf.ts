import type { DCFDefaults } from "@/lib/pitches";

export interface DCFInputs extends DCFDefaults {}

/** Five-year FCF projection with Gordon terminal value; returns $/share. */
export function dcfPerShare(i: DCFInputs): number {
  const wacc = i.wacc / 100;
  const g = i.growthRate / 100;
  const tg = i.terminalGrowth / 100;
  if (wacc <= tg) return NaN;

  let pv = 0;
  let revenue = i.revenueBase;
  let fcf = 0;
  for (let year = 1; year <= 5; year++) {
    revenue *= 1 + g;
    fcf = revenue * (i.fcfMargin / 100);
    pv += fcf / Math.pow(1 + wacc, year);
  }
  const terminal = (fcf * (1 + tg)) / (wacc - tg);
  pv += terminal / Math.pow(1 + wacc, 5);

  const equityValue = pv + i.netCash; // $B
  return (equityValue * 1000) / i.sharesOut; // $B → $M, over shares in M
}

export const WACC_GRID = [7, 7.5, 8, 8.5, 9, 9.5, 10];
export const TG_GRID = [2, 2.5, 3, 3.5];
