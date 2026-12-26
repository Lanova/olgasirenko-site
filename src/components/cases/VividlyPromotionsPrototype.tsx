import React, { useMemo, useState } from 'react';

type ViewMode = 'list' | 'columns' | 'calendar';
type SortKey = 'start_date' | 'spend' | 'trade_rate' | 'last_modified';
type PromoStatus =
  | 'Pending'
  | 'Submitted'
  | 'Approved'
  | 'Running'
  | 'Completed'
  | 'Declined'
  | 'Cancelled';

type ApprovalRoleFilter =
  | 'all'
  | 'need_my_approval'
  | 'approved_by_me'
  | 'waiting_on_others';

type DrawerTab = 'general' | 'lines' | 'analytics' | 'approval';

interface ApprovalTier {
  tier: number;
  role: 'Manager' | 'Director' | 'VP';
  approver: string;
  trigger: string;
  triggerMetric: string;
  triggerValue: string;
  state: 'approved' | 'pending_you' | 'waiting';
  isCurrentUser?: boolean;
  decidedAt?: string;
}

interface PromotionItem {
  id: string;
  name: string;
  customer: string;
  status: PromoStatus;
  spend: number;
  revenue: number;
  tradeRate: number;
  forecastLift: string;
  expectedRoi: string;
  lines: number;
  durationLine1: string;
  durationLine2: string;
  lastModified: string;
  startDay: number;
  endDay: number;
  starred?: boolean;
  tags: string[];
  tiers: ApprovalTier[];
}

const INITIAL_PROMOTIONS: PromotionItem[] = [
  {
    id: 'p-1',
    name: 'Q1 Endcap Reset — Kroger',
    customer: 'Kroger',
    status: 'Pending',
    spend: 14000,
    revenue: 40600,
    tradeRate: 34.5,
    forecastLift: '+42%',
    expectedRoi: '2.90×',
    lines: 2,
    durationLine1: 'Jan 1, 2025 –',
    durationLine2: 'Mar 10, 2025',
    lastModified: 'Apr 2, 2026',
    startDay: 1,
    endDay: 10,
    tags: ['Q1', 'Endcap'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Trade rate %',
        triggerValue: 'above 30%',
        state: 'waiting',
      },
    ],
  },
  {
    id: 'p-2',
    name: 'Q1 Seasonal Feature — Ahold Stop & Shop',
    customer: 'Ahold Stop & Shop',
    status: 'Submitted',
    spend: 188740,
    revenue: 698300,
    tradeRate: 27.0,
    forecastLift: '+157%',
    expectedRoi: '3.36×',
    lines: 2,
    durationLine1: 'Jan 1, 2025 –',
    durationLine2: 'Mar 12, 2025',
    lastModified: 'Apr 22, 2026',
    startDay: 1,
    endDay: 12,
    starred: true,
    tags: ['Seasonal', 'Feature'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'You (Manager)',
        trigger: 'Triggered by',
        triggerMetric: 'Trade rate %',
        triggerValue: 'below 30%',
        state: 'pending_you',
        isCurrentUser: true,
      },
      {
        tier: 2,
        role: 'Director',
        approver: 'R. Patel',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'waiting',
      },
      {
        tier: 3,
        role: 'VP',
        approver: 'J. Morales',
        trigger: 'Triggered by',
        triggerMetric: 'Duration',
        triggerValue: 'greater than 90 days',
        state: 'waiting',
      },
    ],
  },
  {
    id: 'p-3',
    name: 'Q1 Rollback Support — Meijer',
    customer: 'Meijer',
    status: 'Pending',
    spend: 187480,
    revenue: 731200,
    tradeRate: 25.6,
    forecastLift: '+118%',
    expectedRoi: '3.12×',
    lines: 2,
    durationLine1: 'Jan 1, 2025 –',
    durationLine2: 'Mar 14, 2025',
    lastModified: 'Apr 21, 2026',
    startDay: 2,
    endDay: 15,
    tags: ['Rollback'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'waiting',
      },
    ],
  },
  {
    id: 'p-4',
    name: 'Q1 Endcap Reset — Whole Foods',
    customer: 'Whole Foods',
    status: 'Submitted',
    spend: 186220,
    revenue: 763500,
    tradeRate: 24.4,
    forecastLift: '+131%',
    expectedRoi: '3.48×',
    lines: 2,
    durationLine1: 'Jan 1, 2025 –',
    durationLine2: 'Mar 16, 2025',
    lastModified: 'Apr 20, 2026',
    startDay: 3,
    endDay: 17,
    tags: ['Endcap'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'You (Manager)',
        trigger: 'Triggered by',
        triggerMetric: 'Trade rate %',
        triggerValue: 'below 30%',
        state: 'pending_you',
        isCurrentUser: true,
      },
      {
        tier: 2,
        role: 'Director',
        approver: 'R. Patel',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'waiting',
      },
      {
        tier: 3,
        role: 'VP',
        approver: 'J. Morales',
        trigger: 'Triggered by',
        triggerMetric: 'Duration',
        triggerValue: 'greater than 90 days',
        state: 'waiting',
      },
    ],
  },
  {
    id: 'p-5',
    name: 'Q1 Seasonal Feature — KeHE Distributors',
    customer: 'KeHE Distributors',
    status: 'Pending',
    spend: 184960,
    revenue: 795300,
    tradeRate: 23.3,
    forecastLift: '+96%',
    expectedRoi: '2.84×',
    lines: 2,
    durationLine1: 'Jan 1, 2025 –',
    durationLine2: 'Mar 18, 2025',
    lastModified: 'Apr 19, 2026',
    startDay: 11,
    endDay: 29,
    tags: ['Distributor'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'waiting',
      },
    ],
  },
  {
    id: 'p-6',
    name: 'Q3 Everyday Value — Whole Foods',
    customer: 'Whole Foods',
    status: 'Submitted',
    spend: 101370,
    revenue: 364900,
    tradeRate: 27.8,
    forecastLift: '+84%',
    expectedRoi: '2.95×',
    lines: 2,
    durationLine1: 'Jan 11, 2025 –',
    durationLine2: 'Mar 20, 2025',
    lastModified: 'Apr 12, 2026',
    startDay: 5,
    endDay: 21,
    tags: ['EDLP'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Trade rate %',
        triggerValue: 'below 30%',
        state: 'approved',
        decidedAt: 'Apr 10, 2026',
      },
      {
        tier: 2,
        role: 'Director',
        approver: 'You (Director)',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'pending_you',
        isCurrentUser: true,
      },
      {
        tier: 3,
        role: 'VP',
        approver: 'J. Morales',
        trigger: 'Triggered by',
        triggerMetric: 'Duration',
        triggerValue: 'greater than 90 days',
        state: 'waiting',
      },
    ],
  },
  {
    id: 'p-7',
    name: 'Q3 Aisle Takeover — Kroger',
    customer: 'Kroger',
    status: 'Submitted',
    spend: 98850,
    revenue: 395400,
    tradeRate: 25.0,
    forecastLift: '+112%',
    expectedRoi: '3.21×',
    lines: 2,
    durationLine1: 'Jan 11, 2025 –',
    durationLine2: 'Mar 24, 2025',
    lastModified: 'Apr 10, 2026',
    startDay: 4,
    endDay: 23,
    tags: ['Display'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Trade rate %',
        triggerValue: 'below 30%',
        state: 'approved',
        decidedAt: 'Apr 9, 2026',
      },
      {
        tier: 2,
        role: 'Director',
        approver: 'You (Director)',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'pending_you',
        isCurrentUser: true,
      },
      {
        tier: 3,
        role: 'VP',
        approver: 'J. Morales',
        trigger: 'Triggered by',
        triggerMetric: 'Duration',
        triggerValue: 'greater than 90 days',
        state: 'waiting',
      },
    ],
  },
  {
    id: 'p-8',
    name: 'Q3 Display Bundle — Meijer',
    customer: 'Meijer',
    status: 'Submitted',
    spend: 96330,
    revenue: 423900,
    tradeRate: 22.7,
    forecastLift: '+91%',
    expectedRoi: '3.40×',
    lines: 2,
    durationLine1: 'Jan 11, 2025 –',
    durationLine2: 'Mar 10, 2025',
    lastModified: 'Apr 8, 2026',
    startDay: 8,
    endDay: 24,
    tags: ['Bundle'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Trade rate %',
        triggerValue: 'below 30%',
        state: 'approved',
        decidedAt: 'Apr 7, 2026',
      },
      {
        tier: 2,
        role: 'Director',
        approver: 'You (Director)',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'approved',
        isCurrentUser: true,
        decidedAt: 'Apr 8, 2026',
      },
      {
        tier: 3,
        role: 'VP',
        approver: 'J. Morales',
        trigger: 'Triggered by',
        triggerMetric: 'Duration',
        triggerValue: 'greater than 90 days',
        state: 'waiting',
      },
    ],
  },
  {
    id: 'p-9',
    name: 'Q3 Basket Builder — Costco',
    customer: 'Costco',
    status: 'Approved',
    spend: 83000,
    revenue: 332000,
    tradeRate: 25.0,
    forecastLift: '+104%',
    expectedRoi: '3.55×',
    lines: 3,
    durationLine1: 'Feb 1, 2025 –',
    durationLine2: 'Mar 28, 2025',
    lastModified: 'Apr 5, 2026',
    startDay: 1,
    endDay: 12,
    tags: ['Club'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'approved',
        decidedAt: 'Apr 3, 2026',
      },
      {
        tier: 2,
        role: 'Director',
        approver: 'You (Director)',
        trigger: 'Triggered by',
        triggerMetric: 'Trade rate %',
        triggerValue: 'below 30%',
        state: 'approved',
        isCurrentUser: true,
        decidedAt: 'Apr 5, 2026',
      },
    ],
  },
  {
    id: 'p-10',
    name: 'Q2 Seasonal Feature — Albertsons',
    customer: 'Albertsons',
    status: 'Running',
    spend: 71000,
    revenue: 294500,
    tradeRate: 24.1,
    forecastLift: '+76%',
    expectedRoi: '3.10×',
    lines: 2,
    durationLine1: 'Feb 2, 2025 –',
    durationLine2: 'Apr 11, 2025',
    lastModified: 'Apr 3, 2026',
    startDay: 1,
    endDay: 22,
    tags: ['Seasonal'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'approved',
        decidedAt: 'Mar 24, 2026',
      },
    ],
  },
  {
    id: 'p-11',
    name: 'Q1 Multi-Pack Push — Publix',
    customer: 'Publix',
    status: 'Completed',
    spend: 133000,
    revenue: 512000,
    tradeRate: 26.0,
    forecastLift: '+129%',
    expectedRoi: '3.62×',
    lines: 3,
    durationLine1: 'Jan 4, 2025 –',
    durationLine2: 'Feb 20, 2025',
    lastModified: 'Mar 28, 2026',
    startDay: 1,
    endDay: 11,
    tags: ['Multi-Pack'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Spend rate',
        triggerValue: 'at or above $20,000',
        state: 'approved',
        decidedAt: 'Dec 18, 2025',
      },
    ],
  },
  {
    id: 'p-12',
    name: 'Q2 Deep TPR — Giant Eagle',
    customer: 'Giant Eagle',
    status: 'Declined',
    spend: 54000,
    revenue: 142000,
    tradeRate: 38.0,
    forecastLift: '+38%',
    expectedRoi: '1.65×',
    lines: 2,
    durationLine1: 'Mar 1, 2025 –',
    durationLine2: 'Mar 31, 2025',
    lastModified: 'Mar 22, 2026',
    startDay: 14,
    endDay: 26,
    tags: ['TPR'],
    tiers: [
      {
        tier: 1,
        role: 'Manager',
        approver: 'M. Ortiz',
        trigger: 'Triggered by',
        triggerMetric: 'Trade rate %',
        triggerValue: 'above 35%',
        state: 'waiting',
      },
    ],
  },
];

