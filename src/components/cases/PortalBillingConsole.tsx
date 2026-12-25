import React, { useMemo, useState } from 'react';

type BillingScope = 'tenant' | 'project';
type BillingTab = 'overview' | 'payment' | 'orders' | 'invoices' | 'services';
type OverviewDimension = 'projects' | 'services';
type TimeframeKey = 'last-year' | 'last-6m' | 'qtd';
type DrawerType = 'add-po' | 'add-card' | 'sub-details' | 'trial-ext' | null;

interface PurchaseOrder {
  id: string;
  poNumber: string;
  value: number;
  remaining: number;
  startDate: string;
  endDate: string;
  blanket: 'Yes' | 'No';
  status: 'Active' | 'Pending';
}

interface CreditCardRow {
  id: string;
  masked: string;
  holder: string;
  exp: string;
  createdOn: string;
  updatedOn: string;
}

interface ServiceSubscription {
  id: string;
  brand: 'edge-metal' | 'millenniumdb' | 'smartview';
  name: string;
  subNumber: string;
  project: string;
  status: 'Pending' | 'Trial Ending' | 'Active' | 'Extended';
  subType: string;
  trialNote?: string;
  connectionName: string;
  uniqueId: string;
  vlanId: string;
  poNumber: string;
  speed: string;
  tier: string;
  mrc: string;
  ownerEmail: string;
}

const INITIAL_POS: PurchaseOrder[] = [
  {
    id: 'po-1',
    poNumber: 'PO-2024-0891',
    value: 50000,
    remaining: 32450,
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    blanket: 'Yes',
    status: 'Active',
  },
  {
    id: 'po-2',
    poNumber: 'PO-2024-0742',
    value: 18500,
    remaining: 11200,
    startDate: '2024-04-01',
    endDate: '2025-03-31',
    blanket: 'No',
    status: 'Active',
  },
  {
    id: 'po-3',
    poNumber: 'PO-2024-0519',
    value: 12000,
    remaining: 4800,
    startDate: '2024-06-01',
    endDate: '2024-11-30',
    blanket: 'No',
    status: 'Active',
  },
];

const INITIAL_CARDS: CreditCardRow[] = [
  {
    id: 'cc-1',
    masked: '•••• 4242',
    holder: 'Alex Morgan',
    exp: '08/27',
    createdOn: '2024-02-14 09:30',
    updatedOn: '2024-09-02 14:18',
  },
  {
    id: 'cc-2',
    masked: '•••• 8819',
    holder: 'Jordan Lee',
    exp: '11/26',
    createdOn: '2024-05-22 11:05',
    updatedOn: '2024-05-22 11:05',
  },
];

const SUBMITTED_ORDERS = [
  {
    orderNumber: 'ORD-994082',
    product: 'Edge Metal',
    project: 'Project One',
    created: '2024-10-18 14:22',
    updated: '2024-10-18 14:40',
    status: 'Completed',
    ref: '1-88670512845',
    account: '334591',
  },
  {
    orderNumber: 'ORD-993910',
    product: 'MillenniumDB',
    project: 'Project One',
    created: '2024-10-12 09:15',
    updated: '2024-10-12 10:04',
    status: 'Provisioning',
    ref: '1-88670491022',
    account: '334591',
  },
  {
    orderNumber: 'ORD-993744',
    product: 'Network Edge',
    project: 'Project Two',
    created: '2024-09-29 16:48',
    updated: '2024-09-30 08:12',
    status: 'Completed',
    ref: '1-88670410398',
    account: '334591',
  },
];

const DRAFT_ORDERS = [
  {
    ref: '1-88670549112',
    product: 'MillenniumDB',
    project: 'Project One',
    created: '2024-10-21 11:08',
    updated: '2024-10-21 11:19',
    account: '334591',
  },
  {
    ref: '1-88670520471',
    product: 'IBX SmartView',
    project: 'Project Two',
    created: '2024-10-15 15:30',
    updated: '2024-10-16 09:05',
    account: '334591',
  },
];

const INVOICES = [
  {
    number: 'INV-2024-1108',
    project: 'Project One',
    amount: '$4,120.00',
    status: 'In Progress',
    date: '2024-11-01',
    month: '11',
    year: '2024',
  },
  {
    number: 'INV-2024-1004',
    project: 'Project One',
    amount: '$3,890.00',
    status: 'Completed',
    date: '2024-10-01',
    month: '10',
    year: '2024',
  },
  {
    number: 'INV-2024-0901',
    project: 'Project Two',
    amount: '$2,640.00',
    status: 'Completed',
    date: '2024-09-01',
    month: '09',
    year: '2024',
  },
  {
    number: 'INV-2024-0802',
    project: 'Project One',
    amount: '$2,180.00',
    status: 'Completed',
    date: '2024-08-01',
    month: '08',
    year: '2024',
  },
  {
    number: 'INV-2023-1209',
    project: 'Project Two',
    amount: '$1,950.00',
    status: 'Completed',
    date: '2023-12-01',
    month: '12',
    year: '2023',
  },
];

