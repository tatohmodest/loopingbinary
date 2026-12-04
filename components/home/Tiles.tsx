import Link from "next/link";
import LbmScreen from "@/components/home/LbmScreen";
import PayPhone from "@/components/home/PayPhone";

const SMALL = [
  {
    slug: "intellex",
    theme: "intellex",
    name: "Intellex",
    line: "Learn skills that actually ship.",
    sub: "Courses, live mentors and an AI tutor on one account.",
    href: "https://intellex.loopingbinary.com",
    image: "/lb_projects/intellex.png",
  },
  {
    slug: "junior-dev",
    theme: "jd",
    name: "Junior Dev",
    eyebrow: "Season III",
    line: "All fields. One arena.",
    sub: "Teams of five, real modules, a leaderboard that does not lie.",
    href: "https://juniordev.loopingbinary.com",
    image: "/lb_projects/lbjeds3.png",
  },
  {
    slug: "zela",
    theme: "zela",
    name: "Zela",
    line: "Shopping, but social.",
    sub: "Verified local vendors in a feed. Escrow and mobile money.",
    href: "https://zela.loopingbinary.com",
    image: "/lb_projects/zela.png",
  },
  {
    slug: "tech-shop",
    theme: "shop",
    name: "Tech Shop",
    line: "Serious machines. Local prices.",
    sub: "Laptops and accessories in clear XAF, delivered in Douala and Yaoundé.",
    href: "https://shop.loopingbinary.com",
    image: "/lb_projects/lbtechshop.png",
  },
];

export default function Tiles() {
  return (
    <section className="tl" id="latest" aria-label="Latest products">
      <article className="tile tile--lbm" data-reveal>
        <div className="tile-copy">
          <p className="tile-eyebrow"><span className="tile-new">New</span> LBM</p>
          <h2>Your whole business.<br /><em>One instrument.</em></h2>
          <p className="tile-sub">
            Sell, stock, repair, produce and get paid in cash, MTN MoMo or
            Orange Money. Point of sale is free forever.
          </p>
          <div className="tile-cta">
            <a className="xbtn xbtn--lbm" href="https://lbm.loopingbinary.com/signup" target="_blank" rel="noopener noreferrer">Start free for 30 days</a>
            <Link className="xlink xlink--lbm" href="#lbm">Take the tour <span aria-hidden="true">›</span></Link>
          </div>
        </div>
        <div className="tile-device tile-device--lbm">
          <div className="xwin">
            <div className="xwin-bar"><i /><i /><i /><span>lbm.loopingbinary.com</span></div>
            <LbmScreen mode="sell" />
          </div>
          <div className="tile-toast">
            <span className="tile-toast-ic">M</span>
            <div><small>MTN MoMo received</small><b>+50 000 FCFA</b></div>
          </div>
        </div>
      </article>

      <article className="tile tile--pay" data-reveal>
        <div className="tile-copy">
          <p className="tile-eyebrow">LBPay</p>
          <h2>Money that feels<br /><em>at home.</em></h2>
          <p className="tile-sub">
            One XAF wallet with your own @handle. Wallet-to-wallet transfers are
            always free.
          </p>
          <div className="tile-cta">
            <a className="xbtn xbtn--pay" href="https://lbpay.loopingbinary.com/signup" target="_blank" rel="noopener noreferrer">Open your free account</a>
            <Link className="xlink xlink--pay" href="#lbpay">See what&apos;s new <span aria-hidden="true">›</span></Link>
          </div>
        </div>
        <div className="tile-device tile-device--pay">
          <PayPhone />
          <div className="tile-chip tile-chip--a"><b>PIN confirmed</b><small>Ledger entry recorded</small></div>
          <div className="tile-chip tile-chip--b"><b>20 000 XAF sent</b><small>to @amina · free</small></div>
        </div>
      </article>

      <div className="tl-grid">
        {SMALL.map((t) => (
          <article key={t.slug} className={`tile tile--sm tile--${t.theme}`} data-reveal>
            <div className="tile-copy">
              <p className="tile-eyebrow">{t.eyebrow ? `${t.name} · ${t.eyebrow}` : t.name}</p>
              <h3>{t.line}</h3>
              <p className="tile-sub">{t.sub}</p>
              <div className="tile-cta">
                <a className="xlink" href={t.href} target="_blank" rel="noopener noreferrer">Open {t.name} <span aria-hidden="true">›</span></a>
                <Link className="xlink" href={`/work/${t.slug}`}>Learn more <span aria-hidden="true">›</span></Link>
              </div>
            </div>
            <div className="tile-shot">
              <div className="xwin xwin--sm">
                <div className="xwin-bar"><i /><i /><i /></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.image} alt={`${t.name} screenshot`} loading="lazy" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
