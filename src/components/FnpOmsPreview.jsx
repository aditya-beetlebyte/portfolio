import { useState } from 'react';

const INIT_ORDERS = [
  {
    id: '58910482',
    orderNo: '#FNP-QA-10482',
    subNo: 'QA-10482-S1',
    date: '2026-12-23',
    slot: '4:00 PM – 6:00 PM',
    name: 'Fatima Al-Mansoor',
    phone: '+974 5512 8890',
    city: 'Doha',
    country: 'Qatar',
    items: 2,
    product: '24 Red Roses Bouquet + Truffle Cake',
    amount: 'QAR 349',
    payment: 'Paid',
    vendor: 'Doha Blooms LLC',
    driver: 'Imran Khan',
    status: 'Out for Delivery',
    roleTag: 'Delivery',
  },
  {
    id: '58922917',
    orderNo: '#FNP-SA-22917',
    subNo: 'SA-22917-S1',
    date: '2026-12-23',
    slot: '1:00 PM – 4:00 PM',
    name: 'Khalid Al-Harbi',
    phone: '+966 50 441 9023',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    items: 1,
    product: 'Luxury Oud & Ferrero Hamper',
    amount: 'SAR 420',
    payment: 'COD',
    vendor: 'Riyadh Royal Cakes',
    driver: 'Tariq Saeed',
    status: 'Allocated',
    roleTag: 'Vendor',
  },
  {
    id: '58910483',
    orderNo: '#FNP-QA-10483',
    subNo: 'QA-10483-S1',
    date: '2026-12-24',
    slot: '6:00 PM – 9:00 PM',
    name: 'Nadia Al-Thani',
    phone: '+974 6671 2245',
    city: 'Lusail',
    country: 'Qatar',
    items: 3,
    product: 'Orchid Glass Vase + Macaron Box',
    amount: 'QAR 515',
    payment: 'Paid',
    vendor: 'Lusail Gift House',
    driver: 'Unassigned',
    status: 'Accepted',
    roleTag: 'Shop',
  },
  {
    id: '58922918',
    orderNo: '#FNP-SA-22918',
    subNo: 'SA-22918-S1',
    date: '2026-12-23',
    slot: '10:00 AM – 1:00 PM',
    name: 'Omar Al-Zahrani',
    phone: '+966 55 819 3340',
    city: 'Jeddah',
    country: 'Saudi Arabia',
    items: 2,
    product: 'Belgian Chocolate Cake (1 kg)',
    amount: 'SAR 265',
    payment: 'Paid',
    vendor: 'Jeddah Florist Co.',
    driver: 'Bilal Ahmed',
    status: 'Delivered',
    roleTag: 'Delivery',
  },
  {
    id: '58922919',
    orderNo: '#FNP-SA-22919',
    subNo: 'SA-22919-S2',
    date: '2026-12-24',
    slot: '11:00 PM – 12:00 AM',
    name: 'Sara Al-Qahtani',
    phone: '+966 54 312 7781',
    city: 'Riyadh',
    country: 'Saudi Arabia',
    items: 1,
    product: 'Midnight Pink Lilies & Teddy Combo',
    amount: 'SAR 310',
    payment: 'COD',
    vendor: 'Riyadh Royal Cakes',
    driver: 'Tariq Saeed',
    status: 'Allocated',
    roleTag: 'Vendor',
  },
];

const VENDORS = [
  { name: 'Doha Blooms LLC', city: 'Doha', type: 'Flowers & Gifts', active: true },
  { name: 'Riyadh Royal Cakes', city: 'Riyadh', type: 'Bakery & Hampers', active: true },
  { name: 'Lusail Gift House', city: 'Lusail', type: 'Non-Bakery', active: true },
  { name: 'Jeddah Florist Co.', city: 'Jeddah', type: 'Flowers & Bakery', active: true },
];