const INITIAL_SERVICES: ServiceSubscription[] = [
  {
    id: 'svc-em',
    brand: 'edge-metal',
    name: 'EDGE METAL',
    subNumber: 'S-1004821',
    project: 'Project One',
    status: 'Pending',
    subType: 'Production',
    connectionName: 'SV5-Metal-Core-01',
    uniqueId: '4e91bc2a-8f12-4c90-b41e-7730c18e2a91',
    vlanId: '104.22',
    poNumber: 'PO-2024-0891',
    speed: '10 Gbps',
    tier: 'Up to 10G',
    mrc: '$1,640 / mo',
    ownerEmail: 'alex.morgan@northstar.io',
  },
  {
    id: 'svc-mdb',
    brand: 'millenniumdb',
    name: 'PROJECT MILLENNIUMDB',
    subNumber: 'S-1004790',
    project: 'Project One',
    status: 'Trial Ending',
    subType: 'Free Trial',
    trialNote: 'Your trial ends today',
    connectionName: 'DC2-MDB-Primary-01',
    uniqueId: '7a44da8a-3a23-4cf5-aae1-44866b9f3b8e',
    vlanId: '34.42',
    poNumber: 'PO-2024-0891',
    speed: '1000 Mbps',
    tier: 'Up to 1G',
    mrc: '$1,480 / mo (post-trial)',
    ownerEmail: 'alex.morgan@northstar.io',
  },
  {
    id: 'svc-sv',
    brand: 'smartview',
    name: 'IBX SMARTVIEW',
    subNumber: 'S-1004612',
    project: 'Project Two',
    status: 'Active',
    subType: 'Converted',
    connectionName: 'NY5-SmartView-Feed',
    uniqueId: '9c18fe71-2b44-4d01-81a9-1204f9a3e012',
    vlanId: '88.10',
    poNumber: 'PO-2024-0742',
    speed: '500 Mbps',
    tier: 'Up to 1G',
    mrc: '$1,000 / mo',
    ownerEmail: 'jordan.lee@northstar.io',
  },
];

const MONTHS_FULL = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const SERIES_DATA: Record<
  'tenant-projects' | 'tenant-services' | 'project-services',
  {
    primary: { key: string; label: string; color: string; values: number[] };
    secondary: { key: string; label: string; color: string; values: number[] };
    rows: { col1: string; col2: string; qty?: string; cost: string }[];
  }
> = {
  'tenant-projects': {
    primary: {
      key: 'p1',
      label: 'Project One',
      color: '#E91C24',
      values: [420, 680, 1150, 1980, 1720, 1890, 2150, 2340, 2980, 3920, 4120, 3680],
    },
    secondary: {
      key: 'p2',
      label: 'Project Two',
      color: '#0095FF',
      values: [310, 520, 890, 1640, 940, 880, 1120, 1210, 1590, 2140, 1860, 1790],
    },
    rows: [
      { col1: 'Project One', col2: 'MillenniumDB + Edge Metal Subscriptions', cost: '$2,480.00' },
      { col1: 'Project Two', col2: 'IBX SmartView + Network Edge Instances', cost: '$1,640.00' },
    ],
  },
  'tenant-services': {
    primary: {
      key: 'em',
      label: 'Edge Metal',
      color: '#E91C24',
      values: [500, 740, 1020, 1850, 1600, 1750, 2040, 2260, 2790, 3650, 3810, 3490],
    },
    secondary: {
      key: 'mdb',
      label: 'MillenniumDB',
      color: '#0095FF',
      values: [230, 460, 1020, 1770, 1060, 1020, 1230, 1290, 1780, 2410, 2170, 1980],
    },
    rows: [
      { col1: 'Edge Metal', col2: 'Bare Metal Server Fleet (SV5, DC2)', qty: '4', cost: '$2,160.00' },
      { col1: 'MillenniumDB', col2: 'Multi-AZ Managed Cluster', qty: '1', cost: '$1,480.00' },
      { col1: 'IBX SmartView', col2: 'Facility Telemetry Feed', qty: '1', cost: '$480.00' },
    ],
  },
  'project-services': {
    primary: {
      key: 'em',
      label: 'Edge Metal',
      color: '#E91C24',
      values: [280, 420, 610, 1120, 980, 1040, 1210, 1340, 1620, 2180, 2240, 2060],
    },
    secondary: {
      key: 'mdb',
      label: 'MillenniumDB',
      color: '#0095FF',
      values: [140, 260, 540, 860, 740, 850, 940, 1000, 1360, 1740, 1880, 1620],
    },
    rows: [
      { col1: 'Edge Metal', col2: 'Service Subscription', qty: '1', cost: '$1,120.00' },
      { col1: 'Edge Metal', col2: 'Dedicated Server Instances', qty: '2', cost: '$520.00' },
      { col1: 'MillenniumDB', col2: 'Service Subscription', qty: '1', cost: '$840.00' },
    ],
  },
};

