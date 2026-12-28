import { useState } from 'react';

const HS_DATA = [
  { key: 'cotton', name: 'Cotton T-shirt (Knitted)', hs: '6109.10.00', bcd: '20%', sws: '10%', igst: '5%', policy: 'Free', note: 'Verified from Chapter 61 · RoDTEP eligible' },
  { key: 'solar', name: 'Solar Photovoltaic Module', hs: '8541.43.00', bcd: '40%', sws: '10%', igst: '12%', policy: 'ALMM / BIS', note: 'Verified from Chapter 85 · MNRE ALMM required' },
  { key: 'coffee', name: 'Roasted Coffee Beans', hs: '0901.21.10', bcd: '100%', sws: '10%', igst: '5%', policy: 'Free (FSSAI)', note: 'Verified from Chapter 09 · FSSAI clearance on import' },
  { key: 'lithium', name: 'Lithium-Ion Battery Pack', hs: '8507.60.00', bcd: '20%', sws: '10%', igst: '18%', policy: 'BIS CRS', note: 'Verified from Chapter 85 · BIS registration mandatory' },
];

function VayparindiaDemo() {
  const [query, setQuery] = useState('Cotton T-shirt');
  const [item, setItem] = useState(HS_DATA[0]);

  const lookup = (q) => {
    setQuery(q);
    const low = q.toLowerCase();
    const found = HS_DATA.find((x) => low.includes(x.key) || x.name.toLowerCase().includes(low)) || {
      name: q || 'Custom Product',
      hs: '8479.89.99',
      bcd: '7.5%',
      sws: '10%',
      igst: '18%',
      policy: 'Free',
      note: 'HSN Agent research match · verify final 8-digit classification on Vayparindia',
    };
    setItem(found);
  };

  return (
    <div className="ip">
      <div className="ip__top">
        <span className="mono">Vayparindia · Interactive HS Lookup</span>
        <span className="ip__badge mono">pgvector + HSN Agent</span>
      </div>
      <form className="ip__bar" onSubmit={(e) => { e.preventDefault(); lookup(query); }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type product (e.g. solar, coffee, lithium)" />
        <button type="submit">Lookup</button>
      </form>
      <div className="ip__chips">
        {HS_DATA.map((x) => (
          <button type="button" key={x.key} className={item.hs === x.hs ? 'on' : ''} onClick={() => lookup(x.name)}>
            {x.name.split(' (')[0]}
          </button>
        ))}
      </div>
      <div className="ip__card">
        <div className="ip__row-head">
          <strong>{item.name}</strong>
          <span className="ip__code mono">HS {item.hs}</span>
        </div>
        <div className="ip__metrics">
          <div><small>BCD</small><b>{item.bcd}</b></div>
          <div><small>SWS</small><b>{item.sws}</b></div>
          <div><small>IGST</small><b>{item.igst}</b></div>
          <div><small>Policy</small><b>{item.policy}</b></div>
        </div>
        <p className="ip__note">{item.note}</p>
      </div>
    </div>
  );
}

const DISPATCH_STEPS = [
  { label: 'Idle', detail: 'Tap Dispatch to match nearest ICU ambulance via MongoDB geo-query.' },
  { label: 'Matched · 1.4 km', detail: 'AMB-09 (ICU + Ventilator) accepted via Socket.IO · Driver Ravi K.' },
  { label: 'En route · ETA 5m', detail: 'Live GPS streaming every 3s · Hospital ER notified.' },
  { label: 'Arrived at patient', detail: 'OTP verified · Ready for in-transit Agora doctor consult.' },
];

function MediziiDemo() {
  const [step, setStep] = useState(0);
  const [callState, setCallState] = useState('');

  return (
    <div className="ip">
      <div className="ip__top">
        <span className="mono">AmbAnaX · Live Dispatch Simulator</span>
        <span className="ip__badge mono">Socket.IO + GPS</span>
      </div>
      <div className="ip__steps">
        {DISPATCH_STEPS.map((s, i) => (
          <button type="button" key={s.label} className={step === i ? 'on' : step > i ? 'done' : ''} onClick={() => setStep(i)}>
            {i + 1}. {s.label.split(' ·')[0]}
          </button>
        ))}
      </div>
      <div className="ip__card">
        <div className="ip__row-head">
          <strong>{DISPATCH_STEPS[step].label}</strong>
          <span className="ip__code mono">{step === 0 ? 'STANDBY' : 'LIVE'}</span>
        </div>
        <p className="ip__note">{DISPATCH_STEPS[step].detail}</p>
        <div className="ip__actions">
          <button type="button" className="ip__primary" onClick={() => setStep((s) => (s + 1) % DISPATCH_STEPS.length)}>
            {step === 0 ? 'Dispatch Ambulance' : step < 3 ? 'Next live event →' : 'Reset booking'}
          </button>
          <button type="button" onClick={() => setCallState('Twilio voice bridge connected to driver')}>Voice Call</button>
          <button type="button" onClick={() => setCallState('Agora ER doctor video room ready')}>Doctor Video</button>
        </div>
        {callState && <p className="ip__toast mono">{callState}</p>}
      </div>
    </div>
  );
}

function DriveLabsDemo() {
  const [car, setCar] = useState('Hatchback');
  const [slot, setSlot] = useState('07:00 AM');
  const [session, setSession] = useState('booked');

  return (
    <div className="ip">
      <div className="ip__top">
        <span className="mono">DriveLabs · Lesson & OTP/GPS Check</span>
        <span className="ip__badge mono">Zoho CRM + PhonePe</span>
      </div>
      <div className="ip__chips">
        {['Hatchback', 'SUV', 'Automatic EV'].map((c) => (
          <button type="button" key={c} className={car === c ? 'on' : ''} onClick={() => setCar(c)}>{c}</button>
        ))}
        {['07:00 AM', '05:00 PM'].map((s) => (
          <button type="button" key={s} className={slot === s ? 'on' : ''} onClick={() => setSlot(s)}>{s}</button>
        ))}
      </div>
      <div className="ip__card">
        <div className="ip__row-head">
          <strong>{car} · {slot}</strong>
          <span className="ip__code mono">{session === 'done' ? '+120 XP' : session === 'live' ? 'GPS ACTIVE' : 'SLOT READY'}</span>
        </div>
        <p className="ip__note">
          {session === 'booked' && 'Instructor assigned. Start lesson with student OTP + live GPS verification.'}
          {session === 'live' && 'OTP 4829 verified · GPS route tracking active (4.2 km covered · Parallel parking drill).'}
          {session === 'done' && 'Lesson completed · Progress synced to Student 360 & Zoho CRM.'}
        </p>
        <div className="ip__actions">
          <button
            type="button"
            className="ip__primary"
            onClick={() => setSession((s) => (s === 'booked' ? 'live' : s === 'live' ? 'done' : 'booked'))}
          >
            {session === 'booked' ? 'Verify OTP + Start GPS' : session === 'live' ? 'End Lesson & Sync CRM' : 'Book Next Slot'}
          </button>
        </div>
      </div>
    </div>
  );
}

const LAW_QS = [
  {
    q: 'Under the Indian Contract Act, 1872, an agreement without consideration is —',
    opts: ['Voidable at option of promisor', 'Void, subject to s.25 exceptions', 'Always valid if written', 'Illegal'],
    ans: 1,
  },
  {
    q: 'Article 21 of the Constitution of India guarantees —',
    opts: ['Right to Property', 'Protection of life and personal liberty', 'Freedom of Trade', 'Right to Vote'],
    ans: 1,
  },
];

function SimplyLawgicDemo() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState({});
  const cur = LAW_QS[idx];
  const score = LAW_QS.reduce((acc, q, i) => {
    if (picked[i] === undefined) return acc;
    return acc + (picked[i] === q.ans ? 2 : -0.5);
  }, 0);

  return (
    <div className="ip">
      <div className="ip__top">
        <span className="mono">Simply Lawgic · Timed Test Engine</span>
        <span className="ip__badge mono">Score: {score.toFixed(1)} (+2 / −0.5)</span>
      </div>
      <div className="ip__card">
        <p className="ip__q">Q{idx + 1}. {cur.q}</p>
        <div className="ip__opts">
          {cur.opts.map((o, i) => {
            const chosen = picked[idx] === i;
            const cls = chosen ? (i === cur.ans ? 'ok' : 'bad') : '';
            return (
              <button type="button" key={o} className={cls} onClick={() => setPicked((p) => ({ ...p, [idx]: i }))}>
                {o}
              </button>
            );
          })}
        </div>
        <div className="ip__actions">
          <button type="button" className="ip__primary" onClick={() => setIdx((i) => (i + 1) % LAW_QS.length)}>
            {idx === 0 ? 'Next question →' : 'Previous question ←'}
          </button>
          <button type="button" onClick={() => setPicked({})}>Reset test</button>
        </div>
      </div>
    </div>
  );
}

