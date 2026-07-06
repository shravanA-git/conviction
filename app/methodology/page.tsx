export default function MethodologyPage() {
  return (
    <article>
      <p className="kicker">Methodology</p>
      <h1>How a pitch gets made</h1>
      <p className="lede">
        Every note follows the same structure, so pitches are comparable with each other and the
        reasoning is auditable after the fact.
      </p>

      <h2>1. Structure: Situation, Complication, Thesis</h2>
      <p>
        Each pitch opens with the consulting-style SCR arc: what the business is (Situation), what
        the market is arguing about (Complication), and the differentiated view (Thesis), broken
        into two to four numbered pillars that can each be individually falsified.
      </p>

      <h2>2. Risks are MECE, and every risk gets a mitigant</h2>
      <p>
        Risks are listed mutually exclusive and collectively exhaustive, and each one is paired
        with either a mitigant or a concrete monitoring metric. A risk without a plan is not
        analysis, it is disclaimer text.
      </p>

      <h2>3. Valuation is triangulated, not asserted</h2>
      <p>
        Three lenses on every name: comparable multiples entered at the pitch date, bear / base /
        bull price targets, and a five-year DCF whose assumptions are exposed as live inputs with
        a WACC-by-terminal-growth sensitivity grid. Readers can disagree with an assumption and
        see the fair value move in real time.
      </p>

      <h2>4. Accountability: the timestamp is the product</h2>
      <p>
        The pitch date is recorded in the repository history and cannot be quietly revised.
        Performance tracks the pitch ticker against SPY from the pitch date onward, computed from
        live market data on every page load. Winners and losers both stay on the board.
      </p>

      <h2>Data</h2>
      <p>
        Prices come from free public market data endpoints, refreshed hourly. Comparable
        multiples are recorded manually at pitch time, which is deliberate: the comps that
        justified a call should stay frozen with the call.
      </p>

      <div className="disclaimer">
        Educational research project by Shravan Anand (Duke University). Nothing on this site is
        investment advice or a solicitation to trade any security.
      </div>
    </article>
  );
}
