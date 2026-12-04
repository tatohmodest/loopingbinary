export default function PayPhone({ balance = "248 750" }: { balance?: string }) {
  return (
    <div className="pp" aria-hidden="true">
      <div className="pp-notch" />
      <div className="pp-screen">
        <div className="pp-top">
          <span className="pp-avatar">MT</span>
          <div>
            <small>Good morning</small>
            <b>@modest</b>
          </div>
        </div>
        <div className="pp-card">
          <small>Wallet balance</small>
          <b className="pp-bal">
            <span data-count>{balance}</span> <em>XAF</em>
          </b>
          <small className="pp-verified">LBPay · Cameroon</small>
        </div>
        <div className="pp-actions">
          {["Send", "Request", "Deposit", "Scan"].map((a) => (
            <span key={a}>
              <i />
              {a}
            </span>
          ))}
        </div>
        <div className="pp-pot">
          <svg viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="18" />
            <circle cx="22" cy="22" r="18" className="pp-pot-fill" />
          </svg>
          <div>
            <b>Laptop fund</b>
            <small>Auto-save weekly · 62%</small>
          </div>
        </div>
        <small className="pp-label">Activity</small>
        <ul className="pp-list">
          <li><span className="pp-ic">A</span><div><b>Amina N.</b><small>@amina · Wallet</small></div><em className="is-in">+15 000</em></li>
          <li><span className="pp-ic pp-ic--mtn">M</span><div><b>MTN ••• 41</b><small>Mobile Money · 2.5%</small></div><em>-8 500</em></li>
          <li><span className="pp-ic pp-ic--org">O</span><div><b>Rent, January</b><small>Orange Money</small></div><em>-2 500</em></li>
        </ul>
      </div>
    </div>
  );
}
