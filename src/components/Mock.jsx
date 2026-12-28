import { FnpOmsDemo } from './InteractivePreview.jsx';

// Product-UI illustrations for projects that are apps/back-ends (no public screenshot).

function Exam() {
  return (
    <div className="mock mock--exam">
      <div className="mock__examhead">
        <span className="mono">Judiciary Prelims · Test 14</span>
        <b className="mono">⏱ 42:18</b>
      </div>
      <p className="mock__q">Q 27. Under the Indian Contract Act, 1872, an agreement without consideration is —</p>
      <ul className="mock__opts">
        <li>Voidable at the option of the promisor</li>
        <li className="on">Void, subject to the exceptions in s.25</li>
        <li>Valid if in writing</li>
        <li>Illegal</li>
      </ul>
      <div className="mock__examfoot">
        <span>+2 correct · −0.5 wrong</span>
        <div className="mock__progress"><i /></div>
      </div>
    </div>
  );
}

function Oms() {
  const rows = [
    ['#QA-10482', 'Doha', 'Out for delivery', 'ok'],
    ['#SA-22917', 'Riyadh', 'Vendor assigned', 'mid'],
    ['#QA-10483', 'Lusail', 'Slot 4–6 PM', 'mid'],
    ['#SA-22918', 'Jeddah', 'Delivered', 'ok'],
  ];
  return (
    <div className="mock mock--oms">
      <div className="mock__tabs">
        {['Admin', 'Vendor', 'Delivery', 'Shop'].map((t, i) => (
          <span key={t} className={i === 0 ? 'on' : ''}>{t}</span>
        ))}
      </div>
      <div className="mock__kpis">
        <div><small>User roles</small><b>4</b></div>
        <div><small>Countries</small><b>QA · SA</b></div>
        <div><small>Bulk ops</small><b>CSV</b></div>
      </div>
      <div className="mock__table">
        {rows.map((r) => (
          <div key={r[0]} className="mock__row">
            <span className="mono">{r[0]}</span><span>{r[1]}</span><span className={`tag tag--${r[3]}`}>{r[2]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const map = { exam: Exam, oms: FnpOmsDemo };

export default function Mock({ type }) {
  const C = map[type];
  return C ? <C /> : null;
}
