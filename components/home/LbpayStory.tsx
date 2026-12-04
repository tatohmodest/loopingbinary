"use client";

import { useEffect, useRef } from "react";
import PayPhone from "@/components/home/PayPhone";

const FEATURES = [
  {
    k: "@handle",
    t: "Your name is your account.",
    b: "Send to @amina, not to a 9-digit number you copied wrong. MTN and Orange run underneath.",
  },
  {
    k: "Savings pots",
    t: "Save like you mean it.",
    b: "Daily, weekly or monthly auto-save, with a skip penalty from 1% to 25% that you choose.",
  },
  {
    k: "Business",
    t: "Get paid at the counter.",
    b: "Shop pages, product links and a QR code customers scan with any wallet.",
  },
  {
    k: "Developers",
    t: "A payments API with a sandbox.",
    b: "Collections, payouts and webhooks for XAF, documented and testable before you go live.",
  },
];

const FEES = [
  { n: "0", u: "XAF", l: "Wallet to wallet. Always." },
  { n: "1.6", u: "%", l: "Add money" },
  { n: "2.5", u: "%", l: "Out to MTN or Orange" },
  { n: "500k", u: "XAF", l: "Per transfer, before ID check" },
];

export default function LbpayStory() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const el = root.querySelector<HTMLElement>(".lp-phone [data-count]");
    if (!el) return;
    const target = 248750;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ");
    let raf = 0;
    if (!reduce) el.textContent = "0";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (reduce) return;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1600);
          el.textContent = fmt(target * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="lp" id="lbpay" ref={ref} aria-labelledby="lp-title">
      <header className="lp-head" data-reveal>
        <p className="lp-kicker">LBPay</p>
        <h2 id="lp-title">The quiet confidence of a bank.<br /><em>The speed of Mobile Money.</em></h2>
        <p className="lp-lede">
          Every fee is shown before you confirm with your PIN. Every movement gets a
          ledger entry. Failed payouts are refunded automatically.
        </p>
      </header>

      <div className="lp-stage">
        <ul className="lp-feats lp-feats--l" role="list">
          {FEATURES.slice(0, 2).map((f) => (
            <li key={f.k} data-reveal><small>{f.k}</small><b>{f.t}</b><p>{f.b}</p></li>
          ))}
        </ul>
        <div className="lp-phone" data-reveal>
          <PayPhone />
        </div>
        <ul className="lp-feats lp-feats--r" role="list">
          {FEATURES.slice(2).map((f) => (
            <li key={f.k} data-reveal><small>{f.k}</small><b>{f.t}</b><p>{f.b}</p></li>
          ))}
        </ul>
      </div>

      <ul className="lp-fees" role="list" data-reveal>
        {FEES.map((f) => (
          <li key={f.l}>
            <b>{f.n}<small>{f.u}</small></b>
            <span>{f.l}</span>
          </li>
        ))}
      </ul>

      <div className="lp-next" data-reveal>
        <div className="lp-route" aria-hidden="true">
          <span>Douala</span>
          <svg viewBox="0 0 200 40"><path d="M4 30 Q100 -10 196 30" /></svg>
          <span>Lagos</span>
        </div>
        <div>
          <p className="lp-soon">Opening soon</p>
          <h3>Send across the border at a flat 2.5%.</h3>
          <p>XAF to naira from the same wallet, with the rate locked when you confirm. Cards are coming next.</p>
        </div>
        <div className="lp-next-cta">
          <a className="xbtn xbtn--pay" href="https://lbpay.loopingbinary.com/signup" target="_blank" rel="noopener noreferrer">Open your free account</a>
          <a className="xlink xlink--pay" href="https://lbpay.loopingbinary.com/docs" target="_blank" rel="noopener noreferrer">Read the API docs <span aria-hidden="true">›</span></a>
        </div>
      </div>
    </section>
  );
}
