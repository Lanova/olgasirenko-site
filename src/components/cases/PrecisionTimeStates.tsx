import React, { useMemo, useState } from 'react';

type TopTab = 'services' | 'wizard';
type ServiceTab = 'active' | 'deprovisioned';
type ViewMode = 'card' | 'list' | 'table';
type ProtocolType = 'PTP' | 'NTP';
type ServiceStatus = 'provisioned' | 'ready' | 'failed' | 'deprovisioned';
type ServiceTier = 'Standard' | 'Enterprise';
type RegionKey = 'AMER' | 'EMEA' | 'APAC';
type DrawerMode = 'details' | 'edit' | null;

interface PrecisionService {
  id: string;
  name: string;
  description: string;
  protocol: ProtocolType;
  status: ServiceStatus;
  tier: ServiceTier;
  clientLocation: string;
  eptLocation: string;
  ecxPort: string;
  speed: string;
  monitoring: string;
  monthlyPrice: number;
  lastUpdate: string;
  orderDate: string;
  serviceUuid: string;
  primaryMaster: string;
  secondaryMaster: string;
  networkMask: string;
  vlanId: string;
}

const SUBSCRIPTIONS = [
  { id: 'us', label: 'S-10001082 United States' },
  { id: 'eu', label: 'S-10001084 Germany' },
  { id: 'empty', label: 'S-10001099 Singapore (Empty)' },
];

const REGIONS: Record<RegionKey, { metro: string; ports: number; portId: string; eptPair: string }[]> = {
  AMER: [
    { metro: 'Silicon Valley', ports: 2, portId: 'CX-SV5-NL-Dot1q-STD-10G-201', eptPair: 'Ashburn' },
    { metro: 'Ashburn', ports: 1, portId: 'CX-DC2-NL-Dot1q-STD-10G-104', eptPair: 'Silicon Valley' },
    { metro: 'New York', ports: 2, portId: 'CX-NY5-NL-Dot1q-STD-10G-312', eptPair: 'Ashburn' },
  ],
  EMEA: [
    { metro: 'Frankfurt', ports: 2, portId: 'CX-FR5-NL-Dot1q-STD-10G-118', eptPair: 'London' },
    { metro: 'London', ports: 1, portId: 'CX-LD8-NL-Dot1q-STD-10G-094', eptPair: 'Frankfurt' },
    { metro: 'Amsterdam', ports: 1, portId: 'CX-AM5-NL-Dot1q-STD-10G-055', eptPair: 'Frankfurt' },
  ],
  APAC: [
    { metro: 'Tokyo', ports: 2, portId: 'CX-TY4-NL-Dot1q-STD-10G-402', eptPair: 'Singapore' },
    { metro: 'Singapore', ports: 1, portId: 'CX-SG3-NL-Dot1q-STD-10G-215', eptPair: 'Tokyo' },
  ],
};

const INITIAL_SERVICES: PrecisionService[] = [
  {
    id: 'ept-01',
    name: 'SV5 Equities Feed — NTP 01',
    description: 'Primary NTP synchronization for West Coast matching engines.',
    protocol: 'NTP',
    status: 'provisioned',
    tier: 'Standard',
    clientLocation: 'Silicon Valley',
    eptLocation: 'Silicon Valley',
    ecxPort: 'CX-SV5-NL-Dot1q-STD-10G-201',
    speed: '10 Gbps',
    monitoring: '~3ms',
    monthlyPrice: 250,
    lastUpdate: '2024-09-05 15:04',
    orderDate: '2024-07-14 10:12',
    serviceUuid: '7a44da8a-3a23-4cf5-aae1-44866b9f3b8e',
    primaryMaster: '10.10.10.2',
    secondaryMaster: '10.10.10.3',
    networkMask: '255.255.255.0',
    vlanId: '201',
  },
  {
    id: 'ept-02',
    name: 'DC2 Settlement Core — PTP 02',
    description: 'Sub-microsecond PTP grandmaster feed ready for final VLAN binding.',
    protocol: 'PTP',
    status: 'ready',
    tier: 'Enterprise',
    clientLocation: 'Ashburn',
    eptLocation: 'Ashburn',
    ecxPort: 'CX-DC2-NL-Dot1q-STD-10G-104',
    speed: '10 Gbps',
    monitoring: '~120ns',
    monthlyPrice: 350,
    lastUpdate: '2024-09-05 15:04',
    orderDate: '2024-08-29 14:30',
    serviceUuid: '4e91bc2a-8f12-4c90-b41e-7730c18e2a91',
    primaryMaster: '192.168.10.10',
    secondaryMaster: '192.168.10.11',
    networkMask: '255.255.255.0',
    vlanId: '314',
  },
  {
    id: 'ept-03',
    name: 'NY5 Order Gateway — PTP 03',
    description: 'Cross-metro PTP link awaiting BGP peering verification.',
    protocol: 'PTP',
    status: 'failed',
    tier: 'Enterprise',
    clientLocation: 'New York',
    eptLocation: 'Ashburn',
    ecxPort: 'CX-NY5-NL-Dot1q-STD-10G-312',
    speed: '1 Gbps',
    monitoring: '~3ms',
    monthlyPrice: 350,
    lastUpdate: '2024-09-04 11:22',
    orderDate: '2024-07-18 11:45',
    serviceUuid: '9c18fe71-2b44-4d01-81a9-1204f9a3e012',
    primaryMaster: '10.24.10.2',
    secondaryMaster: '10.24.10.3',
    networkMask: '255.255.255.0',
    vlanId: '221',
  },
  {
    id: 'ept-04',
    name: 'SV5 Staging Clock — NTP 04',
    description: 'Decommissioned pre-production NTP sync instance.',
    protocol: 'NTP',
    status: 'deprovisioned',
    tier: 'Standard',
    clientLocation: 'Silicon Valley',
    eptLocation: 'Silicon Valley',
    ecxPort: 'CX-SV5-NL-Dot1q-STD-10G-208',
    speed: '1 Gbps',
    monitoring: '~4ms',
    monthlyPrice: 250,
    lastUpdate: '2024-08-19 09:40',
    orderDate: '2024-05-02 08:15',
    serviceUuid: '3d70a1b4-1c52-41aa-9e12-891b03c2a440',
    primaryMaster: '10.10.18.2',
    secondaryMaster: '10.10.18.3',
    networkMask: '255.255.255.0',
    vlanId: '188',
  },
  {
    id: 'ept-05',
    name: 'DC2 Archive Feed — PTP 05',
    description: 'Retired audit timestamp test feed.',
    protocol: 'PTP',
    status: 'deprovisioned',
    tier: 'Enterprise',
    clientLocation: 'Ashburn',
    eptLocation: 'Silicon Valley',
    ecxPort: 'CX-DC2-NL-Dot1q-STD-10G-109',
    speed: '10 Gbps',
    monitoring: '~180ns',
    monthlyPrice: 350,
    lastUpdate: '2024-08-12 16:55',
    orderDate: '2024-04-11 13:20',
    serviceUuid: '1f22e90c-9a40-47bb-8d20-550a81c4f903',
    primaryMaster: '10.14.22.2',
    secondaryMaster: '10.14.22.3',
    networkMask: '255.255.255.0',
    vlanId: '245',
  },
];

