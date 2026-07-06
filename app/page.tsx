import Link from "next/link";
import { PITCHES } from "@/lib/pitches";
import { trackPitch } from "@/lib/quotes";

export const revalidate = 3600;

function fmtPct(v: number): string {
  return `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`;
}

export default async function HomePage() {
  const tracked = await Promise.all(
    PITCHES.map(async (p) => ({ pitch: p, track: await trackPitch(p.ticker, p.pitchDate) })),
  );

  const withData = tracked.filter((t) => t.track !== null);
  const avgAlpha =
    withData.length > 0
      ? withData.reduce((s, t) => s + (t.track?.alpha ?? 0), 0) / withData.length
      : null;
  const hitRate =
    withData.length > 0
      ? (withData.filter((t) => (t.track?.alpha ?? 0) > 0).length / withData.length) * 100
      : null;

  return (
    <>
      <p className="kicker">Equity research, held accountable</p>
      <h1>Every pitch timestamped. Every call tracked.</h1>
      <p className="lede">
        Structured stock theses with the reasoning shown in full: situation, complication,
        numbered thesis pillars, MECE risk trees, comparable multiples, and an interactive DCF.
        Once published, a pitch is never edited retroactively; performance against SPY updates
        live from the pitch date.
      </p>

      <div className="statgrid">
        <div className="stat">
          <div className="label">Open pitches</div>
          <div className="value">{PITCHES.length}</div>
        </div>
        <div className="stat">
          <div className="label">Avg alpha vs SPY</div>
          <div className={`value ${avgAlpha === null ? "" : avgAlpha >= 0 ? "pos" : "neg"}`}>
            {avgAlpha === null ? "–" : fmtPct(avgAlpha)}
          </div>
        </div>
        <div className="stat">
          <div className="label">Hit rate (beating SPY)</div>
          <div className="value">{hitRate === null ? "–" : `${hitRate.toFixed(0)}%`}</div>
        </div>
      </div>

      <p className="kicker">Pitches</p>
      {tracked.map(({ pitch, track }) => (
        <Link key={pitch.slug} href={`/pitch/${pitch.slug}`} className="card">
          <div className="row">
            <span>
              <span className="tick">{pitch.ticker}</span>{" "}
              <span className="co">{pitch.company}</span>
            </span>
            <span>
              <span className={`chip ${pitch.rating.toLowerCase()}`}>{pitch.rating}</span>{" "}
              {pitch.sample && <span className="chip sample">Sample framework</span>}
            </span>
          </div>
          <p>{pitch.oneLiner}</p>
          <div className="row" style={{ marginTop: 12 }}>
            <span className="meta">Pitched {pitch.pitchDate} · {pitch.horizon} horizon</span>
            {track && (
              <span className="meta">
                <span className={track.pitchReturn >= 0 ? "pos" : "neg"}>
                  {fmtPct(track.pitchReturn)}
                </span>{" "}
                vs SPY {fmtPct(track.benchReturn)} · alpha{" "}
                <span className={track.alpha >= 0 ? "pos" : "neg"}>{fmtPct(track.alpha)}</span>
              </span>
            )}
          </div>
        </Link>
      ))}

      <div className="disclaimer">
        Educational research project. Nothing here is investment advice. Sample pitches exist to
        demonstrate the framework and are labeled as such.
      </div>
    </>
  );
}
