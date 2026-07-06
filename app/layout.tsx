import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Conviction · Equity Research by Shravan Anand",
  description:
    "Timestamped stock pitches with live performance tracking: structured theses, MECE risk trees, comps, and interactive DCF valuation. Every call is accountable.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <div className="wrap">
            <Link href="/" className="brand">
              CONVICTION<em>.</em>
            </Link>
            <nav className="top">
              <Link href="/">Pitches</Link>
              <Link href="/new">+ New Pitch</Link>
              <Link href="/methodology">Methodology</Link>
              <a href="https://github.com/shravanA-git/conviction" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site">
          <div className="wrap">
            Research by Shravan Anand · Duke University. Educational project, not investment
            advice. Every pitch is timestamped in git history; performance is tracked live against
            SPY with no retroactive edits.
          </div>
        </footer>
      </body>
    </html>
  );
}