const INIT_BLOCKERS = [
  { id: 1, city: 'Doha', method: 'Fixed Time', date: '2026-12-25', slot: '4:00 PM – 6:00 PM', status: true },
  { id: 2, city: 'Riyadh', method: 'Midnight', date: '2026-12-24', slot: '11:00 PM – 12:00 AM', status: true },
  { id: 3, city: 'Jeddah', method: 'Standard', date: '2026-12-26', slot: '10:00 AM – 1:00 PM', status: false },
];

const STATUS_FLOW = ['Allocated', 'Accepted', 'Out for Delivery', 'Delivered'];
const PORTALS = ['Admin', 'Vendor', 'Delivery Partner', 'Shop / Baker'];

export default function FnpOmsPreview() {
  const [portal, setPortal] = useState('Admin');
  const [page, setPage] = useState('suborders');
  const [ordersOpen, setOrdersOpen] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);
  const [orders, setOrders] = useState(INIT_ORDERS);
  const [vendors, setVendors] = useState(VENDORS);
  const [blockers, setBlockers] = useState(INIT_BLOCKERS);
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);
  const [challanOrder, setChallanOrder] = useState(null);
  const [detailOrder, setDetailOrder] = useState(null);
  const [toast, setToast] = useState('');
  const [newBlock, setNewBlock] = useState({ city: 'Doha', method: 'Fixed Time', date: '2026-12-27', slot: '1:00 PM – 4:00 PM' });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 3200);
  };

  const portalOrders = orders.filter((o) => {
    if (portal === 'Vendor') return o.vendor === 'Riyadh Royal Cakes' || o.roleTag === 'Vendor';
    if (portal === 'Delivery Partner') return o.driver !== 'Unassigned';
    if (portal === 'Shop / Baker') return o.roleTag === 'Shop' || o.product.toLowerCase().includes('cake');
    return true;
  });

  const filtered = portalOrders.filter((o) => {
    const matchCity = cityFilter === 'All' || o.city === cityFilter;
    const q = search.trim().toLowerCase();
    const matchQ = !q || `${o.orderNo} ${o.subNo} ${o.name} ${o.phone} ${o.city} ${o.product} ${o.vendor}`.toLowerCase().includes(q);
    return matchCity && matchQ;
  });

  const toggleSelect = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const cycleStatus = (id) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const next = STATUS_FLOW[(STATUS_FLOW.indexOf(o.status) + 1) % STATUS_FLOW.length];
        notify(`${o.subNo} status updated to "${next}"`);
        return { ...o, status: next };
      }),
    );
  };

  const assignVendor = (id, vendor) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, vendor } : o)));
    notify(`Vendor reassigned to ${vendor}`);
  };

  const addBulkCsv = () => {
    const num = 22920 + orders.length;
    const added = {
      id: String(58900000 + num),
      orderNo: `#FNP-QA-${num}`,
      subNo: `QA-${num}-S1`,
      date: '2026-12-25',
      slot: '4:00 PM – 6:00 PM',
      name: 'Hassan Al-Kuwari',
      phone: '+974 5019 4412',
      city: 'Doha',
      country: 'Qatar',
      items: 1,
      product: 'White Roses & Chocolate Box (CSV Import)',
      amount: 'QAR 295',
      payment: 'Paid',
      vendor: 'Doha Blooms LLC',
      driver: 'Imran Khan',
      status: 'Allocated',
      roleTag: 'Vendor',
    };
    setOrders((prev) => [added, ...prev]);
    notify(`CSV Bulk Upload: Imported ${added.orderNo} from Shopify QA`);
  };

  const exportCsv = () => {
    const count = selectedIds.length || filtered.length;
    notify(`Exported ${count} suborders to fnp-oms-suborders.csv`);
  };

  const statusTone = (s) => {
    if (s === 'Delivered') return 'green';
    if (s === 'Out for Delivery') return 'blue';
    if (s === 'Accepted') return 'teal';
    return 'orange';
  };

  return (
    <div className="fnp">
      {/* Top Navbar — matches Admin/Components/Navbar.jsx */}
      <header className="fnp__nav">
        <div className="fnp__nav-l">
          <img src="shots/fnp-logo.svg" alt="FNP" className="fnp__logo" />
          <div className="fnp__portals" role="tablist" aria-label="Switch OMS portal">
            {PORTALS.map((p) => (
              <button
                type="button"
                key={p}
                className={portal === p ? 'on' : ''}
                onClick={() => { setPortal(p); notify(`Switched to ${p} Dashboard`); }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="fnp__nav-r">
          <div className="fnp__user">
            <strong>{portal} User</strong>
            <span>ops_{portal.toLowerCase().split(' ')[0]}@fnp.qa</span>
          </div>
          <span className="fnp__logout" title="Logged in (Demo)">⏻</span>
        </div>
      </header>

      <div className="fnp__shell">
        {/* Left Accordion Sidebar — matches Admin/Components/Accordincatlog.jsx */}
        <aside className="fnp__side">
          <button type="button" className={page === 'home' ? 'on' : ''} onClick={() => setPage('home')}>
            <span>⌂</span> Home
          </button>

          <button type="button" className={ordersOpen ? 'is-head' : ''} onClick={() => setOrdersOpen((v) => !v)}>
            <span>🛒</span> Orders <i>{ordersOpen ? '▾' : '▸'}</i>
          </button>
          {ordersOpen && (
            <div className="fnp__sub">
              <button type="button" className={page === 'orders' ? 'on' : ''} onClick={() => setPage('orders')}>All Orders</button>
              <button type="button" className={page === 'suborders' ? 'on' : ''} onClick={() => setPage('suborders')}>All SubOrders</button>
            </div>
          )}

          <button type="button" className={page === 'products' ? 'on' : ''} onClick={() => setPage('products')}>
            <span>🏷</span> Products
          </button>

          <button type="button" onClick={() => setAdminOpen((v) => !v)}>
            <span>👥</span> Administration <i>{adminOpen ? '▾' : '▸'}</i>
          </button>
          {adminOpen && (
            <div className="fnp__sub">
              <button type="button" className={page === 'roles' ? 'on' : ''} onClick={() => setPage('roles')}>Roles & Users</button>
            </div>
          )}

          <button type="button" className={page === 'vendors' ? 'on' : ''} onClick={() => setPage('vendors')}>
            <span>🏪</span> Vendors
          </button>
          <button type="button" className={page === 'shipping' ? 'on' : ''} onClick={() => setPage('shipping')}>
            <span>🚚</span> Shipping Methods
          </button>
          <button type="button" className={page === 'blocker' ? 'on' : ''} onClick={() => setPage('blocker')}>
            <span>⛔</span> Date Time Blocker
          </button>
        </aside>

        {/* Main Workspace */}
        <main className="fnp__main">
          {toast && <div className="fnp__toast">{toast}</div>}

          {page === 'home' && (
            <div className="fnp__section">
              <h3 className="fnp__h3">{portal} Dashboard · Qatar & Saudi Arabia</h3>
              <div className="fnp__kpis">
                <div><small>Total Orders</small><b>{portalOrders.length}</b></div>
                <div><small>Out for Delivery</small><b>{portalOrders.filter((o) => o.status === 'Out for Delivery').length}</b></div>
                <div><small>Delivered Today</small><b>{portalOrders.filter((o) => o.status === 'Delivered').length}</b></div>
                <div><small>Blocked Slots</small><b>{blockers.filter((b) => b.status).length}</b></div>
              </div>
              <div className="fnp__card fnp__pad">
                <p>Use the left sidebar to test <b>All Orders</b>, <b>All SubOrders</b> (with vendor reassignment, status updates, CSV upload/export & Print Challan), <b>Vendors</b>, and <b>Date Time Blocker</b>.</p>
              </div>
            </div>
          )}

          {(page === 'orders' || page === 'suborders') && (
            <div className="fnp__section">
              <div className="fnp__bar">
                <h3 className="fnp__h3">{page === 'orders' ? 'All Orders' : 'All SubOrders'} ({filtered.length})</h3>
                <div className="fnp__bar-actions">
                  <button type="button" className="fnp__btn fnp__btn--olive" onClick={addBulkCsv}>+ Bulk CSV Upload</button>
                  <button type="button" className="fnp__btn fnp__btn--teal" onClick={exportCsv}>
                    Download CSV {selectedIds.length ? `(${selectedIds.length})` : ''}
                  </button>
                  <button
                    type="button"
                    className="fnp__btn fnp__btn--blue"
                    onClick={() => setChallanOrder(filtered.find((o) => selectedIds.includes(o.id)) || filtered[0] || null)}
                  >
                    Print Challan
                  </button>
                </div>
              </div>

              <div className="fnp__card">
                <div className="fnp__toolbar">
                  <div className="fnp__cities">
                    {['All', 'Doha', 'Riyadh', 'Lusail', 'Jeddah'].map((c) => (
                      <button type="button" key={c} className={cityFilter === c ? 'on' : ''} onClick={() => setCityFilter(c)}>{c}</button>
                    ))}
                  </div>
                  <input
                    className="fnp__search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search Order No, Name, Phone, City…"
                  />
                </div>

                <div className="fnp__table-wrap">
                  <table className="fnp__table">
                    <thead>
                      {page === 'orders' ? (
                        <tr>
                          <th>ORDER NO</th>
                          <th>ORDER ID</th>
                          <th>DELIVERY DATE</th>
                          <th>TIME SLOT</th>
                          <th>NAME</th>
                          <th>PHONE NO.</th>
                          <th>CITY</th>
                          <th>ITEMS</th>
                          <th>AMOUNT</th>
                          <th>PAYMENT</th>
                        </tr>
                      ) : (
                        <tr>
                          <th>
                            <input
                              type="checkbox"
                              checked={filtered.length > 0 && selectedIds.length === filtered.length}
                              onChange={() => setSelectedIds(selectedIds.length === filtered.length ? [] : filtered.map((o) => o.id))}
                            />
                          </th>
                          <th>SUBORDER NO</th>
                          <th>DELIVERY DATE</th>
                          <th>TIME SLOT</th>
                          <th>CITY</th>
                          <th>PRODUCT</th>
                          <th>PAYMENT</th>
                          <th>ALLOCATED VENDOR</th>
                          <th>DRIVER</th>
                          <th>STATUS</th>
                        </tr>
                      )}
                    </thead>
                    <tbody>
                      {filtered.map((o) =>
                        page === 'orders' ? (
                          <tr key={o.id} onClick={() => setDetailOrder(o)} className="is-click">
                            <td><b>{o.orderNo}</b></td>
                            <td>{o.id}</td>
                            <td>{o.date}</td>
                            <td>{o.slot}</td>
                            <td>{o.name}</td>
                            <td>{o.phone}</td>
                            <td>{o.city}</td>
                            <td>{o.items}</td>
                            <td><b>{o.amount}</b></td>
                            <td><span className={`fnp__badge fnp__badge--${o.payment === 'Paid' ? 'green' : 'orange'}`}>{o.payment}</span></td>
                          </tr>
                        ) : (
                          <tr key={o.id}>
                            <td><input type="checkbox" checked={selectedIds.includes(o.id)} onChange={() => toggleSelect(o.id)} /></td>
                            <td><b>{o.subNo}</b><small>{o.orderNo}</small></td>
                            <td>{o.date}</td>
                            <td>{o.slot}</td>
                            <td>{o.city}</td>
                            <td className="fnp__prod">{o.product}</td>
                            <td><span className={`fnp__badge fnp__badge--${o.payment === 'Paid' ? 'green' : 'orange'}`}>{o.payment}</span></td>
                            <td>
                              <select className="fnp__select" value={o.vendor} onChange={(e) => assignVendor(o.id, e.target.value)}>
                                {vendors.map((v) => <option key={v.name} value={v.name}>{v.name}</option>)}
                              </select>
                            </td>
                            <td>{o.driver}</td>
                            <td>
                              <button
                                type="button"
                                className={`fnp__badge fnp__badge--${statusTone(o.status)}`}
                                onClick={() => cycleStatus(o.id)}
                                title="Click to advance fulfillment status"
                              >
                                {o.status}
                              </button>
                            </td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {page === 'vendors' && (
            <div className="fnp__section">
              <h3 className="fnp__h3">Vendors ({vendors.length})</h3>
              <div className="fnp__card">
                <div className="fnp__table-wrap">
                  <table className="fnp__table">
                    <thead><tr><th>VENDOR NAME</th><th>CITY</th><th>CATEGORY</th><th>STATUS</th></tr></thead>
                    <tbody>
                      {vendors.map((v, idx) => (
                        <tr key={v.name}>
                          <td><b>{v.name}</b></td>
                          <td>{v.city}</td>
                          <td>{v.type}</td>
                          <td>
                            <button
                              type="button"
                              className={`fnp__badge fnp__badge--${v.active ? 'green' : 'red'}`}
                              onClick={() => setVendors((prev) => prev.map((x, i) => (i === idx ? { ...x, active: !x.active } : x)))}
                            >
                              {v.active ? 'Active' : 'Paused'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {page === 'blocker' && (
            <div className="fnp__section">
              <h3 className="fnp__h3">Date Time Blocker</h3>
              <form
                className="fnp__card fnp__pad fnp__block-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setBlockers((prev) => [{ id: Date.now(), ...newBlock, status: true }, ...prev]);
                  notify(`Blocked ${newBlock.city} · ${newBlock.date} (${newBlock.slot})`);
                }}
              >
                <select value={newBlock.city} onChange={(e) => setNewBlock({ ...newBlock, city: e.target.value })}>
                  {['Doha', 'Riyadh', 'Lusail', 'Jeddah'].map((c) => <option key={c}>{c}</option>)}
                </select>
                <select value={newBlock.method} onChange={(e) => setNewBlock({ ...newBlock, method: e.target.value })}>
                  {['Standard', 'Fixed Time', 'Midnight'].map((m) => <option key={m}>{m}</option>)}
                </select>
                <input type="date" value={newBlock.date} onChange={(e) => setNewBlock({ ...newBlock, date: e.target.value })} />
                <select value={newBlock.slot} onChange={(e) => setNewBlock({ ...newBlock, slot: e.target.value })}>
                  {['10:00 AM – 1:00 PM', '1:00 PM – 4:00 PM', '4:00 PM – 6:00 PM', '6:00 PM – 9:00 PM', '11:00 PM – 12:00 AM'].map((s) => <option key={s}>{s}</option>)}
                </select>
                <button type="submit" className="fnp__btn fnp__btn--olive">+ Block Slot</button>
              </form>

              <div className="fnp__card">
                <div className="fnp__table-wrap">
                  <table className="fnp__table">
                    <thead><tr><th>CITY</th><th>SHIPPING METHOD</th><th>DATE</th><th>TIME SLOT</th><th>STATE</th></tr></thead>
                    <tbody>
                      {blockers.map((b) => (
                        <tr key={b.id}>
                          <td><b>{b.city}</b></td>
                          <td>{b.method}</td>
                          <td>{b.date}</td>
                          <td>{b.slot}</td>
                          <td>
                            <button
                              type="button"
                              className={`fnp__badge fnp__badge--${b.status ? 'red' : 'green'}`}
                              onClick={() => setBlockers((prev) => prev.map((x) => (x.id === b.id ? { ...x, status: !x.status } : x)))}
                            >
                              {b.status ? 'Blocked' : 'Open'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {(page === 'products' || page === 'shipping' || page === 'roles') && (
            <div className="fnp__section">
              <h3 className="fnp__h3">
                {page === 'products' ? 'Shopify Synced Products' : page === 'shipping' ? 'Shipping Methods (QA & KSA)' : 'RBAC Roles & Users'}
              </h3>
              <div className="fnp__card">
                <div className="fnp__table-wrap">
                  <table className="fnp__table">
                    <thead>
                      <tr>
                        <th>{page === 'products' ? 'SKU / PRODUCT' : page === 'shipping' ? 'METHOD' : 'ROLE'}</th>
                        <th>{page === 'products' ? 'CATEGORY' : page === 'shipping' ? 'SLOTS' : 'PORTAL ACCESS'}</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(page === 'products'
                        ? [
                            ['24 Red Roses Bouquet + Truffle Cake', 'Flowers + Bakery', 'Synced'],
                            ['Luxury Oud & Ferrero Hamper', 'Gifting', 'Synced'],
                            ['Orchid Glass Vase + Macaron Box', 'Premium Flowers', 'Synced'],
                          ]
                        : page === 'shipping'
                          ? [
                              ['Standard Delivery', '10 AM – 9 PM (3-hr slots)', 'Active'],
                              ['Fixed Time Delivery', 'Exact 2-hr window', 'Active'],
                              ['Midnight Delivery', '11:00 PM – 12:00 AM', 'Active'],
                            ]
                          : [
                              ['Super Admin', 'All Orders, SubOrders, Vendors, Slot Blocker, Settings', 'Active'],
                              ['Vendor Partner', 'Assigned SubOrders, Acceptance, Challan Print', 'Active'],
                              ['Delivery Partner', 'Assigned Runs, Live Status & COD Collection', 'Active'],
                              ['Shop / Baker', 'Bakery Queue & Dispatch Handoff', 'Active'],
                            ]
                      ).map(([a, b, c]) => (
                        <tr key={a}>
                          <td><b>{a}</b></td>
                          <td>{b}</td>
                          <td><span className="fnp__badge fnp__badge--green">{c}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Order Detail Modal */}
      {detailOrder && (
        <div className="fnp__modal" onClick={() => setDetailOrder(null)}>
          <div className="fnp__modal-box" onClick={(e) => e.stopPropagation()}>
            <header>
              <h4>Order {detailOrder.orderNo}</h4>
              <button type="button" onClick={() => setDetailOrder(null)}>✕</button>
            </header>
            <div className="fnp__modal-body">
              <p><b>Customer:</b> {detailOrder.name} ({detailOrder.phone})</p>
              <p><b>City:</b> {detailOrder.city}, {detailOrder.country}</p>
              <p><b>Delivery:</b> {detailOrder.date} · {detailOrder.slot}</p>
              <p><b>Items:</b> {detailOrder.product}</p>
              <p><b>Allocated Vendor:</b> {detailOrder.vendor} · <b>Driver:</b> {detailOrder.driver}</p>
              <p><b>Amount:</b> {detailOrder.amount} ({detailOrder.payment})</p>
            </div>
          </div>
        </div>
      )}

      {/* SubOrder Challan Print Modal — matches SuborderChallan/SubOrderChallan.jsx */}
      {challanOrder && (
        <div className="fnp__modal" onClick={() => setChallanOrder(null)}>
          <div className="fnp__modal-box" onClick={(e) => e.stopPropagation()}>
            <header>
              <h4>Delivery Challan · {challanOrder.subNo}</h4>
              <button type="button" onClick={() => setChallanOrder(null)}>✕</button>
            </header>
            <div className="fnp__modal-body fnp__challan">
              <div className="fnp__challan-top">
                <img src="shots/fnp-logo.svg" alt="FNP" />
                <span className={`fnp__badge fnp__badge--${challanOrder.payment === 'Paid' ? 'green' : 'orange'}`}>
                  {challanOrder.payment === 'COD' ? `COD · ${challanOrder.amount}` : 'PREPAID'}
                </span>
              </div>
              <p><b>Order No:</b> {challanOrder.orderNo} · <b>SubOrder:</b> {challanOrder.subNo}</p>
              <p><b>Recipient:</b> {challanOrder.name} · {challanOrder.phone}</p>
              <p><b>City & Slot:</b> {challanOrder.city} ({challanOrder.date} · {challanOrder.slot})</p>
              <p><b>Product:</b> {challanOrder.product}</p>
              <p><b>Vendor:</b> {challanOrder.vendor} · <b>Driver:</b> {challanOrder.driver}</p>
              <button type="button" className="fnp__btn fnp__btn--olive" onClick={() => { notify(`Challan PDF generated for ${challanOrder.subNo}`); setChallanOrder(null); }}>
                Download / Print PDF Challan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
