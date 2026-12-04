"use client";

import { useRef } from "react";

const NEWS = [
  { status: "New", tone: "lbm", product: "LBM", title: "Your whole business. One instrument.", body: "Point of sale, stock, repairs, payroll and a web store. 14 apps, POS free forever.", href: "https://lbm.loopingbinary.com" },
  { status: "Live", tone: "pay", product: "LBPay", title: "Savings pots are here.", body: "Auto-save daily, weekly or monthly toward the thing that matters.", href: "https://lbpay.loopingbinary.com" },
  { status: "Soon", tone: "soon", product: "LBPay", title: "Douala to Lagos at a flat 2.5%.", body: "Cross-border transfers from the same wallet. Cards follow.", href: "https://lbpay.loopingbinary.com" },
  { status: "Live", tone: "jd", product: "Junior Dev", title: "Season III is in the arena.", body: "Divisions, teams of five, real product modules and a public leaderboard.", href: "https://juniordev.loopingbinary.com" },
  { status: "Launch", tone: "client", product: "Jimmy Home Textile", title: "A textile house, now online.", body: "Collections, order tracking and WhatsApp sales across Cameroon.", href: "https://jimmytextile.vercel.app" },
  { status: "Launch", tone: "client", product: "Pejah", title: "Live in Arlington, Texas.", body: "A braiding house with a booking path that respects your time.", href: "https://pejah.com" },
];

export default function Latest() {
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 420), behavior: "smooth" });
  };

  return (
    <section className="nw" aria-labelledby="nw-title">
      <header className="nw-head" data-reveal>
        <div>
          <p className="nw-kicker">What&apos;s new</p>
          <h2 id="nw-title">The latest from the Loop.</h2>
        </div>
        <div className="nw-arrows">
          <button onClick={() => move(-1)} aria-label="Previous">‹</button>
          <button onClick={() => move(1)} aria-label="Next">›</button>
        </div>
      </header>
      <ul className="nw-rail" ref={rail} role="list">
        {NEWS.map((n) => (
          <li key={n.title}>
            <a href={n.href} target="_blank" rel="noopener noreferrer" className={`nw-card nw-card--${n.tone}`}>
              <span className="nw-status">{n.status}</span>
              <small>{n.product}</small>
              <b>{n.title}</b>
              <p>{n.body}</p>
              <em>Open <span aria-hidden="true">›</span></em>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
