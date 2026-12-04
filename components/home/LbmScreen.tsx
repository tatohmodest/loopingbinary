export type LbmMode = "sell" | "stock" | "repairs" | "paid" | "payroll";

const NAV: { id: LbmMode | "home" | "customers"; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "sell", label: "Sell" },
  { id: "stock", label: "Stock" },
  { id: "repairs", label: "Repairs" },
  { id: "paid", label: "Payments" },
  { id: "customers", label: "Customers" },
  { id: "payroll", label: "Payroll" },
];

const PRODUCTS = [
  { code: "HP", name: "HP EliteBook 840 G5", spec: "i5 · 8GB · 256GB", price: "185 000", left: "2 left", hot: true },
  { code: "MA", name: "MacBook Air M1", spec: "M1 · 8GB · 256GB", price: "450 000", left: "1 left" },
  { code: "DE", name: "Dell Latitude 7490", spec: "i7 · 16GB · 512GB", price: "175 000", left: "6 left" },
  { code: "WI", name: "Wireless Mouse M185", spec: "Logitech", price: "7 500", left: "32 left" },
  { code: "SS", name: "SSD 512GB Kingston", spec: "NVMe", price: "32 000", left: "12 left" },
  { code: "LA", name: "Laptop Bag 15.6\"", spec: "Black", price: "9 000", left: "12 left" },
];

function Sell() {
  return (
    <div className="lbs-sell">
      <div className="lbs-grid">
        {PRODUCTS.map((p) => (
          <div key={p.code} className={`lbs-prod${p.hot ? " is-hot" : ""}`}>
            <span className="lbs-code">{p.code}</span>
            <b>{p.name}</b>
            <small>{p.spec}</small>
            <div className="lbs-row">
              <strong>{p.price}</strong>
              <small>{p.left}</small>
            </div>
          </div>
        ))}
      </div>
      <div className="lbs-cart">
        <b>Cart</b>
        <div className="lbs-line"><span>HP EliteBook 840 G5</span><span>185 000</span></div>
        <div className="lbs-line"><span>Wireless Mouse M185</span><span>7 500</span></div>
        <div className="lbs-split">
          <div><i style={{ background: "#9aa39d" }} />Cash<span>100 000</span></div>
          <div><i style={{ background: "#ffcc00" }} />MTN MoMo<span>50 000</span></div>
          <div><i style={{ background: "#3b82f6" }} />On credit<span>42 500</span></div>
        </div>
        <div className="lbs-charge"><span>Charge</span><span>192 500 FCFA</span></div>
      </div>
    </div>
  );
}

function Stock() {
  const rows = [
    { n: "HP EliteBook 840 G5", q: 2, max: 20, warn: true },
    { n: "MacBook Air M1", q: 1, max: 10, warn: true },
    { n: "Dell Latitude 7490", q: 6, max: 12 },
    { n: "Wireless Mouse M185", q: 32, max: 40 },
    { n: "SSD 512GB Kingston", q: 12, max: 20 },
  ];
  return (
    <div className="lbs-stock">
      <div className="lbs-table">
        <div className="lbs-th"><span>Item</span><span>On hand</span><span>Level</span></div>
        {rows.map((r) => (
          <div className="lbs-tr" key={r.n}>
            <span>{r.n}</span>
            <span className={r.warn ? "is-warn" : ""}>{r.q}</span>
            <span className="lbs-bar"><i style={{ width: `${(r.q / r.max) * 100}%` }} className={r.warn ? "is-warn" : ""} /></span>
          </div>
        ))}
      </div>
      <div className="lbs-label">
        <div className="lbs-label-top"><b>HP EliteBook 840 G5</b><b>185 000 FCFA</b></div>
        <small>S/N 5CG8307HPA · Grade A · i5 · 8GB</small>
        <div className="lbs-barcode" aria-hidden="true">
          {Array.from({ length: 46 }).map((_, i) => (
            <i key={i} style={{ width: [1, 2, 3, 1, 2][i % 5] }} />
          ))}
        </div>
        <small className="lbs-mono">U8ZYENPD</small>
        <small>Arrived without a barcode. Now it has one.</small>
      </div>
    </div>
  );
}