const ALL_STATUSES: PromoStatus[] = [
  'Pending',
  'Submitted',
  'Approved',
  'Running',
  'Completed',
  'Declined',
  'Cancelled',
];

const BOARD_COLUMNS: PromoStatus[] = [
  'Pending',
  'Submitted',
  'Approved',
  'Running',
  'Completed',
];

const RECENT_SEARCHES = [
  'Kroger',
  'Whole Foods',
  'Endcap Reset',
  'Seasonal Feature',
];

const FILTER_FIELDS = [
  { id: 'status', label: 'Status', active: true },
  { id: 'customer', label: 'Customer', active: true },
  { id: 'product', label: 'Product', active: false },
  { id: 'productGroup', label: 'Product Group', active: true },
  { id: 'fundType', label: 'Fund Type', active: false },
  { id: 'promoType', label: 'Promotion Type', active: true },
  { id: 'eventDate', label: 'Event Date', active: true },
  { id: 'duration', label: 'Duration', active: false },
];

function deriveApprovalFlags(promo: PromotionItem) {
  if (promo.status !== 'Submitted') {
    return {
      needsMyApproval: false,
      approvedByMe: false,
      waitingOnOthers: false,
      tag: null as string | null,
      tagTone: 'neutral' as 'amber' | 'neutral',
      approvedCount: promo.tiers.filter((t) => t.state === 'approved').length,
      currentTier: promo.tiers.length,
      totalTiers: promo.tiers.length,
    };
  }
  const myTier = promo.tiers.find((t) => t.isCurrentUser);
  const needsMyApproval = myTier?.state === 'pending_you';
  const approvedByMe = myTier?.state === 'approved';
  const approvedCount = promo.tiers.filter((t) => t.state === 'approved').length;
  const activeTierNum = Math.min(promo.tiers.length, approvedCount + 1);

  if (needsMyApproval) {
    return {
      needsMyApproval: true,
      approvedByMe: false,
      waitingOnOthers: false,
      tag: 'Needs your approval',
      tagTone: 'amber' as const,
      approvedCount,
      currentTier: activeTierNum,
      totalTiers: promo.tiers.length,
    };
  }
  if (approvedByMe) {
    return {
      needsMyApproval: false,
      approvedByMe: true,
      waitingOnOthers: false,
      tag: 'Awaiting next tier',
      tagTone: 'neutral' as const,
      approvedCount,
      currentTier: activeTierNum,
      totalTiers: promo.tiers.length,
    };
  }
  return {
    needsMyApproval: false,
    approvedByMe: false,
    waitingOnOthers: true,
    tag: 'Awaiting prior tier',
    tagTone: 'neutral' as const,
    approvedCount,
    currentTier: activeTierNum,
    totalTiers: promo.tiers.length,
  };
}

function formatCurrency(n: number): string {
  return `$${n.toLocaleString('en-US')}`;
}

function formatCompactMoney(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  return `$${Math.round(n / 1000)}k`;
}

function statusToneClass(status: PromoStatus): string {
  switch (status) {
    case 'Submitted':
      return 'is-submitted';
    case 'Approved':
      return 'is-approved';
    case 'Running':
      return 'is-running';
    case 'Completed':
      return 'is-completed';
    case 'Declined':
      return 'is-declined';
    case 'Cancelled':
      return 'is-cancelled';
    default:
      return 'is-pending';
  }
}

