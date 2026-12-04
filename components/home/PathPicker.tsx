"use client";

import { useState } from "react";
import Link from "next/link";

type Pick = { name: string; color: string; line: string; href: string; ext?: boolean };
type Path = {
  id: string;
  tab: string;
  title: string;
  body: string;
  picks: Pick[];
  cta: { label: string; href: string; ext?: boolean };
};

const PATHS: Path[] = [
  {
    id: "business",
    tab: "I run a business",
    title: "Run the shop. Get paid. Get found.",
    body: "Start with the tools we built for Cameroonian businesses, then let us grow you online.",
    picks: [
      { name: "LBM", color: "#ff5a1f", line: "Point of sale, stock, repairs and payroll. POS free forever.", href: "https://lbm.loopingbinary.com", ext: true },
      { name: "LBPay Business", color: "#00b369", line: "Shop links and a QR code at the counter.", href: "https://lbpay.loopingbinary.com/products/business", ext: true },
      { name: "Grow", color: "#7cf5b0", line: "SEO, campaigns, social and a brand that converts.", href: "/solutions#grow" },
    ],
    cta: { label: "Start LBM free", href: "https://lbm.loopingbinary.com/signup", ext: true },
  },
  {
    id: "build",
    tab: "I need something built",
    title: "Tell us the problem. We ship the product.",
    body: "Web and mobile apps, SaaS, marketplaces and payments. Designed, engineered and launched by the team that runs ten products of its own.",
    picks: [
      { name: "Presto", color: "#f5c518", line: "A six-vertical marketplace with mobile money checkout.", href: "/work/presto" },
      { name: "Pejah", color: "#c4a574", line: "A braiding house in Arlington, Texas, booked online.", href: "/work/pejah" },
      { name: "Laji", color: "#6d4aff", line: "Tag, track and verify assets. Africa's ownership OS.", href: "/work/laji" },
    ],
    cta: { label: "Start a project", href: "/contact" },
  },
  {
    id: "learn",
    tab: "I want to learn tech",
    title: "Skills, then projects, then opportunity.",
    body: "Learn from people who are still shipping, on products that are actually live.",
    picks: [
      { name: "Intellex", color: "#00c853", line: "Courses, live mentors and an AI tutor.", href: "https://intellex.loopingbinary.com", ext: true },
      { name: "Internship", color: "#0097b2", line: "Eight weeks embedded in a live team.", href: "https://intern.loopingbinary.com", ext: true },
      { name: "Junior Dev", color: "#7cf5b0", line: "Season III. Teams of five, one Demo Day.", href: "https://juniordev.loopingbinary.com", ext: true },
    ],
    cta: { label: "See training", href: "/training" },
  },
  {
    id: "dev",
    tab: "I'm a developer",
    title: "Build on the same stack we run.",
    body: "Identity and payments for Cameroon, with docs, a sandbox and a developer console.",
    picks: [
      { name: "LBPay API", color: "#00b369", line: "Collections, payouts, sandbox and webhooks in XAF.", href: "https://lbpay.loopingbinary.com/docs", ext: true },
      { name: "LB Auth", color: "#b8c7ff", line: "OAuth 2.0, passwordless and Sign in with LoopingBinary.", href: "https://auth.loopingbinary.com", ext: true },
      { name: "LB App", color: "#0097b2", line: "One identity and wallet across every product.", href: "https://app.loopingbinary.com", ext: true },
    ],
    cta: { label: "Read the LBPay docs", href: "https://lbpay.loopingbinary.com/docs", ext: true },
  },
];

function Go({ href, ext, className, children }: { href: string; ext?: boolean; className?: string; children: React.ReactNode }) {
  return ext ? (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}

export default function PathPicker() {
  const [cur, setCur] = useState(0);
  const p = PATHS[cur];

  return (
    <section className="pk" id="start" aria-labelledby="pk-title">
      <header className="pk-head" data-reveal>
        <p className="pk-kicker">Start here</p>
        <h2 id="pk-title">What brings you to Looping Binary?</h2>
      </header>

      <div className="pk-tabs" role="tablist" aria-label="Choose your path">
        {PATHS.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            id={`pk-tab-${x.id}`}
            aria-selected={cur === i}
            aria-controls="pk-panel"
            className={cur === i ? "is-on" : ""}
            onClick={() => setCur(i)}
          >
            {x.tab}
          </button>
        ))}
      </div>

      <div className="pk-panel" id="pk-panel" role="tabpanel" aria-labelledby={`pk-tab-${p.id}`} key={p.id}>
        <div className="pk-copy">
          <h3>{p.title}</h3>
          <p>{p.body}</p>
          <Go href={p.cta.href} ext={p.cta.ext} className="xbtn xbtn--dark">{p.cta.label}</Go>
        </div>
        <ul className="pk-picks" role="list">
          {p.picks.map((k, i) => (
            <li key={k.name} style={{ ["--d" as string]: `${i * 70}ms` }}>
              <Go href={k.href} ext={k.ext} className="pk-pick">
                <i style={{ background: k.color }} />
                <div>
                  <b>{k.name}</b>
                  <span>{k.line}</span>
                </div>
                <em aria-hidden="true">›</em>
              </Go>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
