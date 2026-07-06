// Free price data: Yahoo Finance chart endpoint (no key) with a Stooq CSV
// fallback. Fetches are cached for an hour via Next's fetch revalidation.

export interface PriceSeries {
  dates: string[];
  closes: number[];
}

interface YahooChartResponse {
  chart?: {
    result?: Array<{
      timestamp?: number[];
      indicators?: { quote?: Array<{ close?: Array<number | null> }> };
    }>;
    error?: unknown;
  };
}

async function fetchYahoo(symbol: string, range: string): Promise<PriceSeries | null> {
  try {
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=1d`,
      {
        headers: { "User-Agent": "Mozilla/5.0 (conviction-research)" },
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) return null;
    const json = (await res.json()) as YahooChartResponse;
    const result = json.chart?.result?.[0];
    const timestamps = result?.timestamp;
    const closes = result?.indicators?.quote?.[0]?.close;
    if (!timestamps || !closes) return null;
    const dates: string[] = [];
    const clean: number[] = [];
    timestamps.forEach((ts, i) => {
      const close = closes[i];
      if (close !== null && close !== undefined) {
        dates.push(new Date(ts * 1000).toISOString().slice(0, 10));
        clean.push(close);
      }
    });
    return clean.length > 0 ? { dates, closes: clean } : null;
  } catch {
    return null;
  }
}

async function fetchStooq(symbol: string): Promise<PriceSeries | null> {
  try {
    const res = await fetch(
      `https://stooq.com/q/d/l/?s=${encodeURIComponent(symbol.toLowerCase())}.us&i=d`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const text = await res.text();
    const lines = text.trim().split("\n").slice(1); // skip header
    const dates: string[] = [];
    const closes: number[] = [];
    for (const line of lines) {
      const cols = line.split(",");
      const date = cols[0];
      const close = Number(cols[4]);
      if (date && Number.isFinite(close)) {
        dates.push(date);
        closes.push(close);
      }
    }
    return closes.length > 0 ? { dates, closes } : null;
  } catch {
    return null;
  }
}

export async function getSeries(symbol: string): Promise<PriceSeries | null> {
  return (await fetchYahoo(symbol, "1y")) ?? (await fetchStooq(symbol));
}

/** Slice a series to entries on/after an ISO date. */
export function sliceSince(series: PriceSeries, sinceISO: string): PriceSeries {
  const startIdx = series.dates.findIndex((d) => d >= sinceISO);
  if (startIdx === -1) {
    // Pitch date is newer than all data (e.g. weekend): use the last close.
    const lastDate = series.dates[series.dates.length - 1];
    const lastClose = series.closes[series.closes.length - 1];
    return lastDate !== undefined && lastClose !== undefined
      ? { dates: [lastDate], closes: [lastClose] }
      : { dates: [], closes: [] };
  }
  return { dates: series.dates.slice(startIdx), closes: series.closes.slice(startIdx) };
}

export interface TrackingResult {
  entryPrice: number;
  currentPrice: number;
  pitchReturn: number; // %
  benchReturn: number; // %
  alpha: number; // percentage points
  series: PriceSeries;
  benchSeries: PriceSeries;
}

/** Performance of a pitch vs SPY since its pitch date. */
export async function trackPitch(ticker: string, pitchDate: string): Promise<TrackingResult | null> {
  const [full, bench] = await Promise.all([getSeries(ticker), getSeries("SPY")]);
  if (!full || !bench) return null;
  const series = sliceSince(full, pitchDate);
  const benchSeries = sliceSince(bench, pitchDate);
  const entryPrice = series.closes[0];
  const currentPrice = series.closes[series.closes.length - 1];
  const benchEntry = benchSeries.closes[0];
  const benchCurrent = benchSeries.closes[benchSeries.closes.length - 1];
  if (
    entryPrice === undefined ||
    currentPrice === undefined ||
    benchEntry === undefined ||
    benchCurrent === undefined
  ) {
    return null;
  }
  const pitchReturn = (currentPrice / entryPrice - 1) * 100;
  const benchReturn = (benchCurrent / benchEntry - 1) * 100;
  return {
    entryPrice,
    currentPrice,
    pitchReturn,
    benchReturn,
    alpha: pitchReturn - benchReturn,
    series,
    benchSeries,
  };
}
