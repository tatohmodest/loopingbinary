"use client";

import { useEffect, useRef, useState } from "react";
import LbmScreen, { type LbmMode } from "@/components/home/LbmScreen";

const STEPS: { mode: LbmMode; kicker: string; title: string; body: string }[] = [
  {
    mode: "sell",
    kicker: "Sell",
    title: "A till that knows your shop.",
    body: "Tap, charge, done. One sale can be split across cash, MTN MoMo, Orange Money, card and credit. Point of sale, invoices and customers are free forever.",
  },
  {
    mode: "stock",
    kicker: "Stock",
    title: "Every unit, accounted for.",
    body: "Multi-shop stock, low-stock alerts, batches with first-expiry-first-out, and barcode labels for the things that arrived without one.",
  },
  {
    mode: "repairs",
    kicker: "Repairs",
    title: "Customers stop calling to ask.",
    body: "Each job gets a ticket and a live tracking link on WhatsApp. Received, diagnosing, repairing, ready. Your phone goes quiet.",
  },
  {
    mode: "paid",
    kicker: "Get paid",
    title: "See where the money came from.",
    body: "Cash, MoMo and Orange in one view. Credit and instalments with WhatsApp reminders, so the 42 500 you are owed does not disappear.",
  },
  {
    mode: "payroll",
    kicker: "People",
    title: "Payroll without the spreadsheet.",
    body: "Employees, attendance and CNPS-ready payslips. SYSCOHADA accounting and LBM AI are one switch away.",
  },
];

export default function LbmStory() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      let best = 0;
      let dist = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="ls" id="lbm" aria-labelledby="ls-title">
      <header className="ls-head" data-reveal>
        <p className="ls-kicker">LBM · Looping Binary Management</p>
        <h2 id="ls-title">Big-ERP power,<br />priced for a shop in Akwa.</h2>
        <p className="ls-lede">
          Phone shops, pharmacies, boutiques, restaurants, workshops and factories.
          LBM shapes itself to your trade, and you only pay for the apps you switch on.
        </p>
      </header>

      <div className="ls-body">
        <div className="ls-steps">
          {STEPS.map((s, i) => (
            <div
              key={s.mode}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              className={`ls-step${active === i ? " is-on" : ""}`}
            >
              <p className="ls-step-k"><span>0{i + 1}</span>{s.kicker}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className="ls-inline" aria-hidden="true">
                <LbmScreen mode={s.mode} />
              </div>
            </div>
          ))}
        </div>

        <div className="ls-stick" aria-hidden="true">
          <div className="ls-device">
            <div className="xwin xwin--dark">
              <div className="xwin-bar"><i /><i /><i /><span>lbm.loopingbinary.com</span></div>
              <div className="ls-screens">
                {STEPS.map((s, i) => (
                  <div key={s.mode} className={`ls-screen${active === i ? " is-on" : ""}`}>
                    <LbmScreen mode={s.mode} />
                  </div>
                ))}
              </div>
            </div>
            <ol className="ls-dots">
              {STEPS.map((s, i) => (
                <li key={s.mode} className={active === i ? "is-on" : ""} />
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="ls-price" data-reveal>
        <div>
          <b>Free</b>
          <span>Point of sale, invoices, customers and credit. Forever.</span>
        </div>
        <div>
          <b>1,000<small> FCFA/mo</small></b>
          <span>Apps start here. Inventory, repairs, payroll, accounting, AI.</span>
        </div>
        <div>
          <b>32,917<small> FCFA/mo</small></b>
          <span>Everything. 14 apps, unlimited users. Two months free yearly.</span>
        </div>
        <div className="ls-price-cta">
          <a className="xbtn xbtn--lbm" href="https://lbm.loopingbinary.com/signup" target="_blank" rel="noopener noreferrer">Start free for 30 days</a>
          <small>No card. No consultant. Live in 2 minutes.</small>
        </div>
      </div>
    </section>
  );
}