const TopologyBanner: React.FC<{
  protocol: ProtocolType;
  clientMetro: string;
  ecxPort: string;
  vlanId: string;
  eptMetro: string;
  primaryIp: string;
  secondaryIp: string;
}> = ({ protocol, clientMetro, ecxPort, vlanId, eptMetro, primaryIp, secondaryIp }) => (
  <div className="ptv-topo" aria-label="Precision Time connection topology">
    <div className="ptv-topo__node">
      <span className="ptv-topo__badge">Client</span>
      <strong>Customer {protocol} Client-side</strong>
      <span>Metro: {clientMetro}</span>
      <span className="ptv-mono">ECX Port: {ecxPort}</span>
      <span>VLAN ID: {vlanId || '—'}</span>
    </div>
    <div className="ptv-topo__link" aria-hidden="true">
      <span className="ptv-topo__line" />
      <span className="ptv-topo__hub">Equinix Fabric</span>
      <span className="ptv-topo__line" />
    </div>
    <div className="ptv-topo__node">
      <span className="ptv-topo__badge ptv-topo__badge--ept">Master</span>
      <strong>Edge Precision Time {protocol} Master</strong>
      <span>Location: {eptMetro}</span>
      <span className="ptv-mono">Primary IP: {primaryIp || '—'}</span>
      <span className="ptv-mono">Secondary IP: {secondaryIp || '—'}</span>
    </div>
  </div>
);