export const VividlyPromotionsPrototype: React.FC = () => {
  const [promos, setPromos] = useState<PromotionItem[]>(INITIAL_PROMOTIONS);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortBy, setSortBy] = useState<SortKey>('start_date');

  const [roleFilter, setRoleFilter] = useState<ApprovalRoleFilter>('all');
  const [selectedStatuses, setSelectedStatuses] = useState<PromoStatus[]>([
    'Pending',
    'Submitted',
    'Approved',
    'Running',
    'Completed',
  ]);
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);
  const [customerSearch, setCustomerSearch] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState<boolean>(false);

  const [openMenu, setOpenMenu] = useState<
    null | 'filter' | 'status' | 'customer' | 'more'
  >(null);
  const [hoveredTierRowId, setHoveredTierRowId] = useState<string | null>(null);
  const [showDisabledRuleTip, setShowDisabledRuleTip] = useState<boolean>(false);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [confirmBulkAction, setConfirmBulkAction] = useState<
    'Declined' | 'Cancelled' | null
  >(null);
  const [drawerPromoId, setDrawerPromoId] = useState<string | null>(null);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('approval');
  const [toast, setToast] = useState<string>('');

  const allCustomers = useMemo(
    () => Array.from(new Set(promos.map((p) => p.customer))).sort(),
    [promos]
  );

  const counts = useMemo(() => {
    let needMe = 0;
    let approvedByMe = 0;
    let waitingOthers = 0;
    promos.forEach((p) => {
      const f = deriveApprovalFlags(p);
      if (f.needsMyApproval) needMe += 1;
      if (f.approvedByMe) approvedByMe += 1;
      if (f.waitingOnOthers) waitingOthers += 1;
    });
    return { needMe, approvedByMe, waitingOthers };
  }, [promos]);

  const filteredPromos = useMemo(() => {
    const list = promos.filter((p) => {
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.customer.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (
        selectedCustomers.length > 0 &&
        !selectedCustomers.includes(p.customer)
      ) {
        return false;
      }
      if (
        viewMode === 'columns' &&
        (p.status === 'Declined' || p.status === 'Cancelled')
      ) {
        return false;
      }
      if (!selectedStatuses.includes(p.status)) {
        return false;
      }
      const flags = deriveApprovalFlags(p);
      if (roleFilter === 'need_my_approval' && !flags.needsMyApproval) {
        return false;
      }
      if (roleFilter === 'approved_by_me' && !flags.approvedByMe) {
        return false;
      }
      if (roleFilter === 'waiting_on_others' && !flags.waitingOnOthers) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'spend') return b.spend - a.spend;
      if (sortBy === 'trade_rate') return b.tradeRate - a.tradeRate;
      if (sortBy === 'last_modified') return b.lastModified.localeCompare(a.lastModified);
      return a.startDay - b.startDay;
    });
  }, [promos, search, selectedCustomers, selectedStatuses, roleFilter, viewMode, sortBy]);

  const kpis = useMemo(() => {
    const totalSpend = filteredPromos.reduce((sum, p) => sum + p.spend, 0);
    const runningToday = filteredPromos.filter((p) => p.status === 'Running').length;
    const awaiting = filteredPromos.filter((p) => p.status === 'Submitted').length;
    return { inView: filteredPromos.length, totalSpend, runningToday, awaiting };
  }, [filteredPromos]);

  const selectedPromos = useMemo(
    () => promos.filter((p) => selectedIds.includes(p.id)),
    [promos, selectedIds]
  );

  const bulkEligibility = useMemo(() => {
    const approvable = selectedPromos.filter(
      (p) => deriveApprovalFlags(p).needsMyApproval
    ).length;
    const submittable = selectedPromos.filter((p) => p.status === 'Pending').length;
    const toPending = selectedPromos.filter((p) => p.status === 'Submitted').length;
    const runnable = selectedPromos.filter((p) => p.status === 'Approved').length;
    const completable = selectedPromos.filter((p) => p.status === 'Running').length;
    const declinable = selectedPromos.filter((p) => p.status === 'Submitted').length;
    const cancellable = selectedPromos.filter(
      (p) => p.status !== 'Cancelled' && p.status !== 'Completed'
    ).length;
    return {
      approvable,
      submittable,
      toPending,
      runnable,
      completable,
      declinable,
      cancellable,
    };
  }, [selectedPromos]);

  const drawerPromo = useMemo(
    () => promos.find((p) => p.id === drawerPromoId) ?? null,
    [promos, drawerPromoId]
  );

  const calendarGroups = useMemo(() => {
    const map = new Map<string, PromotionItem[]>();
    filteredPromos.forEach((p) => {
      const list = map.get(p.customer) ?? [];
      list.push(p);
      map.set(p.customer, list);
    });
    return Array.from(map.entries());
  }, [filteredPromos]);

  const toggleNeedMyApproval = () => {
    if (roleFilter === 'need_my_approval') {
      setRoleFilter('all');
      setSelectedStatuses([
        'Pending',
        'Submitted',
        'Approved',
        'Running',
        'Completed',
      ]);
    } else {
      setRoleFilter('need_my_approval');
      setSelectedStatuses(['Submitted']);
    }
    setOpenMenu(null);
  };

  const selectRoleFilter = (next: ApprovalRoleFilter) => {
    setRoleFilter(next);
    if (next !== 'all') {
      setSelectedStatuses(['Submitted']);
    }
    setOpenMenu(null);
  };

  const toggleStatusCheck = (status: PromoStatus) => {
    if (
      viewMode === 'columns' &&
      (status === 'Declined' || status === 'Cancelled')
    ) {
      return;
    }
    setRoleFilter('all');
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const toggleCustomerCheck = (cust: string) => {
    setSelectedCustomers((prev) =>
      prev.includes(cust) ? prev.filter((c) => c !== cust) : [...prev, cust]
    );
  };

  const toggleStar = (id: string) => {
    setPromos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, starred: !p.starred } : p))
    );
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setConfirmBulkAction(null);
    setOpenMenu(null);
  };

  const toggleSelectAllVisible = () => {
    if (selectedIds.length === filteredPromos.length && filteredPromos.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredPromos.map((p) => p.id));
    }
    setConfirmBulkAction(null);
  };

  const approvePromotion = (promoId: string) => {
    let feedback = '';
    setPromos((prev) =>
      prev.map((p) => {
        if (p.id !== promoId) return p;
        const nextTiers = p.tiers.map((t) =>
          t.isCurrentUser && t.state === 'pending_you'
            ? { ...t, state: 'approved' as const, decidedAt: 'Just now' }
            : t
        );
        const stillPending = nextTiers.find((t) => t.state !== 'approved');
        if (!stillPending) {
          feedback = `Fully approved — ${p.name} moved to Approved.`;
          return { ...p, status: 'Approved', tiers: nextTiers };
        }
        const myTier = nextTiers.find((t) => t.isCurrentUser);
        feedback = `Approved at Tier ${myTier?.tier ?? 1} — waiting on ${stillPending.role}. Stays in Submitted until every tier signs off.`;
        return { ...p, status: 'Submitted', tiers: nextTiers };
      })
    );
    if (feedback) setToast(feedback);
  };

  const declinePromotion = (promoId: string) => {
    const target = promos.find((p) => p.id === promoId);
    setPromos((prev) =>
      prev.map((p) => (p.id === promoId ? { ...p, status: 'Declined' } : p))
    );
    setDrawerPromoId(null);
    if (target) {
      setToast(`Declined ${target.name}. Available under Status → Declined in List view.`);
    }
  };

  const handleBulkApprove = () => {
    let approvedCount = 0;
    let movedToApproved = 0;
    const totalSel = selectedIds.length;
    setPromos((prev) =>
      prev.map((p) => {
        if (!selectedIds.includes(p.id)) return p;
        const flags = deriveApprovalFlags(p);
        if (!flags.needsMyApproval) return p;
        approvedCount += 1;
        const nextTiers = p.tiers.map((t) =>
          t.isCurrentUser && t.state === 'pending_you'
            ? { ...t, state: 'approved' as const, decidedAt: 'Just now' }
            : t
        );
        const allDone = nextTiers.every((t) => t.state === 'approved');
        if (allDone) {
          movedToApproved += 1;
          return { ...p, status: 'Approved', tiers: nextTiers };
        }
        return { ...p, status: 'Submitted', tiers: nextTiers };
      })
    );
    setSelectedIds([]);
    setOpenMenu(null);
    if (approvedCount === 0) {
      setToast('No selected promotions were awaiting your approval tier.');
    } else {
      const skipped = totalSel - approvedCount;
      setToast(
        `Approved ${approvedCount} of ${totalSel}${
          skipped > 0 ? ` (${skipped} skipped)` : ''
        } · ${movedToApproved} moved to Approved, ${
          approvedCount - movedToApproved
        } staying in Submitted awaiting next tier.`
      );
    }
  };

  const handleBulkSubmit = () => {
    let submittedCount = 0;
    const totalSel = selectedIds.length;
    setPromos((prev) =>
      prev.map((p) => {
        if (!selectedIds.includes(p.id) || p.status !== 'Pending') return p;
        submittedCount += 1;
        const nextTiers = p.tiers.map((t, i) =>
          i === 0 ? { ...t, state: 'pending_you' as const, isCurrentUser: true } : t
        );
        return { ...p, status: 'Submitted', tiers: nextTiers };
      })
    );
    setSelectedIds([]);
    setOpenMenu(null);
    const skipped = totalSel - submittedCount;
    setToast(
      `Submitted ${submittedCount} of ${totalSel}${
        skipped > 0 ? ` · ${skipped} skipped (not Pending)` : ''
      }.`
    );
  };

  const handleBulkRun = () => {
    let runCount = 0;
    setPromos((prev) =>
      prev.map((p) => {
        if (!selectedIds.includes(p.id) || p.status !== 'Approved') return p;
        runCount += 1;
        return { ...p, status: 'Running' };
      })
    );
    setSelectedIds([]);
    setOpenMenu(null);
    setToast(`Moved ${runCount} approved promotion${runCount === 1 ? '' : 's'} to Running.`);
  };

  const handleBulkToPending = () => {
    let count = 0;
    setPromos((prev) =>
      prev.map((p) => {
        if (!selectedIds.includes(p.id) || p.status !== 'Submitted') return p;
        count += 1;
        return {
          ...p,
          status: 'Pending',
          tiers: p.tiers.map((t) => ({ ...t, state: 'waiting' as const })),
        };
      })
    );
    setSelectedIds([]);
    setOpenMenu(null);
    setToast(`Moved ${count} promotion${count === 1 ? '' : 's'} back to Pending and cleared prior approvals.`);
  };

  const handleBulkDestructiveConfirm = () => {
    if (!confirmBulkAction) return;
    const nextStatus = confirmBulkAction;
    const count = selectedIds.length;
    setPromos((prev) =>
      prev.map((p) =>
        selectedIds.includes(p.id) ? { ...p, status: nextStatus } : p
      )
    );
    setSelectedIds([]);
    setConfirmBulkAction(null);
    setOpenMenu(null);
    setToast(
      `${nextStatus} ${count} promotion${count === 1 ? '' : 's'}. Switch to List view → Status to inspect.`
    );
  };

  const handleReset = () => {
    setPromos(INITIAL_PROMOTIONS);
    setViewMode('list');
    setSortBy('start_date');
    setRoleFilter('all');
    setSelectedStatuses([
      'Pending',
      'Submitted',
      'Approved',
      'Running',
      'Completed',
    ]);
    setSelectedCustomers([]);
    setSearch('');
    setOpenMenu(null);
    setDrawerPromoId(null);
    setSelectedIds([]);
    setConfirmBulkAction(null);
    setToast('');
  };

  const openDrawer = (id: string) => {
    setDrawerPromoId(id);
    setDrawerTab('approval');
    setOpenMenu(null);
  };

  return (
    <div
      className="vpp-shell"
      aria-label="Interactive Vividly Promotions workspace prototype"
    >
      {/* Prism Application Frame */}
      <div className="vpp-prism-frame">
        {/* Top Global Bar */}
        <div className="vpp-prism-top">
          <div className="vpp-prism-top__left">
            <span className="vpp-prism-menu-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2.5 4h11M2.5 8h11M2.5 12h11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="vup-brand-bars" aria-hidden="true">
              <i style={{ background: '#F59E0B' }} />
              <i style={{ background: '#EF4444' }} />
              <i style={{ background: '#10B981' }} />
              <i style={{ background: '#3B82F6' }} />
              <i style={{ background: '#6366F1' }} />
            </span>
            <span className="vpp-prism-org">
              Solstice Foods — North America
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M3 4.5L6 7.5L9 4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>

          <div className="vpp-prism-top__right">
            <button
              type="button"
              className="vpp-prism-reset"
              onClick={handleReset}
            >
              Reset demo
            </button>
            <span className="vpp-prism-help" aria-hidden="true">
              ?
            </span>
            <span className="vpp-prism-avatar" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="5.5" r="2.75" stroke="currentColor" strokeWidth="1.4" />
                <path
                  d="M3.2 13.4c.8-2.2 2.5-3.4 4.8-3.4s4 1.2 4.8 3.4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>
        </div>
        <div className="vup-accent-line" aria-hidden="true" />

        {/* Body: Dark Left Rail + Main Workspace */}
        <div className="vpp-prism-body">
          <aside className="vpp-prism-rail" aria-hidden="true">
            <div className="vpp-rail-btn">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="3" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                <rect x="11" y="3" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                <rect x="3" y="11" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                <rect x="11" y="11" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <span>Overview</span>
            </div>
            <div className="vpp-rail-btn">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="4" width="14" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M3 8h14M8 8v8" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <span>Business</span>
            </div>
            <div className="vpp-rail-btn is-active">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10.8 3.2l6 6a1.4 1.4 0 010 2l-4.6 4.6a1.4 1.4 0 01-2 0l-6-6V4.6A1.4 1.4 0 015.6 3.2h5.2z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" />
              </svg>
              <span>Promotions</span>
            </div>
            <div className="vpp-rail-btn">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.4" />
                <path
                  d="M10 3v2M10 15v2M3 10h2M15 10h2M5 5l1.4 1.4M13.6 13.6L15 15M15 5l-1.4 1.4M6.4 13.6L5 15"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <span>Manage</span>
            </div>
            <div className="vpp-rail-btn">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 15V9M8.5 15V5M13 15v-4M17 15V7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span>Insights</span>
            </div>
          </aside>

          {/* Main Workspace Canvas */}
          <div className="vpp-prism-main">
            {/* Page Title + View / Rows + Right Primary Actions */}
            <div className="vpp-prism-subhead">
              <div className="vpp-prism-subhead__left">
                <strong className="vpp-prism-title">Promotions</strong>

                <label className="vpp-prism-dd-wrap">
                  <span className="vpp-prism-dd-lbl">View:</span>
                  <select
                    className="vpp-prism-dd"
                    value={viewMode}
                    onChange={(e) => {
                      const next = e.target.value as ViewMode;
                      setViewMode(next);
                      setOpenMenu(null);
                    }}
                    aria-label="Workspace view"
                  >
                    <option value="list">List</option>
                    <option value="columns">Columns</option>
                    <option value="calendar">Calendar</option>
                  </select>
                </label>

                {viewMode !== 'list' && (
                  <button
                    type="button"
                    className={`vpp-prism-dd vpp-prism-dd--btn${
                      roleFilter === 'need_my_approval' ? ' is-active' : ''
                    }`}
                    onClick={toggleNeedMyApproval}
                  >
                    {roleFilter === 'need_my_approval'
                      ? 'My Approvals ▾'
                      : 'My Promotions ▾'}
                  </button>
                )}
              </div>

              <div className="vpp-prism-subhead__right">
                {viewMode === 'calendar' && (
                  <span className="vpp-prism-ai-chip" aria-hidden="true">
                    ✦ AI insights
                  </span>
                )}
                <button
                  type="button"
                  className="vpp-prism-add"
                  onClick={() =>
                    setToast(
                      'New promotions start in Pending and enter the approval chain once submitted.'
                    )
                  }
                >
                  + Add
                </button>
                <span className="vpp-prism-link" aria-hidden="true">
                  ↑ Upload
                </span>
                <span className="vpp-prism-link" aria-hidden="true">
                  ↑ Download
                </span>
              </div>
            </div>

            {/* Search & Split-Pill Filter Bar OR Contextual Bulk Action Bar */}
            {selectedIds.length > 0 ? (
              <div
                className="vpp-prism-bulk"
                role="region"
                aria-label="Bulk promotion actions"
              >
                <div className="vpp-prism-bulk__left">
                  <input
                    type="checkbox"
                    checked={
                      selectedIds.length === filteredPromos.length &&
                      filteredPromos.length > 0
                    }
                    onChange={toggleSelectAllVisible}
                    aria-label="Select all visible promotions"
                  />
                  <strong className="vh-tabular">
                    {selectedIds.length} selected
                  </strong>
                  <button
                    type="button"
                    className="vpp-prism-inline-link"
                    onClick={() => setSelectedIds(filteredPromos.map((p) => p.id))}
                  >
                    Select all {filteredPromos.length} promotions
                  </button>
                </div>

                <div className="vpp-prism-bulk__actions">
                  <button
                    type="button"
                    className="vpp-prism-bulk-btn is-primary"
                    disabled={bulkEligibility.approvable === 0}
                    onClick={handleBulkApprove}
                  >
                    Approve {bulkEligibility.approvable}
                  </button>
                  <button
                    type="button"
                    className="vpp-prism-bulk-btn"
                    disabled={bulkEligibility.submittable === 0}
                    onClick={handleBulkSubmit}
                  >
                    Submit {bulkEligibility.submittable}
                  </button>

                  <div className="vpp-popover-anchor">
                    <button
                      type="button"
                      className={`vpp-prism-bulk-btn${
                        openMenu === 'more' ? ' is-open' : ''
                      }`}
                      onClick={() => {
                        setOpenMenu((m) => (m === 'more' ? null : 'more'));
                        setShowDisabledRuleTip(false);
                      }}
                    >
                      More ▾
                    </button>

                    {openMenu === 'more' && (
                      <div className="vpp-more-popover" role="menu">
                        <button
                          type="button"
                          className="vpp-more-opt"
                          disabled={bulkEligibility.toPending === 0}
                          onClick={handleBulkToPending}
                        >
                          <span>Move to Pending</span>
                          <b className="vh-tabular">{bulkEligibility.toPending}</b>
                        </button>
                        <div
                          className="vpp-more-opt-wrap"
                          onMouseEnter={() => {
                            if (bulkEligibility.runnable === 0) {
                              setShowDisabledRuleTip(true);
                            }
                          }}
                          onMouseLeave={() => setShowDisabledRuleTip(false)}
                        >
                          <button
                            type="button"
                            className={`vpp-more-opt${
                              bulkEligibility.runnable === 0 ? ' is-disabled' : ''
                            }`}
                            onClick={() => {
                              if (bulkEligibility.runnable === 0) {
                                setShowDisabledRuleTip((s) => !s);
                              } else {
                                handleBulkRun();
                              }
                            }}
                          >
                            <span>Run</span>
                            <b className="vh-tabular">{bulkEligibility.runnable}</b>
                          </button>

                          {showDisabledRuleTip && bulkEligibility.runnable === 0 && (
                            <div className="vpp-dark-rule-tip" role="tooltip">
                              <strong>Only Approved promotions can run.</strong>
                              <p>
                                Approve Submitted ones first. Statuses move forward
                                one step at a time.
                              </p>
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          className={`vpp-more-opt${
                            bulkEligibility.completable === 0 ? ' is-disabled' : ''
                          }`}
                          disabled={bulkEligibility.completable === 0}
                        >
                          <span>Complete</span>
                          <b className="vh-tabular">{bulkEligibility.completable}</b>
                        </button>
                        <div className="vpp-more-divider" />
                        <button
                          type="button"
                          className="vpp-more-opt is-danger"
                          disabled={bulkEligibility.declinable === 0}
                          onClick={() => {
                            setConfirmBulkAction('Declined');
                            setOpenMenu(null);
                          }}
                        >
                          <span>Decline</span>
                          <b className="vh-tabular">{bulkEligibility.declinable}</b>
                        </button>
                        <button
                          type="button"
                          className="vpp-more-opt is-danger"
                          disabled={bulkEligibility.cancellable === 0}
                          onClick={() => {
                            setConfirmBulkAction('Cancelled');
                            setOpenMenu(null);
                          }}
                        >
                          <span>Cancel</span>
                          <b className="vh-tabular">{bulkEligibility.cancellable}</b>
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    className="vpp-prism-bulk-btn"
                    onClick={() =>
                      setToast(
                        `Tag modal ready for ${selectedIds.length} promotions (Add / Remove or Find & replace).`
                      )
                    }
                  >
                    Tag
                  </button>
                  <button
                    type="button"
                    className="vpp-prism-inline-link"
                    onClick={() => {
                      setSelectedIds([]);
                      setConfirmBulkAction(null);
                      setOpenMenu(null);
                    }}
                  >
                    Clear
                  </button>
                </div>
              </div>
            ) : (
              <div className="vpp-prism-toolbar">
                <div className="vpp-prism-toolbar__left">
                  {/* Search Pill + Recent Searches */}
                  <div className="vpp-popover-anchor">
                    <div
                      className={`vpp-prism-search${
                        searchFocused ? ' is-focused' : ''
                      }`}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="7"
                          cy="7"
                          r="4.75"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                        <path
                          d="M10.7 10.7L14 14"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </svg>
                      <input
                        type="search"
                        value={search}
                        onFocus={() => {
                          setSearchFocused(true);
                          setOpenMenu(null);
                        }}
                        onBlur={() =>
                          window.setTimeout(() => setSearchFocused(false), 160)
                        }
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search"
                        aria-label="Search promotions"
                      />
                    </div>

                    {searchFocused && !search.trim() && (
                      <div className="vpp-recents-pop">
                        <div className="vpp-recents-pop__head">
                          <span>RECENT SEARCHES</span>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setSearchFocused(false)}
                          >
                            Clear all
                          </button>
                        </div>
                        {RECENT_SEARCHES.map((term) => (
                          <button
                            key={term}
                            type="button"
                            className="vpp-recents-opt"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setSearch(term);
                              setSearchFocused(false);
                            }}
                          >
                            <span aria-hidden="true">◷</span>
                            <span>{term}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Filter Button + Add Filter Menu */}
                  <div className="vpp-popover-anchor">
                    <button
                      type="button"
                      className={`vpp-prism-filter-btn${
                        openMenu === 'filter' ? ' is-open' : ''
                      }`}
                      onClick={() =>
                        setOpenMenu((m) => (m === 'filter' ? null : 'filter'))
                      }
                    >
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M2.5 3.5h11l-4.2 5v4l-2.6 1.2V8.5l-4.2-5z"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Filter</span>
                      <span className="vpp-filter-chev" aria-hidden="true">
                        ‹
                      </span>
                    </button>

                    {openMenu === 'filter' && (
                      <div className="vpp-add-filter-pop">
                        {FILTER_FIELDS.map((f) => (
                          <div
                            key={f.id}
                            className={`vpp-add-filter-row${
                              f.active ? ' is-checked' : ''
                            }`}
                          >
                            <span className="vpp-add-filter-box" aria-hidden="true">
                              {f.active ? '✓' : ''}
                            </span>
                            <span>{f.label}</span>
                          </div>
                        ))}
                        <div className="vpp-add-filter-foot">
                          <button
                            type="button"
                            className="vpp-prism-inline-link"
                            onClick={() => {
                              setRoleFilter('all');
                              setSelectedCustomers([]);
                              setSelectedStatuses([
                                'Pending',
                                'Submitted',
                                'Approved',
                                'Running',
                                'Completed',
                              ]);
                              setOpenMenu(null);
                            }}
                          >
                            Reset
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Split-Pill Status Chip */}
                  <div className="vpp-popover-anchor">
                    <div
                      className={`vpp-split-pill${
                        openMenu === 'status' || roleFilter !== 'all'
                          ? ' is-active'
                          : ''
                      }`}
                    >
                      <button
                        type="button"
                        className="vpp-split-pill__main"
                        aria-expanded={openMenu === 'status'}
                        onClick={() =>
                          setOpenMenu((m) => (m === 'status' ? null : 'status'))
                        }
                      >
                        <span>
                          Status
                          {roleFilter === 'need_my_approval'
                            ? ': Need my approval'
                            : roleFilter === 'approved_by_me'
                              ? ': Approved by me'
                              : roleFilter === 'waiting_on_others'
                                ? ': Waiting on others'
                                : selectedStatuses.length < 5
                                  ? `: ${selectedStatuses.length}`
                                  : ''}
                        </span>
                        <span className="vpp-chev" aria-hidden="true">
                          ▾
                        </span>
                      </button>
                      <button
                        type="button"
                        className="vpp-split-pill__x"
                        aria-label="Reset status filter"
                        onClick={() => {
                          setRoleFilter('all');
                          setSelectedStatuses([
                            'Pending',
                            'Submitted',
                            'Approved',
                            'Running',
                            'Completed',
                          ]);
                        }}
                      >
                        ×
                      </button>
                    </div>

                    {openMenu === 'status' && (
                      <div
                        className="vpp-status-popover"
                        role="region"
                        aria-label="Status and approval role filter"
                      >
                        <div className="vpp-role-list">
                          <button
                            type="button"
                            className={`vpp-role-opt vpp-role-opt--pinned${
                              roleFilter === 'need_my_approval' ? ' is-active' : ''
                            }`}
                            onClick={() => selectRoleFilter('need_my_approval')}
                          >
                            <div>
                              <strong>Need my approval</strong>
                              <span>Waiting on you specifically</span>
                            </div>
                            <span className="vpp-role-count vh-tabular">
                              {counts.needMe}
                            </span>
                          </button>

                          <button
                            type="button"
                            className={`vpp-role-opt${
                              roleFilter === 'approved_by_me' ? ' is-active' : ''
                            }`}
                            onClick={() => selectRoleFilter('approved_by_me')}
                          >
                            <div>
                              <strong>Approved by me</strong>
                              <span>My past approvals, still in review</span>
                            </div>
                            <span className="vpp-role-count vh-tabular">
                              {counts.approvedByMe}
                            </span>
                          </button>

                          <button
                            type="button"
                            className={`vpp-role-opt${
                              roleFilter === 'waiting_on_others' ? ' is-active' : ''
                            }`}
                            onClick={() => selectRoleFilter('waiting_on_others')}
                          >
                            <div>
                              <strong>Waiting on others</strong>
                              <span>Pending another approver</span>
                            </div>
                            <span className="vpp-role-count vh-tabular">
                              {counts.waitingOthers}
                            </span>
                          </button>
                        </div>

                        <div className="vpp-status-checks">
                          <label className="vpp-status-check vpp-status-check--all">
                            <input
                              type="checkbox"
                              checked={selectedStatuses.length === ALL_STATUSES.length}
                              onChange={() => {
                                setRoleFilter('all');
                                setSelectedStatuses(
                                  selectedStatuses.length === ALL_STATUSES.length
                                    ? ['Submitted']
                                    : [...ALL_STATUSES]
                                );
                              }}
                            />
                            <strong>Select all</strong>
                          </label>
                          {ALL_STATUSES.map((st) => {
                            const listOnly =
                              viewMode === 'columns' &&
                              (st === 'Declined' || st === 'Cancelled');
                            return (
                              <label
                                key={st}
                                className={`vpp-status-check${
                                  listOnly ? ' is-disabled' : ''
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  disabled={listOnly}
                                  checked={
                                    !listOnly && selectedStatuses.includes(st)
                                  }
                                  onChange={() => toggleStatusCheck(st)}
                                />
                                <span>{st}</span>
                                {listOnly && (
                                  <span className="vpp-list-only">List view only</span>
                                )}
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Split-Pill Customer Chip */}
                  <div className="vpp-popover-anchor">
                    <div
                      className={`vpp-split-pill${
                        openMenu === 'customer' || selectedCustomers.length > 0
                          ? ' is-active'
                          : ''
                      }`}
                    >
                      <button
                        type="button"
                        className="vpp-split-pill__main"
                        aria-expanded={openMenu === 'customer'}
                        onClick={() =>
                          setOpenMenu((m) => (m === 'customer' ? null : 'customer'))
                        }
                      >
                        <span>
                          Customer
                          {selectedCustomers.length > 0
                            ? `: ${selectedCustomers.length}`
                            : ''}
                        </span>
                        <span className="vpp-chev" aria-hidden="true">
                          ▾
                        </span>
                      </button>
                      <button
                        type="button"
                        className="vpp-split-pill__x"
                        aria-label="Clear customer filter"
                        onClick={() => setSelectedCustomers([])}
                      >
                        ×
                      </button>
                    </div>

                    {openMenu === 'customer' && (
                      <div className="vpp-cust-popover">
                        <input
                          type="search"
                          className="vpp-cust-search"
                          value={customerSearch}
                          onChange={(e) => setCustomerSearch(e.target.value)}
                          placeholder="Search customer"
                          aria-label="Search customer"
                        />
                        <div className="vpp-cust-list">
                          {allCustomers
                            .filter((c) =>
                              c
                                .toLowerCase()
                                .includes(customerSearch.trim().toLowerCase())
                            )
                            .map((cust) => (
                              <label key={cust} className="vpp-status-check">
                                <input
                                  type="checkbox"
                                  checked={selectedCustomers.includes(cust)}
                                  onChange={() => toggleCustomerCheck(cust)}
                                />
                                <span>{cust}</span>
                              </label>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Visual Parity Context Chips */}
                  <span className="vpp-split-pill is-passive" aria-hidden="true">
                    <span className="vpp-split-pill__main">Product Group ▾</span>
                    <span className="vpp-split-pill__x">×</span>
                  </span>
                  <span className="vpp-split-pill is-passive" aria-hidden="true">
                    <span className="vpp-split-pill__main">Event Date ▾</span>
                    <span className="vpp-split-pill__x">×</span>
                  </span>
                </div>

                <label className="vpp-prism-dd-wrap vpp-sort-wrap">
                  <span className="vpp-prism-dd-lbl">Sort by</span>
                  <select
                    className="vpp-prism-dd"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortKey)}
                    aria-label="Sort promotions by"
                  >
                    <option value="start_date">Start Date</option>
                    <option value="spend">Expected Spend</option>
                    <option value="trade_rate">Trade Rate</option>
                    <option value="last_modified">Last Modified</option>
                  </select>
                </label>
              </div>
            )}

            {/* Destructive Bulk Confirmation Bar */}
            {confirmBulkAction && (
              <div className="vpp-confirm-bar" role="alert">
                <span>
                  <strong>
                    {confirmBulkAction === 'Declined' ? 'Decline' : 'Cancel'}{' '}
                    {selectedIds.length} promotion
                    {selectedIds.length === 1 ? '' : 's'}?
                  </strong>{' '}
                  This destructive action removes them from the active board; they remain
                  searchable in List view.
                </span>
                <div className="vpp-confirm-bar__btns">
                  <button
                    type="button"
                    className="vpp-prism-bulk-btn is-danger-fill"
                    onClick={handleBulkDestructiveConfirm}
                  >
                    Confirm {confirmBulkAction === 'Declined' ? 'decline' : 'cancel'}
                  </button>
                  <button
                    type="button"
                    className="vpp-prism-bulk-btn"
                    onClick={() => setConfirmBulkAction(null)}
                  >
                    Keep editing
                  </button>
                </div>
              </div>
            )}

            {/* Honest Status Feedback Toast */}
            {toast && (
              <div className="vpp-toast" role="status" aria-live="polite">
                <span>{toast}</span>
                <button
                  type="button"
                  className="vpp-toast__close"
                  onClick={() => setToast('')}
                  aria-label="Dismiss notification"
                >
                  ✕
                </button>
              </div>
            )}

            {/* VIEW 1: LIST VIEW (Default — exact match to 01 · List — default) */}
            {viewMode === 'list' && (
              <div className="vpp-list-card">
                <div className="vpp-list-scroll">
                  <table className="vpp-prism-table">
                    <thead>
                      <tr>
                        <th className="vpp-th-check">
                          <input
                            type="checkbox"
                            checked={
                              selectedIds.length === filteredPromos.length &&
                              filteredPromos.length > 0
                            }
                            onChange={toggleSelectAllVisible}
                            aria-label="Select all rows"
                          />
                        </th>
                        <th>Promotion</th>
                        <th>Customer</th>
                        <th>
                          <div className="vpp-th-status-wrap">
                            <span>Status</span>
                            <button
                              type="button"
                              className={`vpp-header-need-pill${
                                roleFilter === 'need_my_approval' ? ' is-active' : ''
                              }`}
                              onClick={toggleNeedMyApproval}
                            >
                              <span aria-hidden="true">◷</span>
                              <span>Need my approval</span>
                              <span className="vpp-header-need-count vh-tabular">
                                {counts.needMe}
                              </span>
                            </button>
                          </div>
                        </th>
                        <th>Duration</th>
                        <th>Last Modified</th>
                        <th className="vpp-num">Lines</th>
                        <th className="vpp-num">Total Expected Spend</th>
                        <th className="vpp-num">Total Expected Revenue</th>
                        <th className="vpp-num">Total Trade Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPromos.length === 0 ? (
                        <tr>
                          <td colSpan={10} className="vpp-empty-row">
                            No promotions match your filters.{' '}
                            <button
                              type="button"
                              className="vpp-prism-inline-link"
                              onClick={handleReset}
                            >
                              Reset filters
                            </button>
                          </td>
                        </tr>
                      ) : (
                        filteredPromos.map((p) => {
                          const flags = deriveApprovalFlags(p);
                          const isSelected = selectedIds.includes(p.id);
                          const showTip = hoveredTierRowId === p.id;
                          return (
                            <tr
                              key={p.id}
                              className={isSelected ? 'is-selected' : undefined}
                            >
                              <td className="vpp-td-check">
                                <div className="vpp-check-star">
                                  <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => toggleSelect(p.id)}
                                    aria-label={`Select ${p.name}`}
                                  />
                                  <button
                                    type="button"
                                    className={`vpp-star-btn${
                                      p.starred ? ' is-starred' : ''
                                    }`}
                                    onClick={() => toggleStar(p.id)}
                                    aria-label={
                                      p.starred
                                        ? `Unstar ${p.name}`
                                        : `Star ${p.name}`
                                    }
                                  >
                                    {p.starred ? '★' : '☆'}
                                  </button>
                                </div>
                              </td>
                              <td>
                                <button
                                  type="button"
                                  className="vpp-prism-row-name"
                                  onClick={() => openDrawer(p.id)}
                                >
                                  {p.name}
                                </button>
                              </td>
                              <td className="vpp-prism-cust">{p.customer}</td>
                              <td>
                                <div className="vpp-list-status">
                                  <span
                                    className={`vpp-status-text ${statusToneClass(
                                      p.status
                                    )}`}
                                  >
                                    {p.status}
                                  </span>

                                  {p.status === 'Submitted' && (
                                    <div
                                      className="vpp-tier-trigger-wrap"
                                      onMouseEnter={() => setHoveredTierRowId(p.id)}
                                      onMouseLeave={() => setHoveredTierRowId(null)}
                                    >
                                      <button
                                        type="button"
                                        className="vpp-tier-trigger"
                                        onClick={() => openDrawer(p.id)}
                                        onFocus={() => setHoveredTierRowId(p.id)}
                                        onBlur={() => setHoveredTierRowId(null)}
                                      >
                                        <span className="vpp-tier-dots" aria-hidden="true">
                                          {p.tiers.map((t) => (
                                            <i
                                              key={t.tier}
                                              className={
                                                t.state === 'approved'
                                                  ? 'is-approved'
                                                  : t.state === 'pending_you'
                                                    ? 'is-you'
                                                    : 'is-waiting'
                                              }
                                            />
                                          ))}
                                        </span>
                                        <span className="vh-tabular">
                                          Tier {flags.currentTier} of {flags.totalTiers}
                                        </span>
                                      </button>

                                      {showTip && (
                                        <div
                                          className="vpp-tier-dark-tip"
                                          role="tooltip"
                                        >
                                          <div className="vpp-tier-dark-tip__kicker">
                                            MULTI-TIER APPROVAL
                                          </div>
                                          {p.tiers.map((t) => {
                                            const isAwaiting =
                                              t.state === 'pending_you' ||
                                              (t.state === 'waiting' &&
                                                t.tier === flags.currentTier);
                                            const isDone = t.state === 'approved';
                                            return (
                                              <div
                                                key={t.tier}
                                                className="vpp-tier-dark-row"
                                              >
                                                <span
                                                  className={`vpp-tier-dark-num${
                                                    isDone
                                                      ? ' is-done'
                                                      : isAwaiting
                                                        ? ' is-gold'
                                                        : ''
                                                  }`}
                                                >
                                                  {isDone ? '✓' : t.tier}
                                                </span>
                                                <div className="vpp-tier-dark-info">
                                                  <div className="vpp-tier-dark-head">
                                                    <strong>
                                                      Tier {t.tier} — {t.role}
                                                    </strong>
                                                    <span
                                                      className={
                                                        isDone
                                                          ? 'is-done'
                                                          : isAwaiting
                                                            ? 'is-gold'
                                                            : ''
                                                      }
                                                    >
                                                      {isDone
                                                        ? 'Approved'
                                                        : isAwaiting
                                                          ? 'Awaiting'
                                                          : 'Pending'}
                                                    </span>
                                                  </div>
                                                  <p>
                                                    {t.trigger}{' '}
                                                    <b>{t.triggerMetric}</b>{' '}
                                                    {t.triggerValue}
                                                  </p>
                                                </div>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </td>
                              <td className="vpp-duration-cell vh-tabular">
                                <span>{p.durationLine1}</span>
                                <span>{p.durationLine2}</span>
                              </td>
                              <td className="vpp-muted-td vh-tabular">
                                {p.lastModified}
                              </td>
                              <td className="vpp-num vh-tabular">{p.lines}</td>
                              <td className="vpp-num vh-tabular">
                                {formatCurrency(p.spend)}
                              </td>
                              <td className="vpp-num vh-tabular">
                                {formatCurrency(p.revenue)}
                              </td>
                              <td className="vpp-num vh-tabular">
                                {p.tradeRate.toFixed(1)}%
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="vpp-list-footer vh-tabular">
                  <div className="vpp-list-footer__left">
                    <span>Rows per page:</span>
                    <span className="vpp-page-dd">10 ▾</span>
                    <span>
                      1–{filteredPromos.length} of {filteredPromos.length}
                    </span>
                  </div>
                  <div className="vpp-list-footer__nav" aria-hidden="true">
                    <span>|‹</span>
                    <span>‹</span>
                    <span>›</span>
                    <span>›|</span>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW 2: COLUMNS VIEW */}
            {viewMode === 'columns' && (
              <div className="vpp-columns">
                {BOARD_COLUMNS.map((colStatus) => {
                  const items = filteredPromos.filter((p) => p.status === colStatus);
                  const needInCol = items.filter(
                    (p) => deriveApprovalFlags(p).needsMyApproval
                  ).length;

                  return (
                    <div
                      key={colStatus}
                      className={`vpp-col ${statusToneClass(colStatus)}`}
                    >
                      <div className="vpp-col__head">
                        <span className="vpp-col__title">
                          {colStatus.toUpperCase()}{' '}
                          <span className="vh-tabular">{items.length}</span>
                        </span>
                        {colStatus === 'Submitted' && needInCol > 0 && (
                          <button
                            type="button"
                            className="vpp-col__need vh-tabular"
                            onClick={toggleNeedMyApproval}
                          >
                            Need my approval {needInCol}
                          </button>
                        )}
                      </div>

                      <div className="vpp-col__cards">
                        {items.map((p) => {
                          const flags = deriveApprovalFlags(p);
                          const isSelected = selectedIds.includes(p.id);
                          return (
                            <div
                              key={p.id}
                              className={`vpp-card${
                                flags.needsMyApproval ? ' is-need' : ''
                              }${isSelected ? ' is-selected' : ''}`}
                            >
                              <div className="vpp-card__top">
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => toggleSelect(p.id)}
                                  aria-label={`Select ${p.name}`}
                                />
                                <button
                                  type="button"
                                  className="vpp-card__open"
                                  onClick={() => openDrawer(p.id)}
                                >
                                  <strong className="vpp-card__name">{p.name}</strong>
                                  <span className="vpp-card__meta vh-tabular">
                                    {p.customer} · {formatCurrency(p.spend)}
                                  </span>

                                  {flags.tag && (
                                    <span
                                      className={`vpp-card__tag${
                                        flags.tagTone === 'amber' ? ' is-amber' : ''
                                      }`}
                                    >
                                      {flags.tag}
                                    </span>
                                  )}

                                  {p.status === 'Submitted' && (
                                    <div className="vpp-tier-bar">
                                      <span
                                        className="vpp-tier-dots"
                                        aria-hidden="true"
                                      >
                                        {p.tiers.map((t) => (
                                          <i
                                            key={t.tier}
                                            className={
                                              t.state === 'approved'
                                                ? 'is-approved'
                                                : t.state === 'pending_you'
                                                  ? 'is-you'
                                                  : 'is-waiting'
                                            }
                                          />
                                        ))}
                                      </span>
                                      <span className="vh-tabular">
                                        Tier {flags.currentTier} of {flags.totalTiers}
                                      </span>
                                    </div>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                        {items.length === 0 && (
                          <div className="vpp-col__empty">No promotions match</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* VIEW 3: CALENDAR VIEW (Matches Approval Promotions (1).pdf screenshot) */}
            {viewMode === 'calendar' && (
              <div className="vpp-cal-wrap">
                <div className="vpp-kpis">
                  <div className="vpp-kpi">
                    <span className="vpp-kpi__label">Promotions in view</span>
                    <strong className="vpp-kpi__val vh-tabular">{kpis.inView}</strong>
                  </div>
                  <div className="vpp-kpi">
                    <span className="vpp-kpi__label">Committed spend</span>
                    <strong className="vpp-kpi__val vh-tabular">
                      {formatCompactMoney(kpis.totalSpend)}
                    </strong>
                  </div>
                  <div className="vpp-kpi">
                    <span className="vpp-kpi__label">Running today</span>
                    <strong className="vpp-kpi__val vh-tabular">
                      {kpis.runningToday}
                    </strong>
                  </div>
                  <div className="vpp-kpi">
                    <span className="vpp-kpi__label">Awaiting approval</span>
                    <strong className="vpp-kpi__val vh-tabular">{kpis.awaiting}</strong>
                  </div>
                </div>

                <div className="vpp-cal-controls">
                  <span className="vpp-prism-dd-wrap">
                    <span className="vpp-prism-dd-lbl">Group by</span>
                    <span className="vpp-prism-dd">Customer ▾</span>
                  </span>

                  <div className="vpp-cal-controls__center">
                    <button
                      type="button"
                      className={`vpp-header-need-pill${
                        roleFilter === 'need_my_approval' ? ' is-active' : ''
                      }`}
                      onClick={toggleNeedMyApproval}
                    >
                      <span aria-hidden="true">◷</span>
                      <span>Need my approval</span>
                      <span className="vpp-header-need-count vh-tabular">
                        {counts.needMe}
                      </span>
                    </button>
                    <span className="vpp-cal-month">‹ November 2026 ›</span>
                  </div>

                  <div className="vpp-cal-controls__right" aria-hidden="true">
                    <span className="vpp-prism-dd">Today</span>
                    <span className="vpp-prism-dd">Month ▾</span>
                  </div>
                </div>

                <div className="vpp-list-card vpp-cal">
                  <div className="vpp-cal__head">
                    <div className="vpp-cal__cust-col">CUSTOMER</div>
                    <div className="vpp-cal__days vh-tabular">
                      {[1, 3, 5, 7, 9, 11, 13, 14, 16, 18, 20, 22, 24, 26, 28, 30].map(
                        (d) => (
                          <span key={d} className={d === 14 ? 'is-today' : ''}>
                            {d}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                  <div className="vpp-cal__body">
                    {calendarGroups.map(([cust, list]) => {
                      const custSpend = list.reduce((s, x) => s + x.spend, 0);
                      return (
                        <div key={cust} className="vpp-cal__row">
                          <div className="vpp-cal__cust">
                            <strong>{cust}</strong>
                            <span className="vh-tabular">
                              {formatCompactMoney(custSpend)}
                            </span>
                          </div>
                          <div className="vpp-cal__track">
                            {list.map((p) => {
                              const leftPct = Math.max(
                                0,
                                Math.min(72, ((p.startDay - 1) / 30) * 100)
                              );
                              const widthPct = Math.max(
                                24,
                                Math.min(
                                  100 - leftPct,
                                  ((p.endDay - p.startDay + 1) / 30) * 100
                                )
                              );
                              return (
                                <button
                                  key={p.id}
                                  type="button"
                                  className={`vpp-cal__bar ${statusToneClass(
                                    p.status
                                  )}`}
                                  style={{
                                    left: `${leftPct}%`,
                                    width: `${widthPct}%`,
                                  }}
                                  onClick={() => openDrawer(p.id)}
                                >
                                  <span className="vpp-cal__bar-name">
                                    {p.name}
                                  </span>
                                  <span className="vpp-cal__bar-spend vh-tabular">
                                    {formatCompactMoney(p.spend)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="vpp-cal-legend" aria-hidden="true">
                  <span className="vpp-cal-legend__title">Promotion status</span>
                  <span>
                    <i className="is-pending" /> Pending
                  </span>
                  <span>
                    <i className="is-submitted" /> Submitted
                  </span>
                  <span>
                    <i className="is-approved" /> Approved
                  </span>
                  <span>
                    <i className="is-running" /> Running
                  </span>
                  <span>
                    <i className="is-completed" /> Completed
                  </span>
                  <span>
                    <i className="is-declined" /> Declined
                  </span>
                  <span>
                    <i className="is-cancelled" /> Cancelled
                  </span>
                </div>
              </div>
            )}

            {/* Right-Side Slide-Over Promotion Decision Drawer */}
            {drawerPromo && (
              <div
                className="vpp-drawer-backdrop"
                onClick={() => setDrawerPromoId(null)}
              >
                <div
                  className="vpp-slide-drawer"
                  role="dialog"
                  aria-label={`Promotion details for ${drawerPromo.name}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="vpp-drawer__head">
                    <div>
                      <span
                        className={`vpp-status-text ${statusToneClass(
                          drawerPromo.status
                        )}`}
                      >
                        {drawerPromo.status}
                      </span>
                      <h5 className="vpp-drawer__title">{drawerPromo.name}</h5>
                      <p className="vpp-drawer__meta vh-tabular">
                        {drawerPromo.customer} · {formatCurrency(drawerPromo.spend)} ·{' '}
                        {drawerPromo.durationLine1} {drawerPromo.durationLine2}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="vpp-drawer-close"
                      onClick={() => setDrawerPromoId(null)}
                      aria-label="Close drawer"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="vpp-drawer-tabs" role="tablist">
                    {(
                      [
                        { id: 'general', label: 'General' },
                        { id: 'lines', label: `Lines (${drawerPromo.lines})` },
                        { id: 'analytics', label: 'Analytics' },
                        { id: 'approval', label: 'Approval chain' },
                      ] as { id: DrawerTab; label: string }[]
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={drawerTab === tab.id}
                        className={`vpp-drawer-tab${
                          drawerTab === tab.id ? ' is-active' : ''
                        }`}
                        onClick={() => setDrawerTab(tab.id)}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {drawerTab === 'approval' && (
                    <ol className="vpp-chain">
                      {drawerPromo.tiers.map((tier) => {
                        const isYourTurn =
                          drawerPromo.status === 'Submitted' &&
                          tier.isCurrentUser &&
                          tier.state === 'pending_you';
                        return (
                          <li
                            key={tier.tier}
                            className={`vpp-chain__step${
                              isYourTurn
                                ? ' is-you'
                                : tier.state === 'approved'
                                  ? ' is-approved'
                                  : ''
                            }`}
                          >
                            <div className="vpp-chain__lead">
                              <span
                                className={`vpp-chain-badge${
                                  tier.state === 'approved'
                                    ? ' is-approved'
                                    : isYourTurn
                                      ? ' is-you'
                                      : ''
                                }`}
                                aria-hidden="true"
                              >
                                {tier.state === 'approved' ? '✓' : tier.tier}
                              </span>
                              <div className="vpp-chain__info">
                                <strong className="vh-tabular">
                                  Tier {tier.tier} · {tier.role}
                                  {tier.isCurrentUser ? ' (You)' : ''}
                                </strong>
                                <span className="vpp-chain__trigger">
                                  {tier.trigger} <b>{tier.triggerMetric}</b>{' '}
                                  {tier.triggerValue}
                                </span>
                                <span className="vpp-chain__actor">
                                  {tier.state === 'approved'
                                    ? `Approved by ${tier.approver}${
                                        tier.decidedAt ? ` · ${tier.decidedAt}` : ''
                                      }`
                                    : isYourTurn
                                      ? 'Needs your approval'
                                      : `Pending ${tier.approver}`}
                                </span>
                              </div>
                            </div>

                            {isYourTurn && (
                              <div className="vpp-chain__actions">
                                <button
                                  type="button"
                                  className="vpp-prism-bulk-btn is-primary"
                                  onClick={() => approvePromotion(drawerPromo.id)}
                                >
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  className="vpp-prism-bulk-btn"
                                  onClick={() => declinePromotion(drawerPromo.id)}
                                >
                                  Decline
                                </button>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  )}

                  {drawerTab === 'analytics' && (
                    <div className="vpp-drawer-metrics">
                      <div className="vpp-drawer-metric">
                        <span>Expected Spend</span>
                        <strong className="vh-tabular">
                          {formatCurrency(drawerPromo.spend)}
                        </strong>
                      </div>
                      <div className="vpp-drawer-metric">
                        <span>Expected Revenue</span>
                        <strong className="vh-tabular">
                          {formatCurrency(drawerPromo.revenue)}
                        </strong>
                      </div>
                      <div className="vpp-drawer-metric">
                        <span>Forecast Lift</span>
                        <strong className="vh-tabular">
                          {drawerPromo.forecastLift}
                        </strong>
                      </div>
                      <div className="vpp-drawer-metric">
                        <span>Expected ROI</span>
                        <strong className="vh-tabular">
                          {drawerPromo.expectedRoi}
                        </strong>
                      </div>
                    </div>
                  )}

                  {drawerTab === 'lines' && (
                    <div className="vpp-drawer-lines">
                      <div className="vpp-drawer-line">
                        <strong>Sparkling Citrus 12-Pack</strong>
                        <span className="vh-tabular">
                          Off-Invoice · 15% discount ·{' '}
                          {formatCurrency(Math.round(drawerPromo.spend * 0.58))}
                        </span>
                      </div>
                      <div className="vpp-drawer-line">
                        <strong>Botanical Berry 6-Pack</strong>
                        <span className="vh-tabular">
                          Scan-Back · $1.25 / unit ·{' '}
                          {formatCurrency(Math.round(drawerPromo.spend * 0.42))}
                        </span>
                      </div>
                    </div>
                  )}

                  {drawerTab === 'general' && (
                    <dl className="vpp-drawer-dl">
                      <div>
                        <dt>Customer</dt>
                        <dd>{drawerPromo.customer}</dd>
                      </div>
                      <div>
                        <dt>Trade Rate</dt>
                        <dd className="vh-tabular">
                          {drawerPromo.tradeRate.toFixed(1)}%
                        </dd>
                      </div>
                      <div>
                        <dt>Last Modified</dt>
                        <dd className="vh-tabular">{drawerPromo.lastModified}</dd>
                      </div>
                      <div>
                        <dt>Tags</dt>
                        <dd>{drawerPromo.tags.join(', ')}</dd>
                      </div>
                    </dl>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