function NkcplDemo() {
  const [lakhs, setLakhs] = useState(65);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const P = lakhs * 100000;
  const r = rate / 12 / 100;
  const n = years * 12;
  const emi = Math.round((P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));

  return (
    <div className="ip">
      <div className="ip__top">
        <span className="mono">NKCPL · Home-Loan EMI Calculator</span>
        <span className="ip__badge mono">₹{emi.toLocaleString('en-IN')}/mo</span>
      </div>
      <div className="ip__card ip__sliders">
        <label>
          <span>Loan amount: <b>₹{lakhs} Lakh</b></span>
          <input type="range" min="20" max="200" step="5" value={lakhs} onChange={(e) => setLakhs(+e.target.value)} />
        </label>
        <label>
          <span>Interest rate: <b>{rate}%</b></span>
          <input type="range" min="7" max="13" step="0.25" value={rate} onChange={(e) => setRate(+e.target.value)} />
        </label>
        <label>
          <span>Tenure: <b>{years} years</b></span>
          <input type="range" min="5" max="30" step="1" value={years} onChange={(e) => setYears(+e.target.value)} />
        </label>
      </div>
    </div>
  );
}

const INIT_LEADS = [
  { id: 1, title: 'Bali 6D · Couple', budget: '₹1.2L', stage: 'New' },
  { id: 2, title: 'Kashmir 5D · Family', budget: '₹85K', stage: 'Quoted' },
  { id: 3, title: 'Vietnam 7D · Group', budget: '₹2.4L', stage: 'Confirmed' },
];
const STAGES = ['New', 'Quoted', 'Confirmed'];

