# 📌 Conviction

**Live site (nothing to install): deployed on Vercel, link in the repo description.**

## What is this?

Conviction is my equity research notebook with a twist: every stock pitch is timestamped and
then tracked against the market, live, forever. Most stock opinions vanish when they turn out
wrong. Here, the pitch date is locked into the repository history, performance versus the S&P
500 updates automatically from free market data, and both winners and losers stay on the board.

Each pitch is written like a professional research note:

- **Situation, Complication, Thesis**, with numbered thesis pillars that can each be checked
- **Risks paired with mitigants** (a risk without a plan is just disclaimer text)
- **Valuation from three angles**: comparable multiples, bear / base / bull targets, and an
  **interactive DCF calculator** where readers can change assumptions (growth, margins, WACC)
  and watch the implied value and sensitivity grid update live

## Run it locally

You need [Node.js](https://nodejs.org) (LTS) and [Git](https://git-scm.com). Then:

```bash
git clone https://github.com/shravanA-git/conviction.git
cd conviction
npm install
npm run dev
```

Open http://localhost:3000. No API keys needed: price data comes from free public endpoints
(Yahoo Finance chart API with a Stooq fallback), cached for an hour.

## Add a pitch

Everything lives in one file: [`lib/pitches.ts`](lib/pitches.ts). Copy the existing pitch
object, fill in your thesis, risks, comps, and DCF assumptions, and commit. The commit itself
is the timestamp; the site does the rest (tracking, charts, stats) automatically.

## Stack

- Next.js (App Router) + TypeScript, strict mode
- Zero runtime dependencies beyond React: charts are hand-rolled SVG, the DCF is plain math
- Free data, free hosting (Vercel), no LLM anywhere in the runtime path

---

Educational project by Shravan Anand, Duke University. Not investment advice.
