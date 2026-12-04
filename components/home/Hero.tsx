"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const LOOP =
  "M600,250 C760,60 1060,70 1060,250 C1060,430 760,440 600,250 C440,60 140,70 140,250 C140,430 440,440 600,250 Z";

// App icons come from each product's own repo / live site. Products without
// their own icon yet (Tech Shop, LB Vote, LB Auth) wear the Looping Binary mark.
const LB_MARK = "/lblogo/infinity.png";

const RIDERS: { label: string; logo: string; hot?: boolean; mark?: boolean; bg?: string }[] = [
  { label: "LBM", logo: "/logos/lbm.png", hot: true, bg: "#ffffff" },
  { label: "LBPay", logo: "/logos/lbpay.png" },
  { label: "Intellex", logo: "/logos/intellex.png" },
  { label: "Zela", logo: "/logos/zela.png" },
  { label: "Junior Dev", logo: "/logos/junior-dev.png" },
  { label: "Tech Shop", logo: LB_MARK, mark: true },
  { label: "LB Vote", logo: LB_MARK, mark: true },
  { label: "LB Auth", logo: LB_MARK, mark: true },
];

const ICON = 32;

const DUR = 36;

export default function Hero() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => (mq.matches ? svg.pauseAnimations() : svg.unpauseAnimations());
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <section className="hx" aria-labelledby="hx-title">
      <div className="hx-glow" aria-hidden="true" />

      <a className="hx-news" href="https://lbm.loopingbinary.com" target="_blank" rel="noopener noreferrer">
        <span className="hx-news-tag">New</span>
        Meet LBM. Your whole business, one instrument.
        <span className="hx-news-go" aria-hidden="true">›</span>
      </a>

      <h1 id="hx-title" className="hx-title">
        <span style={{ ["--i" as string]: 0 }}>We build.</span>{" "}
        <span style={{ ["--i" as string]: 1 }}>We grow.</span>{" "}
        <span style={{ ["--i" as string]: 2 }} className="hx-title-hot">We train.</span>
      </h1>

      <p className="hx-sub">
        Looping Binary is a technology company in Douala. We build software for
        businesses, grow them online, train the people who build it, and run
        ten products of our own.
      </p>

      <div className="hx-cta">
        <Link href="#latest" className="xbtn xbtn--light">Explore what&apos;s new</Link>
        <Link href="/contact" className="xlink xlink--light">Start a project <span aria-hidden="true">›</span></Link>
      </div>

      <div className="hx-stage" aria-hidden="true">
        <svg ref={svgRef} viewBox="0 0 1200 500" className="hx-loop">
          <defs>
            <linearGradient id="hx-flow" x1="0" x2="1">
              <stop offset="0" stopColor="#00c853" stopOpacity="0" />
              <stop offset="0.5" stopColor="#7cf5b0" />
              <stop offset="1" stopColor="#00c853" stopOpacity="0" />
            </linearGradient>
            <filter id="hx-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>
          <path id="hx-path" d={LOOP} className="hx-track" />
          <path d={LOOP} className="hx-glowline" filter="url(#hx-blur)" />
          <path d={LOOP} className="hx-flowline" />
          <path d={LOOP} className="hx-flowline hx-flowline--b" />
          {RIDERS.map((r, i) => {
            const w = r.label.length * 11 + 64;
            const ix = -w / 2 + 6;
            const clip = `hx-clip-${i}`;
            return (
              <g key={r.label} className={`hx-rider${r.hot ? " is-hot" : ""}`}>
                <animateMotion
                  dur={`${DUR}s`}
                  repeatCount="indefinite"
                  begin={`-${(DUR / RIDERS.length) * i}s`}
                >
                  <mpath href="#hx-path" />
                </animateMotion>
                <g className="hx-rider-in">
                  <rect x={-w / 2} y={-22} width={w} height={44} rx={22} />
                  <clipPath id={clip}>
                    <rect x={ix} y={-ICON / 2} width={ICON} height={ICON} rx={ICON / 2} />
                  </clipPath>
                  <g clipPath={`url(#${clip})`}>
                    <rect
                      x={ix}
                      y={-ICON / 2}
                      width={ICON}
                      height={ICON}
                      fill={r.bg ?? (r.mark ? "#f5f5f7" : "#0b0f0d")}
                    />
                    <image
                      href={r.logo}
                      x={r.mark ? ix + 3 : ix}
                      y={r.mark ? -ICON / 2 + 3 : -ICON / 2}
                      width={r.mark ? ICON - 6 : ICON}
                      height={r.mark ? ICON - 6 : ICON}
                      preserveAspectRatio={r.mark ? "xMidYMid meet" : "xMidYMid slice"}
                    />
                  </g>
                  <text x={ix + ICON + 10} y={6}>{r.label}</text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="hx-facts" role="list">
        <li><b>10</b><span>products we run</span></li>
        <li><b>5</b><span>client launches in 2026</span></li>
        <li><b>4</b><span>offers: build, grow, train, operate</span></li>
        <li><b>1</b><span>company, Douala</span></li>
      </ul>
    </section>
  );
}