function TriptrixDemo() {
  const [leads, setLeads] = useState(INIT_LEADS);

  const advance = (id) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, stage: STAGES[(STAGES.indexOf(l.stage) + 1) % STAGES.length] } : l)),
    );
  };

  return (
    <div className="ip">
      <div className="ip__top">
        <span className="mono">Triptrix · Sales Enquiry Kanban</span>
        <span className="ip__badge mono">Click a lead to move stage</span>
      </div>
      <div className="ip__kanban">
        {STAGES.map((stage) => (
          <div className="ip__col" key={stage}>
            <small className="mono">{stage}</small>
            {leads.filter((l) => l.stage === stage).map((l) => (
              <button type="button" key={l.id} className="ip__lead" onClick={() => advance(l.id)}>
                <strong>{l.title}</strong>
                <span className="mono">{l.budget} · Move →</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const OMS_INIT = [
  { id: '#QA-10482', city: 'Doha', role: 'Delivery', status: 'Out for delivery' },
  { id: '#SA-22917', city: 'Riyadh', role: 'Vendor', status: 'Vendor assigned' },
  { id: '#QA-10483', city: 'Lusail', role: 'Shop', status: 'Slot 4–6 PM' },
  { id: '#SA-22918', city: 'Jeddah', role: 'Delivery', status: 'Delivered' },
];
const OMS_STATUSES = ['Vendor assigned', 'Slot 4–6 PM', 'Out for delivery', 'Delivered'];

export function FnpOmsDemo() {
  const [tab, setTab] = useState('Admin');
  const [rows, setRows] = useState(OMS_INIT);
  const [toast, setToast] = useState('');

  const visible = tab === 'Admin' ? rows : rows.filter((r) => r.role === tab);
  const cycleStatus = (id) => {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: OMS_STATUSES[(OMS_STATUSES.indexOf(r.status) + 1) % OMS_STATUSES.length] } : r,
      ),
    );
  };

  return (
    <div className="mock mock--oms mock--interactive">
      <div className="mock__tabs">
        {['Admin', 'Vendor', 'Delivery', 'Shop'].map((t) => (
          <button type="button" key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="mock__kpis">
        <div><small>Active view</small><b>{tab}</b></div>
        <div><small>Orders</small><b>{visible.length}</b></div>
        <button type="button" className="mock__kpi-btn" onClick={() => setToast(`Exported ${visible.length} ${tab} orders to CSV`)}>
          <small>Bulk ops</small><b>Export CSV ↓</b>
        </button>
      </div>
      <div className="mock__table">
        {visible.map((r) => (
          <div key={r.id} className="mock__row">
            <span className="mono">{r.id}</span>
            <span>{r.city}</span>
            <button
              type="button"
              className={`tag tag--${r.status === 'Delivered' || r.status === 'Out for delivery' ? 'ok' : 'mid'}`}
              onClick={() => cycleStatus(r.id)}
              title="Click to update status"
            >
              {r.status}
            </button>
          </div>
        ))}
      </div>
      {toast && <p className="ip__toast mono">{toast}</p>}
    </div>
  );
}

const demos = {
  vayparindia: VayparindiaDemo,
  medizii: MediziiDemo,
  drivelabs: DriveLabsDemo,
  simplylawgic: SimplyLawgicDemo,
  nkcpl: NkcplDemo,
  triptrix: TriptrixDemo,
  fnp: FnpOmsDemo,
};

export default function InteractivePreview({ id }) {
  const Demo = demos[id];
  return Demo ? <Demo /> : null;
}