const formatUSD = (val: number) =>
  `$${val.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

export const PortalBillingConsole: React.FC = () => {
  const [scope, setScope] = useState<BillingScope>('tenant');
  const [tab, setTab] = useState<BillingTab>('overview');
  const [dimension, setDimension] = useState<OverviewDimension>('projects');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('last-year');
  const [showPrimary, setShowPrimary] = useState(true);
  const [showSecondary, setShowSecondary] = useState(true);

  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(INITIAL_POS);
  const [cards, setCards] = useState<CreditCardRow[]>(INITIAL_CARDS);
  const [services, setServices] = useState<ServiceSubscription[]>(INITIAL_SERVICES);

  const [invoiceMonth, setInvoiceMonth] = useState<string>('all');
  const [invoiceYear, setInvoiceYear] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<'All' | 'Active' | 'Trial Ending' | 'Pending'>('All');

  const [drawer, setDrawer] = useState<DrawerType>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('svc-mdb');
  const [toast, setToast] = useState<string | null>(null);

  // Add PO form state
  const [poNumber, setPoNumber] = useState('PO-2025-0104');
  const [poValue, setPoValue] = useState('25000');
  const [poStart, setPoStart] = useState('2025-01-01');
  const [poEnd, setPoEnd] = useState('2025-12-31');
  const [poBlanket, setPoBlanket] = useState<'Yes' | 'No'>('No');

  // Add Card form state
  const [cardNumber, setCardNumber] = useState('4532 8810 4421 9012');
  const [cardHolder, setCardHolder] = useState('Alex Morgan');
  const [cardMonth, setCardMonth] = useState('09');
  const [cardYear, setCardYear] = useState('28');
  const [cardCvc, setCardCvc] = useState('418');
  const [cardAddress, setCardAddress] = useState('1200 Market St, Suite 400');
  const [cardCity, setCardCity] = useState('San Francisco');
  const [cardState, setCardState] = useState('CA');
  const [cardZip, setCardZip] = useState('94102');

  const handleScopeChange = (next: BillingScope) => {
    setScope(next);
    setDrawer(null);
    if (next === 'project' && tab === 'payment') {
      setTab('overview');
    }
    setToast(
      next === 'tenant'
        ? 'Switched to Tenant View — company-wide billing, Purchase Orders, and Credit Cards unlocked.'
        : 'Switched to Project One — billing scoped to project services; tenant payment instruments hidden.'
    );
  };

  const tabs: { id: BillingTab; label: string }[] = useMemo(() => {
    const base: { id: BillingTab; label: string }[] = [
      { id: 'overview', label: 'Billing Overview' },
      ...(scope === 'tenant' ? [{ id: 'payment' as BillingTab, label: 'Payment Information' }] : []),
      { id: 'orders', label: 'Order History' },
      { id: 'invoices', label: 'Invoice History' },
      { id: 'services', label: 'Services' },
    ];
    return base;
  }, [scope]);

  const seriesKey =
    scope === 'project'
      ? 'project-services'
      : dimension === 'projects'
        ? 'tenant-projects'
        : 'tenant-services';
  const activeSeries = SERIES_DATA[seriesKey];

  const sliceStart = timeframe === 'last-year' ? 0 : timeframe === 'last-6m' ? 6 : 9;
  const chartMonths = MONTHS_FULL.slice(sliceStart);
  const primaryVals = activeSeries.primary.values.slice(sliceStart);
  const secondaryVals = activeSeries.secondary.values.slice(sliceStart);

  const filteredInvoices = INVOICES.filter((inv) => {
    if (scope === 'project' && inv.project !== 'Project One') return false;
    if (invoiceMonth !== 'all' && inv.month !== invoiceMonth) return false;
    if (invoiceYear !== 'all' && inv.year !== invoiceYear) return false;
    return true;
  });

  const visibleOrders = SUBMITTED_ORDERS.filter((o) =>
    scope === 'project' ? o.project === 'Project One' : true
  );
  const visibleDrafts = DRAFT_ORDERS.filter((o) =>
    scope === 'project' ? o.project === 'Project One' : true
  );

  const visibleServices = services.filter((s) => {
    if (scope === 'project' && s.project !== 'Project One') return false;
    if (serviceFilter === 'All') return true;
    if (serviceFilter === 'Active') return s.status === 'Active' || s.status === 'Extended';
    return s.status === serviceFilter;
  });

  const selectedService = services.find((s) => s.id === selectedServiceId) ?? services[1];

  const handleAddPo = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Math.max(1000, Number(poValue.replace(/[^0-9]/g, '')) || 25000);
    const created: PurchaseOrder = {
      id: `po-${Date.now()}`,
      poNumber: poNumber.trim() || 'PO-2025-0104',
      value: numeric,
      remaining: numeric,
      startDate: poStart,
      endDate: poEnd,
      blanket: poBlanket,
      status: 'Active',
    };
    setPurchaseOrders((prev) => [created, ...prev]);
    setDrawer(null);
    setToast(`Purchase Order ${created.poNumber} (${formatUSD(created.value)}) added to Tenant Billing.`);
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cardNumber.replace(/\D/g, '');
    const last4 = digits.slice(-4) || '9012';
    const created: CreditCardRow = {
      id: `cc-${Date.now()}`,
      masked: `•••• ${last4}`,
      holder: cardHolder.trim() || 'Alex Morgan',
      exp: `${cardMonth}/${cardYear}`,
      createdOn: 'Just now',
      updatedOn: 'Just now',
    };
    setCards((prev) => [created, ...prev]);
    setDrawer(null);
    setToast(`Card ending in ${last4} saved to Tenant Payment Information.`);
  };

  const handleConfirmExtension = () => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === selectedService.id
          ? { ...s, status: 'Extended', subType: 'Extended Trial (+21d)', trialNote: 'Extended for 21 days' }
          : s
      )
    );
    setDrawer(null);
    setToast(`${selectedService.name} trial extended by 21 days for ${selectedService.project}.`);
  };

  // SVG Chart geometry
  const W = 640;
  const H = 200;
  const PAD_L = 46;
  const PAD_R = 16;
  const PAD_T = 16;
  const PAD_B = 28;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;
  const maxY = 5000;
  const yTicks = [0, 1000, 2000, 3000, 4000, 5000];

  const toX = (idx: number, count: number) =>
    count <= 1 ? PAD_L + plotW / 2 : PAD_L + (idx / (count - 1)) * plotW;
  const toY = (val: number) => PAD_T + plotH - (Math.min(val, maxY) / maxY) * plotH;

  const buildPolyline = (vals: number[]) =>
    vals.map((v, i) => `${toX(i, vals.length).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');

  return (
    <figure className="pt-media-card">
      <div className="em-console-frame">
        {/* Browser Chrome */}
        <div className="em-chrome">
          <div className="em-chrome__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="em-chrome__url">
            <span>
              edge.equinix.com/console/{scope === 'tenant' ? 'tenant-billing' : 'projects/project-one/billing'}
            </span>
          </div>
          <span className="em-chrome__hint">Interactive · Tenant vs. Project Billing</span>
        </div>

        {/* Console App Shell */}
        <div className="epb-app">
          {/* Top White Equinix Header */}
          <div className="epb-topbar">
            <div className="epb-topbar__left">
              <div className="epb-brand">
                <svg width="26" height="15" viewBox="0 0 28 16" fill="none" aria-hidden="true">
                  <path
                    d="M2 14V3.5L6 1.5V14M10 14V1.5L14 3.5V14M18 14V3.5L22 1.5V14M26 14V4"
                    stroke="#E91C24"
                    strokeWidth="2.1"
                    strokeLinecap="square"
                  />
                </svg>
                <span className="epb-brand__text">
                  <strong>EQUINIX</strong> EDGE SERVICES
                </span>
              </div>

              {/* Tenant View / Project One Scope Switcher */}
              <div className="epb-scope-switch" role="group" aria-label="Billing context scope">
                <button
                  type="button"
                  className={`epb-scope-btn ${scope === 'tenant' ? 'is-active' : ''}`}
                  onClick={() => handleScopeChange('tenant')}
                >
                  Tenant View
                </button>
                <button
                  type="button"
                  className={`epb-scope-btn ${scope === 'project' ? 'is-active' : ''}`}
                  onClick={() => handleScopeChange('project')}
                >
                  Project One
                </button>
              </div>
            </div>

            <div className="epb-topbar__right">
              <span className="epb-scope-pill">
                {scope === 'tenant' ? '5 Tenant Tabs' : '4 Scoped Tabs'}
              </span>
              <span className="epb-avatar" aria-hidden="true">AM</span>
            </div>
          </div>

          {/* Body: Dark Left Rail + Main Workspace */}
          <div className="epb-shell">
            <aside className="epb-rail" aria-label="Console navigation">
              {scope === 'tenant' ? (
                <div className="epb-rail__group">
                  <span className="epb-rail__item">Tenant IAM</span>
                  <span className="epb-rail__item is-active">Tenant Billing</span>
                  <span className="epb-rail__item">Tenant Properties</span>
                  <span className="epb-rail__item">Manage Projects</span>
                  <span className="epb-rail__item">Global Settings</span>
                </div>
              ) : (
                <>
                  <div className="epb-rail__group">
                    <span className="epb-rail__item">IAM</span>
                    <span className="epb-rail__item is-active">Billing</span>
                    <span className="epb-rail__item">Project Settings</span>
                    <span className="epb-rail__item">Global Settings</span>
                  </div>
                  <div className="epb-rail__divider" />
                  <div className="epb-rail__group">
                    <span className="epb-rail__heading">Compute</span>
                    <span className="epb-rail__item epb-rail__item--sub">Edge Metal</span>
                    <span className="epb-rail__heading">Data</span>
                    <span className="epb-rail__item epb-rail__item--sub">MillenniumDB</span>
                    <span className="epb-rail__heading">Security</span>
                    <span className="epb-rail__item epb-rail__item--sub">Smart Key</span>
                  </div>
                </>
              )}
            </aside>

            <div className="epb-main">
              {/* Sub-header breadcrumb */}
              <div className="epb-crumb">
                <span>Console Home</span>
                <span aria-hidden="true">/</span>
                <strong>{scope === 'tenant' ? 'Tenant Billing' : 'Project One · Billing'}</strong>
              </div>

              <div className="epb-content">
                {/* 5-Tab / 4-Tab Bar */}
                <div className="epb-tabs" role="tablist" aria-label="Billing sections">
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={tab === t.id}
                      className={`epb-tab ${tab === t.id ? 'is-active' : ''}`}
                      onClick={() => setTab(t.id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {toast && (
                  <div className="epb-toast" role="status">
                    <span>{toast}</span>
                    <button type="button" onClick={() => setToast(null)} aria-label="Dismiss message">
                      ✕
                    </button>
                  </div>
                )}

                {/* TAB 1: BILLING OVERVIEW */}
                {tab === 'overview' && (
                  <div className="epb-section">
                    <div className="epb-controls-row">
                      {scope === 'tenant' ? (
                        <div className="epb-subtabs" role="tablist" aria-label="Spend grouping">
                          <button
                            type="button"
                            className={`epb-subtab ${dimension === 'projects' ? 'is-active' : ''}`}
                            onClick={() => setDimension('projects')}
                          >
                            Projects
                          </button>
                          <button
                            type="button"
                            className={`epb-subtab ${dimension === 'services' ? 'is-active' : ''}`}
                            onClick={() => setDimension('services')}
                          >
                            Services
                          </button>
                        </div>
                      ) : (
                        <span className="epb-scoped-note">
                          Showing services billed to <strong>Project One</strong>
                        </span>
                      )}

                      <select
                        className="epb-select"
                        aria-label="Billing timeframe"
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value as TimeframeKey)}
                      >
                        <option value="last-year">Last Year</option>
                        <option value="last-6m">Last 6 Months</option>
                        <option value="qtd">Quarter to Date</option>
                      </select>
                    </div>

                    {/* Spend Line Chart */}
                    <div className="epb-chart-card">
                      <svg
                        viewBox={`0 0 ${W} ${H}`}
                        className="epb-chart-svg"
                        role="img"
                        aria-label="Monthly billing spend comparison chart"
                      >
                        {yTicks.map((tick) => {
                          const y = toY(tick);
                          return (
                            <g key={tick}>
                              <line x1={PAD_L} x2={W - PAD_R} y1={y} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                              <text x={PAD_L - 8} y={y + 3.5} textAnchor="end" fontSize="9.5" fill="#94A3B8">
                                {tick === 0 ? '$0' : `$${(tick / 1000).toFixed(0)}k`}
                              </text>
                            </g>
                          );
                        })}

                        {chartMonths.map((m, i) => {
                          const x = toX(i, chartMonths.length);
                          return (
                            <g key={m}>
                              <line x1={x} x2={x} y1={PAD_T} y2={H - PAD_B} stroke="#F1F5F9" strokeWidth="1" />
                              <text x={x} y={H - 8} textAnchor="middle" fontSize="9.5" fill="#94A3B8">
                                {m}
                              </text>
                            </g>
                          );
                        })}

                        {showSecondary && (
                          <g>
                            <polyline
                              fill="none"
                              stroke={activeSeries.secondary.color}
                              strokeWidth="2"
                              points={buildPolyline(secondaryVals)}
                            />
                            {secondaryVals.map((v, i) => (
                              <circle
                                key={`s-${i}`}
                                cx={toX(i, secondaryVals.length)}
                                cy={toY(v)}
                                r="3.2"
                                fill="#FFFFFF"
                                stroke={activeSeries.secondary.color}
                                strokeWidth="1.8"
                              />
                            ))}
                          </g>
                        )}

                        {showPrimary && (
                          <g>
                            <polyline
                              fill="none"
                              stroke={activeSeries.primary.color}
                              strokeWidth="2"
                              points={buildPolyline(primaryVals)}
                            />
                            {primaryVals.map((v, i) => (
                              <circle
                                key={`p-${i}`}
                                cx={toX(i, primaryVals.length)}
                                cy={toY(v)}
                                r="3.2"
                                fill="#FFFFFF"
                                stroke={activeSeries.primary.color}
                                strokeWidth="1.8"
                              />
                            ))}
                          </g>
                        )}
                      </svg>

                      <div className="epb-series-bar">
                        <button
                          type="button"
                          className={`epb-series-chip ${showPrimary ? 'is-on' : ''}`}
                          onClick={() => setShowPrimary((v) => !v)}
                        >
                          <span className="epb-series-dot" style={{ background: activeSeries.primary.color }} />
                          <span>{activeSeries.primary.label}</span>
                        </button>
                        <button
                          type="button"
                          className={`epb-series-chip ${showSecondary ? 'is-on' : ''}`}
                          onClick={() => setShowSecondary((v) => !v)}
                        >
                          <span className="epb-series-dot" style={{ background: activeSeries.secondary.color }} />
                          <span>{activeSeries.secondary.label}</span>
                        </button>
                      </div>
                    </div>

                    {/* Cost Breakdown */}
                    <div className="epb-table-block">
                      <h4 className="epb-block-title">Cost Breakdown</h4>
                      <div className="epb-table-wrap">
                        <table className="epb-table">
                          <thead>
                            <tr>
                              <th>{seriesKey === 'tenant-projects' ? 'Project' : 'Service'}</th>
                              <th>Purchase</th>
                              {seriesKey !== 'tenant-projects' && <th>Qty</th>}
                              <th className="epb-num">Monthly Cost</th>
                            </tr>
                          </thead>
                          <tbody>
                            {activeSeries.rows.map((r, i) => (
                              <tr key={`${r.col1}-${i}`}>
                                <td className="epb-td-strong">{r.col1}</td>
                                <td>{r.col2}</td>
                                {seriesKey !== 'tenant-projects' && <td className="epb-mono">{r.qty}</td>}
                                <td className="epb-num epb-mono">{r.cost}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: PAYMENT INFORMATION (Tenant View only) */}
                {tab === 'payment' && scope === 'tenant' && (
                  <div className="epb-section">
                    <div className="epb-table-block">
                      <div className="epb-block-head">
                        <h4 className="epb-block-title">Purchase Orders</h4>
                        <button
                          type="button"
                          className="epb-btn-outline"
                          onClick={() => setDrawer('add-po')}
                        >
                          Add Purchase Order
                        </button>
                      </div>
                      <div className="epb-table-wrap">
                        <table className="epb-table">
                          <thead>
                            <tr>
                              <th>P.O Number</th>
                              <th className="epb-num">Value</th>
                              <th className="epb-num">Remaining</th>
                              <th>Start Date</th>
                              <th>End Date</th>
                              <th>Blanket P.O</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {purchaseOrders.map((po) => (
                              <tr key={po.id}>
                                <td className="epb-td-strong epb-mono">{po.poNumber}</td>
                                <td className="epb-num epb-mono">{formatUSD(po.value)}</td>
                                <td className="epb-num epb-mono">{formatUSD(po.remaining)}</td>
                                <td className="epb-mono">{po.startDate}</td>
                                <td className="epb-mono">{po.endDate}</td>
                                <td>{po.blanket}</td>
                                <td>
                                  <span className="epb-status epb-status--ok">{po.status}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="epb-table-block">
                      <div className="epb-block-head">
                        <h4 className="epb-block-title">Credit Cards</h4>
                        <button
                          type="button"
                          className="epb-btn-outline"
                          onClick={() => setDrawer('add-card')}
                        >
                          Add Credit Card
                        </button>
                      </div>
                      <div className="epb-table-wrap">
                        <table className="epb-table">
                          <thead>
                            <tr>
                              <th>Card</th>
                              <th>Cardholder</th>
                              <th>Expiration</th>
                              <th>Created On</th>
                              <th>Last Updated</th>
                            </tr>
                          </thead>
                          <tbody>
                            {cards.map((c) => (
                              <tr key={c.id}>
                                <td className="epb-td-strong epb-mono">{c.masked}</td>
                                <td>{c.holder}</td>
                                <td className="epb-mono">{c.exp}</td>
                                <td className="epb-mono">{c.createdOn}</td>
                                <td className="epb-mono">{c.updatedOn}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: ORDER HISTORY */}
                {tab === 'orders' && (
                  <div className="epb-section">
                    <div className="epb-table-block">
                      <h4 className="epb-block-title">Submitted Orders</h4>
                      <div className="epb-table-wrap">
                        <table className="epb-table">
                          <thead>
                            <tr>
                              <th>Order #</th>
                              <th>Product</th>
                              <th>Project</th>
                              <th>Created On</th>
                              <th>Status</th>
                              <th>Reference #</th>
                            </tr>
                          </thead>
                          <tbody>
                            {visibleOrders.map((o) => (
                              <tr key={o.orderNumber}>
                                <td className="epb-td-strong epb-mono">{o.orderNumber}</td>
                                <td>{o.product}</td>
                                <td>{o.project}</td>
                                <td className="epb-mono">{o.created}</td>
                                <td>
                                  <span
                                    className={`epb-status ${
                                      o.status === 'Completed' ? 'epb-status--ok' : 'epb-status--warn'
                                    }`}
                                  >
                                    {o.status}
                                  </span>
                                </td>
                                <td className="epb-mono">{o.ref}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="epb-table-block">
                      <h4 className="epb-block-title">Draft Orders</h4>
                      <div className="epb-table-wrap">
                        <table className="epb-table">
                          <thead>
                            <tr>
                              <th>Reference #</th>
                              <th>Product</th>
                              <th>Project</th>
                              <th>Last Updated</th>
                              <th className="epb-num">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {visibleDrafts.map((d) => (
                              <tr key={d.ref}>
                                <td className="epb-td-strong epb-mono">{d.ref}</td>
                                <td>{d.product}</td>
                                <td>{d.project}</td>
                                <td className="epb-mono">{d.updated}</td>
                                <td className="epb-num">
                                  <button
                                    type="button"
                                    className="epb-link-btn"
                                    onClick={() =>
                                      setToast(`Resumed draft order ${d.ref} (${d.product}) in checkout.`)
                                    }
                                  >
                                    Resume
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

                {/* TAB 4: INVOICE HISTORY */}
                {tab === 'invoices' && (
                  <div className="epb-section">
                    <div className="epb-block-head">
                      <h4 className="epb-block-title">Invoices</h4>
                      <div className="epb-filter-pair">
                        <select
                          className="epb-select"
                          aria-label="Filter invoices by month"
                          value={invoiceMonth}
                          onChange={(e) => setInvoiceMonth(e.target.value)}
                        >
                          <option value="all">All Months</option>
                          <option value="12">December</option>
                          <option value="11">November</option>
                          <option value="10">October</option>
                          <option value="09">September</option>
                          <option value="08">August</option>
                        </select>
                        <select
                          className="epb-select"
                          aria-label="Filter invoices by year"
                          value={invoiceYear}
                          onChange={(e) => setInvoiceYear(e.target.value)}
                        >
                          <option value="all">All Years</option>
                          <option value="2024">2024</option>
                          <option value="2023">2023</option>
                        </select>
                      </div>
                    </div>
                    <div className="epb-table-wrap">
                      <table className="epb-table">
                        <thead>
                          <tr>
                            <th>Invoice Number</th>
                            <th>Project</th>
                            <th className="epb-num">Amount</th>
                            <th>Status</th>
                            <th>Date Created</th>
                            <th className="epb-num">PDF</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredInvoices.length === 0 ? (
                            <tr>
                              <td colSpan={6} className="epb-empty">
                                No invoices match the selected month and year.
                              </td>
                            </tr>
                          ) : (
                            filteredInvoices.map((inv) => (
                              <tr key={inv.number}>
                                <td className="epb-td-strong epb-mono">{inv.number}</td>
                                <td>{inv.project}</td>
                                <td className="epb-num epb-mono">{inv.amount}</td>
                                <td>
                                  <span
                                    className={`epb-status ${
                                      inv.status === 'Completed' ? 'epb-status--ok' : 'epb-status--warn'
                                    }`}
                                  >
                                    {inv.status}
                                  </span>
                                </td>
                                <td className="epb-mono">{inv.date}</td>
                                <td className="epb-num">
                                  <button
                                    type="button"
                                    className="epb-link-btn"
                                    onClick={() =>
                                      setToast(`Opened statement ${inv.number} (${inv.amount}).`)
                                    }
                                  >
                                    View Invoice
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 5: SERVICES */}
                {tab === 'services' && (
                  <div className="epb-section">
                    <div className="epb-block-head">
                      <h4 className="epb-block-title">Subscribed Services</h4>
                      <div className="epb-filter-pills" role="group" aria-label="Filter subscriptions by status">
                        {(['All', 'Active', 'Trial Ending', 'Pending'] as const).map((status) => (
                          <button
                            key={status}
                            type="button"
                            className={`epb-filter-pill ${serviceFilter === status ? 'is-active' : ''}`}
                            onClick={() => setServiceFilter(status)}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="epb-svc-list">
                      {visibleServices.map((svc) => (
                        <div key={svc.id} className="epb-svc-row">
                          <div className="epb-svc-row__brand">
                            <span className={`epb-svc-logo epb-svc-logo--${svc.brand}`}>{svc.name}</span>
                          </div>

                          <div className="epb-svc-row__meta">
                            <div>
                              <span>Subscription #:</span> <strong>{svc.subNumber}</strong>
                            </div>
                            <div>
                              <span>Type:</span> <strong>{svc.subType}</strong>
                            </div>
                            <div>
                              <span>Project:</span> <strong>{svc.project}</strong>
                            </div>
                          </div>

                          <div className="epb-svc-row__state">
                            {svc.status === 'Trial Ending' ? (
                              <>
                                <span className="epb-trial-alert">! {svc.trialNote}</span>
                                <button
                                  type="button"
                                  className="epb-link-btn"
                                  onClick={() => {
                                    setSelectedServiceId(svc.id);
                                    setDrawer('trial-ext');
                                  }}
                                >
                                  Request Extension
                                </button>
                              </>
                            ) : svc.status === 'Extended' ? (
                              <span className="epb-status epb-status--ok">{svc.trialNote}</span>
                            ) : svc.status === 'Pending' ? (
                              <span className="epb-status epb-status--warn">Pending Activation</span>
                            ) : (
                              <span className="epb-status epb-status--ok">Active Subscription</span>
                            )}
                          </div>

                          <div className="epb-svc-row__actions">
                            {svc.status === 'Trial Ending' && (
                              <button
                                type="button"
                                className="epb-btn-primary"
                                onClick={() =>
                                  setToast(`Started production conversion for ${svc.name} (${svc.subNumber}).`)
                                }
                              >
                                Buy Now
                              </button>
                            )}
                            <button
                              type="button"
                              className="epb-btn-outline"
                              onClick={() => {
                                setSelectedServiceId(svc.id);
                                setDrawer('sub-details');
                              }}
                            >
                              See Details
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Slide-over Drawers inside the workspace */}
              {drawer && (
                <div className="epb-drawer-backdrop" onClick={() => setDrawer(null)}>
                  <div
                    className="epb-drawer"
                    role="dialog"
                    aria-modal="true"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {drawer === 'add-po' && (
                      <form onSubmit={handleAddPo} className="epb-drawer__inner">
                        <div className="epb-drawer__head">
                          <h4>Add Purchase Order</h4>
                          <button type="button" onClick={() => setDrawer(null)} aria-label="Close drawer">
                            ✕
                          </button>
                        </div>
                        <div className="epb-drawer__body">
                          <label className="epb-field">
                            <span>Purchase Order Number</span>
                            <input
                              type="text"
                              value={poNumber}
                              onChange={(e) => setPoNumber(e.target.value)}
                              required
                            />
                          </label>
                          <label className="epb-field">
                            <span>Value (USD)</span>
                            <input
                              type="text"
                              value={poValue}
                              onChange={(e) => setPoValue(e.target.value)}
                              required
                            />
                          </label>
                          <div className="epb-field-grid">
                            <label className="epb-field">
                              <span>Start Date</span>
                              <input type="date" value={poStart} onChange={(e) => setPoStart(e.target.value)} />
                            </label>
                            <label className="epb-field">
                              <span>End Date</span>
                              <input type="date" value={poEnd} onChange={(e) => setPoEnd(e.target.value)} />
                            </label>
                          </div>
                          <div className="epb-field">
                            <span>Blanket Purchase Order</span>
                            <div className="epb-radios">
                              <label>
                                <input
                                  type="radio"
                                  name="blanket"
                                  checked={poBlanket === 'Yes'}
                                  onChange={() => setPoBlanket('Yes')}
                                />
                                <span>Yes</span>
                              </label>
                              <label>
                                <input
                                  type="radio"
                                  name="blanket"
                                  checked={poBlanket === 'No'}
                                  onChange={() => setPoBlanket('No')}
                                />
                                <span>No</span>
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="epb-drawer__foot">
                          <button type="button" className="epb-btn-ghost" onClick={() => setDrawer(null)}>
                            Cancel
                          </button>
                          <button type="submit" className="epb-btn-primary">
                            Add Purchase Order
                          </button>
                        </div>
                      </form>
                    )}

                    {drawer === 'add-card' && (
                      <form onSubmit={handleAddCard} className="epb-drawer__inner">
                        <div className="epb-drawer__head">
                          <h4>Add Credit Card</h4>
                          <button type="button" onClick={() => setDrawer(null)} aria-label="Close drawer">
                            ✕
                          </button>
                        </div>
                        <div className="epb-drawer__body">
                          <label className="epb-field">
                            <span>Credit Card Number</span>
                            <input
                              type="text"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              required
                            />
                          </label>
                          <label className="epb-field">
                            <span>Cardholder</span>
                            <input
                              type="text"
                              value={cardHolder}
                              onChange={(e) => setCardHolder(e.target.value)}
                              required
                            />
                          </label>
                          <div className="epb-field-grid epb-field-grid--3">
                            <label className="epb-field">
                              <span>Month</span>
                              <select
                                className="epb-select epb-select--full"
                                value={cardMonth}
                                onChange={(e) => setCardMonth(e.target.value)}
                              >
                                {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(
                                  (m) => (
                                    <option key={m} value={m}>
                                      {m}
                                    </option>
                                  )
                                )}
                              </select>
                            </label>
                            <label className="epb-field">
                              <span>Year</span>
                              <select
                                className="epb-select epb-select--full"
                                value={cardYear}
                                onChange={(e) => setCardYear(e.target.value)}
                              >
                                {['26', '27', '28', '29', '30'].map((y) => (
                                  <option key={y} value={y}>
                                    20{y}
                                  </option>
                                ))}
                              </select>
                            </label>
                            <label className="epb-field">
                              <span>CVC</span>
                              <input
                                type="text"
                                maxLength={4}
                                value={cardCvc}
                                onChange={(e) => setCardCvc(e.target.value)}
                              />
                            </label>
                          </div>
                          <label className="epb-field">
                            <span>Billing Address</span>
                            <input
                              type="text"
                              value={cardAddress}
                              onChange={(e) => setCardAddress(e.target.value)}
                            />
                          </label>
                          <div className="epb-field-grid epb-field-grid--3">
                            <label className="epb-field">
                              <span>City</span>
                              <input
                                type="text"
                                value={cardCity}
                                onChange={(e) => setCardCity(e.target.value)}
                              />
                            </label>
                            <label className="epb-field">
                              <span>State</span>
                              <select
                                className="epb-select epb-select--full"
                                value={cardState}
                                onChange={(e) => setCardState(e.target.value)}
                              >
                                <option value="CA">CA</option>
                                <option value="NY">NY</option>
                                <option value="TX">TX</option>
                                <option value="VA">VA</option>
                              </select>
                            </label>
                            <label className="epb-field">
                              <span>Zip</span>
                              <input
                                type="text"
                                value={cardZip}
                                onChange={(e) => setCardZip(e.target.value)}
                              />
                            </label>
                          </div>
                        </div>
                        <div className="epb-drawer__foot">
                          <button type="button" className="epb-btn-ghost" onClick={() => setDrawer(null)}>
                            Cancel
                          </button>
                          <button type="submit" className="epb-btn-primary">
                            Add Credit Card
                          </button>
                        </div>
                      </form>
                    )}

                    {drawer === 'sub-details' && (
                      <div className="epb-drawer__inner">
                        <div className="epb-drawer__head">
                          <h4>Service Subscription Details</h4>
                          <button type="button" onClick={() => setDrawer(null)} aria-label="Close drawer">
                            ✕
                          </button>
                        </div>
                        <div className="epb-drawer__body">
                          <div className="epb-detail-hero">
                            <span className={`epb-svc-logo epb-svc-logo--${selectedService.brand}`}>
                              {selectedService.name}
                            </span>
                            <div className="epb-detail-meta">
                              <span>Subscription #: <strong>{selectedService.subNumber}</strong></span>
                              <span>Project: <strong>{selectedService.project}</strong></span>
                              <span>Type: <strong>{selectedService.subType}</strong></span>
                            </div>
                          </div>

                          <div className="epb-detail-section">
                            <h5>Primary Connection Overview</h5>
                            <dl>
                              <div><dt>Name</dt><dd>{selectedService.connectionName}</dd></div>
                              <div><dt>Unique ID</dt><dd className="epb-mono">{selectedService.uniqueId}</dd></div>
                              <div><dt>Status</dt><dd>{selectedService.status}</dd></div>
                              <div><dt>Buyer-Side VLAN ID</dt><dd className="epb-mono">{selectedService.vlanId}</dd></div>
                            </dl>
                          </div>

                          <div className="epb-detail-section">
                            <h5>Order &amp; Bandwidth Details</h5>
                            <dl>
                              <div><dt>Purchase Order</dt><dd className="epb-mono">{selectedService.poNumber}</dd></div>
                              <div><dt>Connection Speed</dt><dd>{selectedService.speed}</dd></div>
                              <div><dt>Billing Tier</dt><dd>{selectedService.tier}</dd></div>
                              <div><dt>Monthly Recurring</dt><dd>{selectedService.mrc}</dd></div>
                            </dl>
                          </div>

                          <div className="epb-detail-section">
                            <h5>Notifications</h5>
                            <dl>
                              <div><dt>Owner Email</dt><dd>{selectedService.ownerEmail}</dd></div>
                            </dl>
                          </div>
                        </div>
                        <div className="epb-drawer__foot">
                          <button type="button" className="epb-btn-primary" onClick={() => setDrawer(null)}>
                            Done
                          </button>
                        </div>
                      </div>
                    )}

                    {drawer === 'trial-ext' && (
                      <div className="epb-drawer__inner">
                        <div className="epb-drawer__head">
                          <h4>Request Trial Extension</h4>
                          <button type="button" onClick={() => setDrawer(null)} aria-label="Close drawer">
                            ✕
                          </button>
                        </div>
                        <div className="epb-drawer__body">
                          <div className="epb-detail-hero">
                            <span className={`epb-svc-logo epb-svc-logo--${selectedService.brand}`}>
                              {selectedService.name}
                            </span>
                            <div className="epb-detail-meta">
                              <span>Subscription #: <strong>{selectedService.subNumber}</strong></span>
                              <span>Project: <strong>{selectedService.project}</strong></span>
                            </div>
                          </div>
                          <p className="epb-ext-copy">
                            You qualify to extend this trial for up to <strong>21 additional days</strong> with
                            zero downtime to existing connections or clusters.
                          </p>
                        </div>
                        <div className="epb-drawer__foot">
                          <button type="button" className="epb-btn-ghost" onClick={() => setDrawer(null)}>
                            Cancel
                          </button>
                          <button type="button" className="epb-btn-primary" onClick={handleConfirmExtension}>
                            Request Trial Extension
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mdb-caption">
        <strong>Unified tenant &amp; project billing.</strong> Switch between <em>Tenant View</em> and{' '}
        <em>Project One</em> to see how company payment instruments (Purchase Orders and Credit Cards) stay at
        the tenant level while project billing scopes spend, orders, invoices, and trial-extension drawers to
        active services.
      </figcaption>
    </figure>
  );
};