export const PrecisionTimeStates: React.FC = () => {
  const [services, setServices] = useState<PrecisionService[]>(INITIAL_SERVICES);
  const [topTab, setTopTab] = useState<TopTab>('services');
  const [subId, setSubId] = useState<string>('us');
  const [subMenuOpen, setSubMenuOpen] = useState(false);
  const [rememberSub, setRememberSub] = useState(true);

  // Services view state
  const [serviceTab, setServiceTab] = useState<ServiceTab>('active');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [search, setSearch] = useState('');
  const [protocolFilter, setProtocolFilter] = useState<'ALL' | ProtocolType>('ALL');
  const [clientLocFilter, setClientLocFilter] = useState<string>('ALL');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Drawer & Delete modal state
  const [drawerMode, setDrawerMode] = useState<DrawerMode>(null);
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<PrecisionService | null>(null);
  const [deleteTargetIds, setDeleteTargetIds] = useState<string[]>([]);
  const [deleteTyped, setDeleteTyped] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  // 3-step + New Service Wizard state
  const [wizStep, setWizStep] = useState<1 | 2 | 3 | 4>(1);
  const [wizProtocol, setWizProtocol] = useState<ProtocolType>('PTP');
  const [wizRegion, setWizRegion] = useState<RegionKey>('AMER');
  const [wizOriginMetro, setWizOriginMetro] = useState('Ashburn');
  const [wizDestMetro, setWizDestMetro] = useState('Silicon Valley');
  const [wizPrimaryIp, setWizPrimaryIp] = useState('192.168.10.10');
  const [wizSecondaryIp, setWizSecondaryIp] = useState('192.168.10.11');
  const [wizName, setWizName] = useState('DC2 Market Data — PTP 06');
  const [wizDesc, setWizDesc] = useState('Primary low-latency PTP feed for equity matching.');
  const [wizVlan, setWizVlan] = useState('316');
  const [wizMask, setWizMask] = useState('255.255.255.0');
  const [wizTier, setWizTier] = useState<ServiceTier>('Standard');
  const [wizOrderNo, setWizOrderNo] = useState('PO-2024-0891');
  const [wizEmail, setWizEmail] = useState('alex.morgan@northstar.io');
  const [wizAgreed, setWizAgreed] = useState(true);

  const activeSub = SUBSCRIPTIONS.find((s) => s.id === subId) ?? SUBSCRIPTIONS[0];
  const isEmptySub = subId === 'empty';

  const activeService = services.find((s) => s.id === activeServiceId) ?? null;

  const filteredServices = useMemo(() => {
    if (isEmptySub) return [];
    return services.filter((s) => {
      const inTab =
        serviceTab === 'active' ? s.status !== 'deprovisioned' : s.status === 'deprovisioned';
      if (!inTab) return false;
      if (protocolFilter !== 'ALL' && s.protocol !== protocolFilter) return false;
      if (clientLocFilter !== 'ALL' && s.clientLocation !== clientLocFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !s.name.toLowerCase().includes(q) &&
          !s.ecxPort.toLowerCase().includes(q) &&
          !s.clientLocation.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [services, isEmptySub, serviceTab, protocolFilter, clientLocFilter, search]);

  const activeCount = isEmptySub
    ? 0
    : services.filter((s) => s.status !== 'deprovisioned').length;
  const deprovCount = isEmptySub
    ? 0
    : services.filter((s) => s.status === 'deprovisioned').length;

  const openDetails = (svc: PrecisionService) => {
    setActiveServiceId(svc.id);
    setDrawerMode('details');
  };

  const openEdit = (svc: PrecisionService) => {
    setActiveServiceId(svc.id);
    setEditDraft({ ...svc });
    setDrawerMode('edit');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDraft) return;
    const price = editDraft.tier === 'Enterprise' ? 350 : 250;
    const updated: PrecisionService = {
      ...editDraft,
      monthlyPrice: price,
      lastUpdate: 'Just now',
    };
    setServices((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    setDrawerMode(null);
    setToast(`Saved configuration updates for ${updated.name}.`);
  };

  const openDeleteModal = (ids: string[]) => {
    if (ids.length === 0) return;
    setDeleteTargetIds(ids);
    setDeleteTyped('');
  };

  const confirmDelete = () => {
    if (deleteTyped.trim() !== 'Delete') return;
    const count = deleteTargetIds.length;
    setServices((prev) => prev.filter((s) => !deleteTargetIds.includes(s.id)));
    setSelectedIds((prev) => prev.filter((id) => !deleteTargetIds.includes(id)));
    setDeleteTargetIds([]);
    setDeleteTyped('');
    setToast(`Deleted ${count} Precision Time service ${count === 1 ? 'instance' : 'instances'}.`);
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    const visibleIds = filteredServices.map((s) => s.id);
    const allSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
    setSelectedIds(allSelected ? [] : visibleIds);
  };

  const startNewServiceWizard = () => {
    setTopTab('wizard');
    setWizStep(1);
    setDrawerMode(null);
    setToast(null);
  };

  const selectedRegionMetros = REGIONS[wizRegion];
  const originMetroObj =
    selectedRegionMetros.find((m) => m.metro === wizOriginMetro) ?? selectedRegionMetros[0];

  const handleRegionChange = (region: RegionKey) => {
    setWizRegion(region);
    const first = REGIONS[region][0];
    setWizOriginMetro(first.metro);
    setWizDestMetro(first.eptPair);
  };

  const handleSubmitWizard = () => {
    const created: PrecisionService = {
      id: `ept-${Date.now()}`,
      name: wizName.trim() || `${wizOriginMetro} ${wizProtocol} Feed`,
      description: wizDesc.trim() || 'Provisioned via self-service Precision Time wizard.',
      protocol: wizProtocol,
      status: 'provisioned',
      tier: wizTier,
      clientLocation: originMetroObj.metro,
      eptLocation: wizDestMetro,
      ecxPort: originMetroObj.portId,
      speed: '10 Gbps',
      monitoring: wizProtocol === 'PTP' ? '~110ns' : '~3ms',
      monthlyPrice: wizTier === 'Enterprise' ? 350 : 250,
      lastUpdate: 'Just now',
      orderDate: 'Just now',
      serviceUuid: '6b29ef10-7c41-4e92-a312-901f2b3d8a11',
      primaryMaster: wizPrimaryIp,
      secondaryMaster: wizSecondaryIp,
      networkMask: wizMask,
      vlanId: wizVlan,
    };
    setServices((prev) => [created, ...prev]);
    if (subId === 'empty') setSubId('us');
    setWizStep(4);
  };

  const statusLabel = (st: ServiceStatus) => {
    switch (st) {
      case 'provisioned':
        return 'Provisioned';
      case 'ready':
        return 'Ready for provisioning';
      case 'failed':
        return 'Failed';
      case 'deprovisioned':
        return 'Deprovisioned';
    }
  };

  const badgeTone = (svc: PrecisionService) => {
    if (svc.status === 'deprovisioned') return 'muted';
    if (svc.status === 'provisioned') return 'green';
    if (svc.status === 'failed') return 'red';
    return 'slate';
  };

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
              edge.equinix.com/precision-time/{topTab === 'wizard' ? 'services/new' : 'services'}
            </span>
          </div>
          <span className="em-chrome__hint">
            Interactive · Card / List / Table · + New Service Wizard
          </span>
        </div>

        <div className="ptv-app">
          {/* Top White Equinix Precision Time Header */}
          <div className="ptv-topbar">
            <div className="ptv-brand">
              <svg width="24" height="14" viewBox="0 0 28 16" fill="none" aria-hidden="true">
                <path
                  d="M2 14V3.5L6 1.5V14M10 14V1.5L14 3.5V14M18 14V3.5L22 1.5V14M26 14V4"
                  stroke="#E91C24"
                  strokeWidth="2.1"
                  strokeLinecap="square"
                />
              </svg>
              <span className="ptv-brand__text">
                <strong>EQUINIX</strong> EDGE PRECISION TIME
              </span>
            </div>

            <div className="ptv-topbar__right">
              <span className="ptv-user">Hello, Alex</span>
              <span className="ptv-avatar" aria-hidden="true">AM</span>
            </div>
          </div>

          {/* Subheader Bar: Subscription Dropdown + Services / + New Service */}
          <div className="ptv-subbar">
            <div className="pts-dropdown-wrap">
              <button
                type="button"
                className={`ptv-sub-trigger ${subMenuOpen ? 'is-open' : ''}`}
                aria-expanded={subMenuOpen}
                onClick={() => setSubMenuOpen((v) => !v)}
              >
                <span>{activeSub.label}</span>
                <svg
                  className="pts-dropdown-chevron"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 4.5L6 8l3.5-3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {subMenuOpen && (
                <div className="pts-dropdown-menu" role="listbox" aria-label="Subscription selector">
                  <label className="pts-dropdown-remember">
                    <input
                      type="checkbox"
                      checked={rememberSub}
                      onChange={(e) => setRememberSub(e.target.checked)}
                    />
                    <span>Remember my selection</span>
                  </label>
                  <div className="pts-dropdown-sep" />
                  {SUBSCRIPTIONS.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      className={`pts-dropdown-opt ${subId === sub.id ? 'is-selected' : ''}`}
                      onClick={() => {
                        setSubId(sub.id);
                        setSubMenuOpen(false);
                        setTopTab('services');
                        setSelectedIds([]);
                      }}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <nav className="ptv-nav" aria-label="Precision Time sections">
              <button
                type="button"
                className={`ptv-nav__item ${topTab === 'services' ? 'is-active' : ''}`}
                onClick={() => setTopTab('services')}
              >
                Services
              </button>
              <button
                type="button"
                className={`ptv-nav__item ${topTab === 'wizard' ? 'is-active' : ''}`}
                onClick={startNewServiceWizard}
              >
                Provision New Service
              </button>
            </nav>
          </div>

          {/* Main Workspace */}
          <div className="ptv-workspace">
            {toast && (
              <div className="pts-toast" role="status">
                <span>{toast}</span>
                <button type="button" onClick={() => setToast(null)} aria-label="Dismiss message">
                  ✕
                </button>
              </div>
            )}

            {/* ===================== SERVICES DASHBOARD ===================== */}
            {topTab === 'services' && (
              <div className="ptv-dashboard">
                {isEmptySub ? (
                  <div className="ptv-empty-card">
                    <div className="ptv-empty-icon" aria-hidden="true">
                      <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                        <rect x="6" y="4" width="30" height="34" rx="4" stroke="#CBD5E1" strokeWidth="1.6" />
                        <circle cx="21" cy="22" r="9.5" stroke="#E91C24" strokeWidth="2.2" />
                        <path d="M21 17v5l3.5 2" stroke="#E91C24" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <h4>You have no Service under this subscription</h4>
                    <p>
                      Create a new PTP or NTP time synchronization service over Equinix Fabric or switch back
                      to an active subscription above.
                    </p>
                    <button type="button" className="ptv-btn-primary" onClick={startNewServiceWizard}>
                      + New Service
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Title + + New Service */}
                    <div className="ptv-head-row">
                      <div>
                        <h3 className="ptv-title">Services</h3>
                        <div className="ptv-status-tabs" role="tablist" aria-label="Service lifecycle tab">
                          <button
                            type="button"
                            role="tab"
                            aria-selected={serviceTab === 'active'}
                            className={`ptv-status-tab ${serviceTab === 'active' ? 'is-active' : ''}`}
                            onClick={() => {
                              setServiceTab('active');
                              setSelectedIds([]);
                            }}
                          >
                            Active &amp; Pending ({activeCount})
                          </button>
                          <button
                            type="button"
                            role="tab"
                            aria-selected={serviceTab === 'deprovisioned'}
                            className={`ptv-status-tab ${serviceTab === 'deprovisioned' ? 'is-active' : ''}`}
                            onClick={() => {
                              setServiceTab('deprovisioned');
                              setSelectedIds([]);
                            }}
                          >
                            Deprovisioned ({deprovCount})
                          </button>
                        </div>
                      </div>

                      <button type="button" className="ptv-btn-primary" onClick={startNewServiceWizard}>
                        + New Service
                      </button>
                    </div>

                    {/* Filters + Card / List / Table View Switcher */}
                    <div className="ptv-filters-row">
                      <div className="ptv-filters">
                        <input
                          type="text"
                          className="ptv-search"
                          placeholder="Search by name or ECX port..."
                          aria-label="Search services"
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                        />
                        <select
                          className="epb-select"
                          aria-label="Filter by protocol"
                          value={protocolFilter}
                          onChange={(e) => setProtocolFilter(e.target.value as 'ALL' | ProtocolType)}
                        >
                          <option value="ALL">All Protocols</option>
                          <option value="PTP">PTP</option>
                          <option value="NTP">NTP</option>
                        </select>
                        <select
                          className="epb-select"
                          aria-label="Filter by client location"
                          value={clientLocFilter}
                          onChange={(e) => setClientLocFilter(e.target.value)}
                        >
                          <option value="ALL">All Locations</option>
                          <option value="Silicon Valley">Silicon Valley</option>
                          <option value="Ashburn">Ashburn</option>
                          <option value="New York">New York</option>
                        </select>
                        {(search || protocolFilter !== 'ALL' || clientLocFilter !== 'ALL') && (
                          <button
                            type="button"
                            className="ptv-clear-btn"
                            onClick={() => {
                              setSearch('');
                              setProtocolFilter('ALL');
                              setClientLocFilter('ALL');
                            }}
                          >
                            Clear Filters
                          </button>
                        )}
                      </div>

                      <div className="ptv-view-switch" role="group" aria-label="Layout view mode">
                        <button
                          type="button"
                          className={`ptv-view-btn ${viewMode === 'card' ? 'is-active' : ''}`}
                          onClick={() => setViewMode('card')}
                        >
                          Card
                        </button>
                        <button
                          type="button"
                          className={`ptv-view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                          onClick={() => setViewMode('list')}
                        >
                          List
                        </button>
                        <button
                          type="button"
                          className={`ptv-view-btn ${viewMode === 'table' ? 'is-active' : ''}`}
                          onClick={() => setViewMode('table')}
                        >
                          Table
                        </button>
                      </div>
                    </div>

                    {/* Bulk Delete Banner in Table Mode */}
                    {viewMode === 'table' && selectedIds.length > 0 && (
                      <div className="ptv-bulk-bar">
                        <span>
                          <strong>{selectedIds.length}</strong>{' '}
                          {selectedIds.length === 1 ? 'instance' : 'instances'} selected
                        </span>
                        <button
                          type="button"
                          className="ptv-bulk-delete"
                          onClick={() => openDeleteModal(selectedIds)}
                        >
                          Delete Selected
                        </button>
                      </div>
                    )}

                    {/* VIEW 1: CARD VIEW */}
                    {viewMode === 'card' && (
                      <div className="ptv-cards-grid">
                        {filteredServices.length === 0 ? (
                          <p className="ptv-no-match">No services match the current filters.</p>
                        ) : (
                          filteredServices.map((svc) => (
                            <article
                              key={svc.id}
                              className={`ptv-card ${svc.status === 'deprovisioned' ? 'is-muted' : ''}`}
                            >
                              <div className="ptv-card__top">
                                <span className={`ptv-proto-box ptv-proto-box--${badgeTone(svc)}`}>
                                  {svc.protocol}
                                </span>
                                <div className="ptv-card__title-wrap">
                                  <h4>{svc.name}</h4>
                                  <span className={`ptv-status-text ptv-status-text--${svc.status}`}>
                                    {statusLabel(svc.status)}
                                  </span>
                                </div>
                                <div className="ptv-card__icons">
                                  <button
                                    type="button"
                                    title="Edit service"
                                    aria-label={`Edit ${svc.name}`}
                                    onClick={() => openEdit(svc)}
                                  >
                                    ✎
                                  </button>
                                  <button
                                    type="button"
                                    className="is-danger"
                                    title="Delete service"
                                    aria-label={`Delete ${svc.name}`}
                                    onClick={() => openDeleteModal([svc.id])}
                                  >
                                    ✕
                                  </button>
                                </div>
                              </div>

                              <div className="ptv-card__port">
                                <span className="pts-k">ECX Port</span>
                                <span className="pts-v pts-mono">{svc.ecxPort}</span>
                              </div>

                              <div className="ptv-card__specs">
                                <div>
                                  <span className="pts-k">Tier</span>
                                  <span className="pts-v">{svc.tier}</span>
                                </div>
                                <div>
                                  <span className="pts-k">Monitoring</span>
                                  <span className="pts-v">{svc.monitoring}</span>
                                </div>
                                <div>
                                  <span className="pts-k">Client Location</span>
                                  <span className="pts-v">{svc.clientLocation}</span>
                                </div>
                                <div>
                                  <span className="pts-k">EPT Location</span>
                                  <span className="pts-v">{svc.eptLocation}</span>
                                </div>
                                <div>
                                  <span className="pts-k">Monthly Price</span>
                                  <span className="pts-v ptv-mono">${svc.monthlyPrice}.00</span>
                                </div>
                                <div>
                                  <span className="pts-k">Last Update</span>
                                  <span className="pts-v ptv-mono">{svc.lastUpdate}</span>
                                </div>
                              </div>

                              <div className="ptv-card__foot">
                                {svc.status === 'ready' ? (
                                  <button
                                    type="button"
                                    className="ptv-btn-primary ptv-btn-sm"
                                    onClick={() => openEdit(svc)}
                                  >
                                    Finish Configuration
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    className="ptv-detail-link"
                                    onClick={() => openDetails(svc)}
                                  >
                                    View Details →
                                  </button>
                                )}
                              </div>
                            </article>
                          ))
                        )}
                      </div>
                    )}

                    {/* VIEW 2: LIST VIEW */}
                    {viewMode === 'list' && (
                      <div className="ptv-list">
                        {filteredServices.length === 0 ? (
                          <p className="ptv-no-match">No services match the current filters.</p>
                        ) : (
                          filteredServices.map((svc) => (
                            <div
                              key={svc.id}
                              className={`ptv-list-row ${svc.status === 'deprovisioned' ? 'is-muted' : ''}`}
                            >
                              <span className={`ptv-proto-box ptv-proto-box--${badgeTone(svc)}`}>
                                {svc.protocol}
                              </span>
                              <div className="ptv-list-row__main">
                                <div className="ptv-list-row__head">
                                  <h4>{svc.name}</h4>
                                  <span className={`ptv-status-text ptv-status-text--${svc.status}`}>
                                    {statusLabel(svc.status)}
                                  </span>
                                </div>
                                <div className="ptv-list-row__meta">
                                  <span>Tier: <strong>{svc.tier}</strong></span>
                                  <span>Location: <strong>{svc.clientLocation} → {svc.eptLocation}</strong></span>
                                  <span>Monitoring: <strong>{svc.monitoring}</strong></span>
                                  <span>Price: <strong>${svc.monthlyPrice}/mo</strong></span>
                                </div>
                              </div>
                              <div className="ptv-list-row__actions">
                                <button
                                  type="button"
                                  className="ptv-detail-link"
                                  onClick={() => openDetails(svc)}
                                >
                                  View Details →
                                </button>
                                <div className="ptv-card__icons">
                                  <button type="button" onClick={() => openEdit(svc)} aria-label={`Edit ${svc.name}`}>
                                    ✎
                                  </button>
                                  <button
                                    type="button"
                                    className="is-danger"
                                    onClick={() => openDeleteModal([svc.id])}
                                    aria-label={`Delete ${svc.name}`}
                                  >
                                    ✕
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {/* VIEW 3: TABLE / GRID VIEW */}
                    {viewMode === 'table' && (
                      <div className="epb-table-wrap">
                        <table className="epb-table">
                          <thead>
                            <tr>
                              <th className="ptv-col-check">
                                <input
                                  type="checkbox"
                                  aria-label="Select all visible services"
                                  checked={
                                    filteredServices.length > 0 &&
                                    filteredServices.every((s) => selectedIds.includes(s.id))
                                  }
                                  onChange={toggleSelectAll}
                                />
                              </th>
                              <th>Service Name</th>
                              <th>Protocol</th>
                              <th>Location / Time Source</th>
                              <th>Speed</th>
                              <th>Monitoring</th>
                              <th>Status</th>
                              <th className="epb-num">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredServices.length === 0 ? (
                              <tr>
                                <td colSpan={8} className="epb-empty">
                                  No services match the current filters.
                                </td>
                              </tr>
                            ) : (
                              filteredServices.map((svc) => (
                                <tr
                                  key={svc.id}
                                  className={selectedIds.includes(svc.id) ? 'ptv-tr-selected' : ''}
                                >
                                  <td className="ptv-col-check">
                                    <input
                                      type="checkbox"
                                      aria-label={`Select ${svc.name}`}
                                      checked={selectedIds.includes(svc.id)}
                                      onChange={() => toggleSelectRow(svc.id)}
                                    />
                                  </td>
                                  <td>
                                    <button
                                      type="button"
                                      className="ptv-table-name"
                                      onClick={() => openDetails(svc)}
                                    >
                                      {svc.name}
                                    </button>
                                  </td>
                                  <td className="epb-mono">{svc.protocol}</td>
                                  <td>
                                    {svc.clientLocation} · {svc.eptLocation}
                                  </td>
                                  <td className="epb-mono">{svc.speed}</td>
                                  <td className="epb-mono">{svc.monitoring}</td>
                                  <td>
                                    <span className={`ptv-dot-status ptv-dot-status--${svc.status}`}>
                                      <i /> {statusLabel(svc.status)}
                                    </span>
                                  </td>
                                  <td className="epb-num">
                                    <div className="ptv-card__icons ptv-card__icons--end">
                                      <button type="button" onClick={() => openEdit(svc)} aria-label={`Edit ${svc.name}`}>
                                        ✎
                                      </button>
                                      <button
                                        type="button"
                                        className="is-danger"
                                        onClick={() => openDeleteModal([svc.id])}
                                        aria-label={`Delete ${svc.name}`}
                                      >
                                        ✕
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* ===================== 3-STEP + NEW SERVICE WIZARD ===================== */}
            {topTab === 'wizard' && (
              <div className="ptv-wizard">
                {wizStep < 4 && (
                  <>
                    {/* Stepper */}
                    <ol className="ptv-stepper">
                      {[
                        { num: 1, label: 'Select Locations' },
                        { num: 2, label: 'Connection Details' },
                        { num: 3, label: 'Review' },
                      ].map((st) => (
                        <li
                          key={st.num}
                          className={`ptv-step ${wizStep === st.num ? 'is-active' : ''} ${
                            wizStep > st.num ? 'is-done' : ''
                          }`}
                        >
                          <span className="ptv-step__dot">{wizStep > st.num ? '✓' : st.num}</span>
                          <span>{st.label}</span>
                        </li>
                      ))}
                    </ol>

                    {/* Live Topology Diagram */}
                    <TopologyBanner
                      protocol={wizProtocol}
                      clientMetro={originMetroObj.metro}
                      ecxPort={originMetroObj.portId}
                      vlanId={wizVlan}
                      eptMetro={wizDestMetro}
                      primaryIp={wizPrimaryIp}
                      secondaryIp={wizSecondaryIp}
                    />
                  </>
                )}

                {/* STEP 1: Select Locations */}
                {wizStep === 1 && (
                  <div className="ptv-wiz-grid">
                    <div className="ptv-wiz-card">
                      <h4>Origin</h4>
                      <span className="ptv-field-lbl">Time Protocol</span>
                      <div className="ptv-proto-pick">
                        {(['PTP', 'NTP'] as const).map((p) => (
                          <button
                            key={p}
                            type="button"
                            className={`ptv-choice-btn ${wizProtocol === p ? 'is-selected' : ''}`}
                            onClick={() => setWizProtocol(p)}
                          >
                            {p}
                          </button>
                        ))}
                      </div>

                      <span className="ptv-field-lbl">Select Location (Grouped by Region)</span>
                      <div className="ptv-region-tabs">
                        {(['AMER', 'EMEA', 'APAC'] as const).map((reg) => (
                          <button
                            key={reg}
                            type="button"
                            className={`ptv-region-tab ${wizRegion === reg ? 'is-active' : ''}`}
                            onClick={() => handleRegionChange(reg)}
                          >
                            {reg}
                          </button>
                        ))}
                      </div>

                      <div className="ptv-metro-grid">
                        {selectedRegionMetros.map((m) => (
                          <button
                            key={m.metro}
                            type="button"
                            className={`ptv-metro-btn ${wizOriginMetro === m.metro ? 'is-selected' : ''}`}
                            onClick={() => {
                              setWizOriginMetro(m.metro);
                              setWizDestMetro(m.eptPair);
                            }}
                          >
                            <strong>{m.metro}</strong>
                            <span>{m.ports} {m.ports === 1 ? 'port' : 'ports'}</span>
                          </button>
                        ))}
                      </div>

                      <span className="ptv-field-lbl">Port in {originMetroObj.metro}</span>
                      <div className="ptv-port-box ptv-mono">{originMetroObj.portId}</div>
                    </div>

                    <div className="ptv-wiz-card">
                      <h4>Destination</h4>
                      <span className="ptv-field-lbl">Select EPT Master Location</span>
                      <div className="ptv-metro-grid">
                        {selectedRegionMetros.slice(0, 2).map((m) => (
                          <button
                            key={m.metro}
                            type="button"
                            className={`ptv-metro-btn ${wizDestMetro === m.metro ? 'is-selected' : ''}`}
                            onClick={() => setWizDestMetro(m.metro)}
                          >
                            <strong>{m.metro}</strong>
                            <span>Grandmaster</span>
                          </button>
                        ))}
                      </div>

                      <label className="epb-field">
                        <span>Primary IP Address</span>
                        <input
                          type="text"
                          value={wizPrimaryIp}
                          onChange={(e) => setWizPrimaryIp(e.target.value)}
                        />
                      </label>
                      <label className="epb-field">
                        <span>Secondary IP Address</span>
                        <input
                          type="text"
                          value={wizSecondaryIp}
                          onChange={(e) => setWizSecondaryIp(e.target.value)}
                        />
                      </label>
                    </div>
                  </div>
                )}

                {/* STEP 2: Connection Details & Pricing */}
                {wizStep === 2 && (
                  <div className="ptv-wiz-grid">
                    <div className="ptv-wiz-card">
                      <h4>Connection Details</h4>
                      <label className="epb-field">
                        <span>Service Name</span>
                        <input type="text" value={wizName} onChange={(e) => setWizName(e.target.value)} />
                      </label>
                      <label className="epb-field">
                        <span>Description (Optional)</span>
                        <input type="text" value={wizDesc} onChange={(e) => setWizDesc(e.target.value)} />
                      </label>
                      <div className="epb-field-grid">
                        <label className="epb-field">
                          <span>VLAN ID (2–4092)</span>
                          <input type="text" value={wizVlan} onChange={(e) => setWizVlan(e.target.value)} />
                        </label>
                        <label className="epb-field">
                          <span>Network Mask</span>
                          <input type="text" value={wizMask} onChange={(e) => setWizMask(e.target.value)} />
                        </label>
                      </div>
                    </div>

                    <div className="ptv-wiz-card">
                      <h4>Pricing &amp; Order Details</h4>
                      <span className="ptv-field-lbl">Service Tier</span>
                      <div className="ptv-tier-grid">
                        <button
                          type="button"
                          className={`ptv-tier-btn ${wizTier === 'Standard' ? 'is-selected' : ''}`}
                          onClick={() => setWizTier('Standard')}
                        >
                          <span className="ptv-tier-name">Standard</span>
                          <strong>$250/mo</strong>
                          <span className="ptv-tier-meta">Up to 20 clients</span>
                        </button>
                        <button
                          type="button"
                          className={`ptv-tier-btn ${wizTier === 'Enterprise' ? 'is-selected' : ''}`}
                          onClick={() => setWizTier('Enterprise')}
                        >
                          <span className="ptv-tier-name">Enterprise</span>
                          <strong>$350/mo</strong>
                          <span className="ptv-tier-meta">Up to 100 clients</span>
                        </button>
                      </div>

                      <label className="epb-field">
                        <span>Order / PO Reference</span>
                        <input type="text" value={wizOrderNo} onChange={(e) => setWizOrderNo(e.target.value)} />
                      </label>

                      <label className="ptv-agree">
                        <input
                          type="checkbox"
                          checked={wizAgreed}
                          onChange={(e) => setWizAgreed(e.target.checked)}
                        />
                        <span>I agree to the Equinix Precision Time Order Terms and Product Policy.</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* STEP 3: Review */}
                {wizStep === 3 && (
                  <div className="ptv-wiz-grid">
                    <div className="ptv-wiz-card">
                      <h4>Connection Summary</h4>
                      <dl className="ptv-review-dl">
                        <div><dt>Connection Name</dt><dd>{wizName}</dd></div>
                        <div><dt>Protocol</dt><dd>{wizProtocol}</dd></div>
                        <div><dt>VLAN ID / Mask</dt><dd className="ptv-mono">{wizVlan} · {wizMask}</dd></div>
                        <div><dt>Origin</dt><dd>{originMetroObj.metro} ({originMetroObj.portId})</dd></div>
                        <div><dt>Destination</dt><dd>{wizDestMetro}</dd></div>
                        <div><dt>Master IPs</dt><dd className="ptv-mono">{wizPrimaryIp}, {wizSecondaryIp}</dd></div>
                      </dl>
                    </div>

                    <div className="ptv-wiz-card">
                      <h4>Pricing Overview &amp; Notifications</h4>
                      <dl className="ptv-review-dl">
                        <div><dt>Service Tier</dt><dd>{wizTier}</dd></div>
                        <div><dt>PO Reference</dt><dd className="ptv-mono">{wizOrderNo}</dd></div>
                        <div>
                          <dt>Monthly Total</dt>
                          <dd><strong>{wizTier === 'Enterprise' ? '$350.00' : '$250.00'}</strong></dd>
                        </div>
                      </dl>
                      <label className="epb-field">
                        <span>Notification Email</span>
                        <input type="text" value={wizEmail} onChange={(e) => setWizEmail(e.target.value)} />
                      </label>
                    </div>
                  </div>
                )}

                {/* STEP 4: Success */}
                {wizStep === 4 && (
                  <div className="ptv-success-wrap">
                    <div className="ptv-success-banner">
                      ✓ Success — Your Precision Time service was created successfully!
                    </div>
                    <div className="ptv-empty-card">
                      <div className="ptv-empty-icon" aria-hidden="true">
                        <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                          <circle cx="21" cy="21" r="13" stroke="#E91C24" strokeWidth="2.2" />
                          <path d="M21 14v7l4 2.5" stroke="#E91C24" strokeWidth="2" strokeLinecap="round" />
                          <circle cx="31" cy="11" r="6" fill="#22C55E" />
                          <path d="M28.5 11l1.8 1.8 3.2-3.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </div>
                      <h4>View your Service in your Dashboard</h4>
                      <p>
                        <strong>{wizName}</strong> ({wizProtocol} · {wizTier}) is now live in{' '}
                        {originMetroObj.metro}.
                      </p>
                      <button
                        type="button"
                        className="ptv-btn-primary"
                        onClick={() => {
                          setTopTab('services');
                          setServiceTab('active');
                          setWizStep(1);
                        }}
                      >
                        Go to My Dashboard
                      </button>
                    </div>
                  </div>
                )}

                {/* Wizard Footer */}
                {wizStep < 4 && (
                  <div className="ptv-wiz-foot">
                    <button
                      type="button"
                      className="epb-btn-ghost"
                      onClick={() => {
                        if (wizStep === 1) setTopTab('services');
                        else setWizStep((wizStep - 1) as 1 | 2);
                      }}
                    >
                      {wizStep === 1 ? 'Cancel' : 'Back'}
                    </button>

                    {wizStep < 3 ? (
                      <button
                        type="button"
                        className="ptv-btn-primary"
                        disabled={wizStep === 2 && !wizAgreed}
                        onClick={() => setWizStep((wizStep + 1) as 2 | 3)}
                      >
                        Next
                      </button>
                    ) : (
                      <button type="button" className="ptv-btn-primary" onClick={handleSubmitWizard}>
                        Submit Service
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ===================== SLIDE-OVER DRAWER (DETAILS / EDIT) ===================== */}
            {drawerMode && activeService && (
              <div className="epb-drawer-backdrop" onClick={() => setDrawerMode(null)}>
                <div
                  className="epb-drawer ptv-drawer"
                  role="dialog"
                  aria-modal="true"
                  onClick={(e) => e.stopPropagation()}
                >
                  {drawerMode === 'details' && (
                    <div className="epb-drawer__inner">
                      <div className="epb-drawer__head">
                        <h4>{activeService.name} — Details</h4>
                        <button type="button" onClick={() => setDrawerMode(null)} aria-label="Close">
                          ✕
                        </button>
                      </div>
                      <div className="epb-drawer__body">
                        <TopologyBanner
                          protocol={activeService.protocol}
                          clientMetro={activeService.clientLocation}
                          ecxPort={activeService.ecxPort}
                          vlanId={activeService.vlanId}
                          eptMetro={activeService.eptLocation}
                          primaryIp={activeService.primaryMaster}
                          secondaryIp={activeService.secondaryMaster}
                        />

                        <div className="epb-detail-section">
                          <h5>Basic Info</h5>
                          <dl>
                            <div><dt>Name</dt><dd>{activeService.name}</dd></div>
                            <div><dt>Status</dt><dd>{statusLabel(activeService.status)}</dd></div>
                            <div><dt>Protocol / Tier</dt><dd>{activeService.protocol} · {activeService.tier}</dd></div>
                            <div><dt>Service ID</dt><dd className="epb-mono">{activeService.serviceUuid}</dd></div>
                            <div><dt>Order Date</dt><dd className="epb-mono">{activeService.orderDate}</dd></div>
                          </dl>
                        </div>

                        <div className="epb-detail-section">
                          <h5>Network &amp; Connections</h5>
                          <dl>
                            <div><dt>ECX Port</dt><dd className="epb-mono">{activeService.ecxPort}</dd></div>
                            <div><dt>Primary Master</dt><dd className="epb-mono">{activeService.primaryMaster}</dd></div>
                            <div><dt>Secondary Master</dt><dd className="epb-mono">{activeService.secondaryMaster}</dd></div>
                            <div><dt>Network Mask</dt><dd className="epb-mono">{activeService.networkMask}</dd></div>
                            <div><dt>VLAN ID</dt><dd className="epb-mono">{activeService.vlanId}</dd></div>
                          </dl>
                        </div>

                        <div className="epb-detail-section">
                          <h5>Pricing</h5>
                          <dl>
                            <div>
                              <dt>{activeService.protocol} {activeService.tier}</dt>
                              <dd><strong>${activeService.monthlyPrice}.00 / mo</strong></dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                      <div className="epb-drawer__foot">
                        <button
                          type="button"
                          className="epb-btn-outline"
                          onClick={() => openEdit(activeService)}
                        >
                          Edit Service
                        </button>
                        <button type="button" className="ptv-btn-primary" onClick={() => setDrawerMode(null)}>
                          Close
                        </button>
                      </div>
                    </div>
                  )}

                  {drawerMode === 'edit' && editDraft && (
                    <form onSubmit={handleSaveEdit} className="epb-drawer__inner">
                      <div className="epb-drawer__head">
                        <h4>Edit {editDraft.name}</h4>
                        <button type="button" onClick={() => setDrawerMode(null)} aria-label="Close">
                          ✕
                        </button>
                      </div>
                      <div className="epb-drawer__body">
                        <TopologyBanner
                          protocol={editDraft.protocol}
                          clientMetro={editDraft.clientLocation}
                          ecxPort={editDraft.ecxPort}
                          vlanId={editDraft.vlanId}
                          eptMetro={editDraft.eptLocation}
                          primaryIp={editDraft.primaryMaster}
                          secondaryIp={editDraft.secondaryMaster}
                        />

                        <label className="epb-field">
                          <span>Service Name</span>
                          <input
                            type="text"
                            value={editDraft.name}
                            onChange={(e) => setEditDraft({ ...editDraft, name: e.target.value })}
                            required
                          />
                        </label>

                        <div className="epb-field">
                          <span>Service Tier</span>
                          <div className="epb-radios">
                            {(['Standard', 'Enterprise'] as const).map((tier) => (
                              <label key={tier}>
                                <input
                                  type="radio"
                                  name="editTier"
                                  checked={editDraft.tier === tier}
                                  onChange={() => setEditDraft({ ...editDraft, tier })}
                                />
                                <span>{tier} ({tier === 'Enterprise' ? '$350/mo' : '$250/mo'})</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div className="epb-field-grid">
                          <label className="epb-field">
                            <span>Origin Location</span>
                            <select
                              className="epb-select epb-select--full"
                              value={editDraft.clientLocation}
                              onChange={(e) =>
                                setEditDraft({ ...editDraft, clientLocation: e.target.value })
                              }
                            >
                              <option value="Silicon Valley">Silicon Valley</option>
                              <option value="Ashburn">Ashburn</option>
                              <option value="New York">New York</option>
                            </select>
                          </label>
                          <label className="epb-field">
                            <span>EPT Destination</span>
                            <select
                              className="epb-select epb-select--full"
                              value={editDraft.eptLocation}
                              onChange={(e) => setEditDraft({ ...editDraft, eptLocation: e.target.value })}
                            >
                              <option value="Silicon Valley">Silicon Valley</option>
                              <option value="Ashburn">Ashburn</option>
                              <option value="New York">New York</option>
                            </select>
                          </label>
                        </div>

                        <div className="epb-field-grid">
                          <label className="epb-field">
                            <span>Primary Master IP</span>
                            <input
                              type="text"
                              value={editDraft.primaryMaster}
                              onChange={(e) => setEditDraft({ ...editDraft, primaryMaster: e.target.value })}
                            />
                          </label>
                          <label className="epb-field">
                            <span>VLAN ID</span>
                            <input
                              type="text"
                              value={editDraft.vlanId}
                              onChange={(e) => setEditDraft({ ...editDraft, vlanId: e.target.value })}
                            />
                          </label>
                        </div>
                      </div>
                      <div className="epb-drawer__foot">
                        <button type="button" className="epb-btn-ghost" onClick={() => setDrawerMode(null)}>
                          Cancel
                        </button>
                        <button type="submit" className="ptv-btn-primary">
                          Save Changes
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* ===================== TYPE-"DELETE"-TO-CONFIRM MODAL ===================== */}
            {deleteTargetIds.length > 0 && (
              <div className="em-modal-backdrop" onClick={() => setDeleteTargetIds([])}>
                <div
                  className="ptv-delete-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Confirm service deletion"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="ptv-delete-modal__head">
                    <h4>Delete {deleteTargetIds.length > 1 ? 'Services' : 'Service'}</h4>
                    <button type="button" onClick={() => setDeleteTargetIds([])} aria-label="Close">
                      ✕
                    </button>
                  </div>
                  <p className="ptv-delete-count">
                    <strong>{deleteTargetIds.length}</strong>{' '}
                    {deleteTargetIds.length === 1 ? 'service instance' : 'service instances'} selected
                  </p>
                  <p className="ptv-delete-copy">
                    Type <strong>Delete</strong> below to confirm you want to remove{' '}
                    {deleteTargetIds.length === 1 ? 'this instance' : 'these instances'}. Once deleted,
                    time synchronization on this port stops immediately.
                  </p>
                  <label className="epb-field">
                    <span>Type “Delete”</span>
                    <input
                      type="text"
                      placeholder="Delete"
                      value={deleteTyped}
                      onChange={(e) => setDeleteTyped(e.target.value)}
                    />
                  </label>
                  <div className="ptv-delete-modal__foot">
                    <button
                      type="button"
                      className="epb-btn-ghost"
                      onClick={() => setDeleteTargetIds([])}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="ptv-btn-danger"
                      disabled={deleteTyped.trim() !== 'Delete'}
                      onClick={confirmDelete}
                    >
                      Delete {deleteTargetIds.length > 1 ? 'Instances' : 'Instance'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <figcaption className="mdb-caption">
        <strong>Interactive Precision Time services &amp; provisioning console.</strong> Switch between{' '}
        <em>Card</em>, <em>List</em>, and multi-select <em>Table</em> views across Active and Deprovisioned
        services, inspect live client-to-grandmaster topology in the Details/Edit drawers, test type-to-confirm
        deletion, or step through the 3-step <em>+ New Service</em> wizard.
      </figcaption>
    </figure>
  );
};
