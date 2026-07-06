import { notFound } from "next/navigation";
import { PITCHES, getPitch } from "@/lib/pitches";
import { trackPitch } from "@/lib/quotes";
import { PerformanceChart } from "@/components/PerformanceChart";
import { DCFCalculator } from "@/components/DCFCalculator";

export const revalidate = 3600;

export function generateStaticParams() {
  return PITCHES.map((p) => ({ slug: p.slug }));
}

function fmtPct(v: number): string {
  return `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`;
}

export default async function PitchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pitch = getPitch(slug);
  if (!pitch) notFound();

  const track = await trackPitch(pitch.ticker, pitch.pitchDate);

  return (
    <article>
      <p className="kicker">
        Research note · {pitch.pitchDate} · {pitch.horizon} horizon · conviction: {pitch.conviction}
      </p>
      <h1>
        {pitch.ticker} <span style={{ color: "var(--ink-2)" }}>· {pitch.company}</span>
      </h1>
      <p>
        <span className={`chip ${pitch.rating.toLowerCase()}`}>{pitch.rating}</span>{" "}
        {pitch.sample && <span className="chip sample">Sample framework</span>}
      </p>
      <p className="lede">{pitch.oneLiner}</p>

      {track && (
        <div className="statgrid">
          <div className="stat">
            <div className="label">Entry ({pitch.pitchDate})</div>
            <div className="value">${track.entryPrice.toFixed(2)}</div>
          </div>
          <div className="stat">
            <div className="label">Current</div>
            <div className="value">${track.currentPrice.toFixed(2)}</div>
          </div>
          <div className="stat">
            <div className="label">Return</div>
            <div className={`value ${track.pitchReturn >= 0 ? "pos" : "neg"}`}>
              {fmtPct(track.pitchReturn)}
            </div>
          </div>
          <div className="stat">
            <div className="label">Alpha vs SPY</div>
            <div className={`value ${track.alpha >= 0 ? "pos" : "neg"}`}>{fmtPct(track.alpha)}</div>
          </div>
        </div>
      )}

      {track && track.series.closes.length > 1 && (
        <PerformanceChart ticker={pitch.ticker} series={track.series} benchSeries={track.benchSeries} />
      )}

      <h2>Situation</h2>
      <p>{pitch.situation}</p>

      <h2>Complication</h2>
      <p>{pitch.complication}</p>

      <h2>Thesis</h2>
      {pitch.thesis.map((t, i) => (
        <div key={t.title} className="pillar">
          <h3>
            {i + 1}. {t.title}
          </h3>
          <p>{t.body}</p>
        </div>
      ))}

      <h2>Catalysts</h2>
      <table>
        <thead>
          <tr>
            <th style={{ width: "30%" }}>Window</th>
            <th>Event</th>
          </tr>
        </thead>
        <tbody>
          {pitch.catalysts.map((c) => (
            <tr key={c.event}>
              <td className="num">{c.window}</td>
              <td>{c.event}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Risks and mitigants</h2>
      <table>
        <thead>
          <tr>
            <th style={{ width: "45%" }}>Risk</th>
            <th>Mitigant / monitor</th>
          </tr>
        </thead>
        <tbody>
          {pitch.risks.map((r) => (
            <tr key={r.risk}>
              <td>{r.risk}</td>
              <td>{r.mitigant}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>What I am watching</h2>
      <ul>
        {pitch.kpis.map((k) => (
          <li key={k}>{k}</li>
        ))}
      </ul>

      <h2>Valuation</h2>
      <h3>Comparable multiples</h3>
      <table>
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Company</th>
            <th>P/E</th>
            <th>EV/EBITDA</th>
            <th>Rev growth</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {pitch.comps.map((c) => (
            <tr key={c.ticker}>
              <td className="num">{c.ticker}</td>
              <td>{c.name}</td>
              <td className="num">{c.pe ?? "–"}</td>
              <td className="num">{c.evEbitda ?? "–"}</td>
              <td className="num">{c.revGrowth}</td>
              <td className="note">{c.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{pitch.compsAsOf}.</p>

      <h3>Price targets</h3>
      <div className="statgrid">
        <div className="stat">
          <div className="label">Bear</div>
          <div className="value neg">${pitch.targets.bear}</div>
        </div>
        <div className="stat">
          <div className="label">Base</div>
          <div className="value">${pitch.targets.base}</div>
        </div>
        <div className="stat">
          <div className="label">Bull</div>
          <div className="value pos">${pitch.targets.bull}</div>
        </div>
      </div>

      <h3>Interactive DCF</h3>
      <DCFCalculator defaults={pitch.dcf} currentPrice={track?.currentPrice ?? null} />

      <div className="disclaimer">
        Educational research, not investment advice.{" "}
        {pitch.sample &&
          "This is a sample pitch: it exists to demonstrate the research framework, and its figures are illustrative estimates entered at the pitch date."}
      </div>
    </article>
  );
}