function Repairs() {
  const steps = ["Received", "Diagnosing", "Repairing", "Ready for pickup"];
  return (
    <div className="lbs-repairs">
      <div className="lbs-ticket">
        <small className="lbs-mono">REP-00214</small>
        <b>iPhone 12 · screen replacement</b>
        <small>Customer: Amina N. · Deposit 10 000 FCFA</small>
        <ol className="lbs-steps">
          {steps.map((s, i) => (
            <li key={s} className={i < 3 ? "is-done" : i === 3 ? "is-now" : ""}>{s}</li>
          ))}
        </ol>
      </div>
      <div className="lbs-wa">
        <small>WhatsApp · just now</small>
        <p>Hi Amina, your iPhone 12 is ready for pickup. Track it live: lbm.app/t/U8ZY</p>
      </div>
    </div>
  );
}

function Paid() {
  return (
    <div className="lbs-paid">
      <div className="lbs-donut">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="46" stroke="#2a2522" />
          <circle cx="60" cy="60" r="46" stroke="#9aa39d" strokeDasharray="150 289" />
          <circle cx="60" cy="60" r="46" stroke="#ffcc00" strokeDasharray="87 289" strokeDashoffset="-150" />
          <circle cx="60" cy="60" r="46" stroke="#ff7a00" strokeDasharray="52 289" strokeDashoffset="-237" />
        </svg>
        <div><b>952 500</b><small>sold today</small></div>
      </div>
      <ul className="lbs-legend">
        <li><i style={{ background: "#9aa39d" }} />Cash<span>52%</span></li>
        <li><i style={{ background: "#ffcc00" }} />MTN MoMo<span>30%</span></li>
        <li><i style={{ background: "#ff7a00" }} />Orange Money<span>18%</span></li>
      </ul>
      <div className="lbs-credit">
        <small>Credit &amp; instalments</small>
        <div><span>Boutique Ndolo</span><b>42 500</b><em>Reminder sent</em></div>
        <div><span>Paul T.</span><b>18 000</b><em>Due Friday</em></div>
      </div>
    </div>
  );
}

function Payroll() {
  const staff = [
    { n: "Brice K.", r: "Technician", p: "185 000" },
    { n: "Sandrine M.", r: "Cashier", p: "120 000" },
    { n: "Yves E.", r: "Stock lead", p: "140 000" },
  ];
  return (
    <div className="lbs-payroll">
      <div className="lbs-table">
        <div className="lbs-th"><span>Employee</span><span>Role</span><span>Net pay</span></div>
        {staff.map((s) => (
          <div className="lbs-tr" key={s.n}><span>{s.n}</span><span>{s.r}</span><span>{s.p}</span></div>
        ))}
      </div>
      <div className="lbs-slip">
        <small>Payslip · CNPS ready</small>
        <b>Brice K.</b>
        <div><span>Gross</span><span>205 000</span></div>
        <div><span>CNPS</span><span>-8 610</span></div>
        <div><span>Tax</span><span>-11 390</span></div>
        <div className="is-total"><span>Net</span><span>185 000 FCFA</span></div>
      </div>
    </div>
  );
}

export default function LbmScreen({ mode = "sell" }: { mode?: LbmMode }) {
  return (
    <div className="lbs" data-mode={mode}>
      <aside className="lbs-side">
        <span className="lbs-logo">LBM</span>
        {NAV.map((n) => (
          <span key={n.id} className={n.id === mode ? "is-on" : ""}>{n.label}</span>
        ))}
      </aside>
      <div className="lbs-main">
        {mode === "sell" && <Sell />}
        {mode === "stock" && <Stock />}
        {mode === "repairs" && <Repairs />}
        {mode === "paid" && <Paid />}
        {mode === "payroll" && <Payroll />}
      </div>
    </div>
  );
}
