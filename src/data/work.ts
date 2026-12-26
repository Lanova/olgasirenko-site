export interface WorkStrength {
  title: string;
  description: string;
}

export interface CaseBriefPreview {
  role: string;
  challenge: string;
  approach: string;
  impact: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  locked?: boolean;
  image?: {
    src: string;
    alt: string;
    transparentBg?: boolean;
  };
  brief?: CaseBriefPreview;
}

export interface WorkCompanyGroup {
  id: string;
  role: string;
  company: string;
  summary: string;
  cases: CaseStudyItem[];
}

export const WORK_ACCESS_CODE = 'ACCESS2026';

export const WORK_HERO = {
  lead: 'Principal Product Designer &',
  italic: 'Systems Architect',
  subtitle:
    '12+ years leading product design for enterprise platforms, AI security, and the design teams that build them.',
};

export const WORK_STRENGTHS: WorkStrength[] = [
  {
    title: 'Leads design teams',
    description:
      'Directs product designers and builds DesignOps: critique rituals, component libraries, engineering handoff.',
  },
  {
    title: 'Builds from scratch',
    description:
      'Prototypes complex logic and state flows directly in code. Equinix prototypes went from brief to executive funding in 3 weeks.',
  },
  {
    title: 'Data-heavy & AI systems',
    description:
      'Designs data-dense analytics and AI security, including Auto-PII privacy controls at Quantum Metric.',
  },
];

export const WORK_GROUPS: WorkCompanyGroup[] = [
  {
    id: 'vividly',
    role: 'Lead Product Designer',
    company: 'Vividly',
    summary:
      'Built and led the product design team for an enterprise trade promotion platform, directing its core product architecture. Moved the team from static Figma mocks to Claude Design and AI prototyping, backed by custom LLM skills and ESLint checks.',
    cases: [
      {
        id: 'vividly-hub-ai-agents',
        title: 'Vividly Hub AI Agent',
        summary:
          'Replaced Vividly’s static Looker Overview with a 6-phase modular hub (27 standard tiles, custom metric/chart/table builders, 5 personal tabs, org library) and an embedded AI agent that computes answers from a shared metric catalog and previews every change before applying.',
        highlights: ['Human-in-the-Loop AI', '6-Phase Rollout', 'Claude Design Specs'],
        locked: true,
        image: {
          src: '/images/case/vividly-hub-ai-agent-hq.webp',
          alt: 'Vividly Hub AI Agent workspace: personalized Hello, Dana prompt bar, My overview AI summary with high-priority exceptions (Walmart trade spend over plan, Kroger deductions, Target BOGO), KPI metric cards, and the Vividly Assistant side panel recommending a $340K dispute with plan-vs-actual chart and one-click confirmation.',
        },
        brief: {
          role: 'Lead Product Designer owning vision, quantitative & qualitative client research, the six-phase rollout, every Claude Design prototype & spec, and success measurement.',
          challenge: 'The legacy Overview was a fixed Looker embed (~10 tiles) identical for every role with no definitions, drill-downs, or customization—driving ~50 workarounds across ~40 customers and pushing analysis into Excel and Power BI.',
          approach: 'Changed the unit of design from a page to a tile on Prism (MUI v6 / Material 3) across six shippable phases: container-query shell, 27 tiles, HITL Vividly Agent backed by a shared metric catalog, custom builders, personal tabs, and copy-on-add org sharing.',
          impact: 'Phases 1–3 are in implementation with automated PR-preview QA and Mixpanel, FullStory, and Stonly switch-back telemetry; Phases 4–6 are fully designed and specified for sequential delivery.',
        },
      },
      {
        id: 'promotion-lifecycle-consolidation',
        title: 'Promotion Lifecycle Consolidation',
        summary:
          'Reframed promotion approval from seven separate status pages into one unified workspace with derived state logic—cutting approval time from ~15 seconds to 1–3 seconds and retiring six legacy surfaces.',
        highlights: ['7 → 1 Pages Retired', '5–15× Faster Actions'],
        locked: true,
        image: {
          src: '/images/case/vividly-promotions-hq.webp',
          alt: 'Vividly Promotions unified calendar workspace: KPI strip showing 24 promotions in view, $3.00M committed spend, 2 running today, and 19 awaiting approval, above a customer-grouped November timeline with Need my approval filter and color-coded promotion status bars.',
        },
        brief: {
          role: 'Lead Product Designer owning information architecture, derived state model, timeline interaction design, and engineering handoff.',
          challenge: 'Promotion approvals were fragmented across seven status-specific pages, creating constant context switching and slow review cycles for account managers overseeing millions in committed trade spend.',
          approach: 'Replaced manual status buckets with derived state logic inside a single customer-grouped timeline and KPI strip, featuring a focused "Need my approval" lens and inline approval actions.',
          impact: 'Retired 6 of 7 legacy surfaces and compressed promotion approval execution from ~15 seconds down to 1–3 seconds (5–15× faster).',
        },
      },
      {
        id: 'bulk-data-ingestion-diff-engine',
        title: 'Bulk Data Ingestion & Editing',
        summary:
          'Turned a pass/fail spreadsheet uploader into an inline editing grid supporting up to 20,000 rows, eliminating silent data loss and defining per-cell API validation rules for REST and MCP endpoints.',
        highlights: ['20,000-Row Scale', 'API & MCP Semantics'],
        locked: true,
        image: {
          src: '/images/case/vividly-bulk-editing-hq.webp',
          alt: 'Edit promotions in bulk workspace: inline spreadsheet grid for 2,000 selected rows showing a 7 values to fix validation banner, AI-suggested cells, and an open Customer Name popover resolving KRG-MA with Apply to 2 other rows option.',
        },
        brief: {
          role: 'Lead Product Designer partnering directly with backend engineers on validation semantics, diff-state UX, and high-scale grid interaction.',
          challenge: 'Legacy pass/fail spreadsheet uploads rejected entire files on minor formatting mismatches or silently dropped unmapped columns, costing operators hours of manual rework.',
          approach: 'Designed an inline editing and diff grid that isolates unmatched values, highlights skipped columns transparently, offers AI-assisted cell suggestions with bulk "Apply to matching rows" fixes, and aligns per-cell validation rules across both REST and MCP endpoints.',
          impact: 'Scaled cleanly to 20,000-row bulk updates while eliminating silent data loss and creating a shared validation contract usable by both human operators and AI agents.',
        },
      },
    ],
  },
  {
    id: 'quantum-metric',
    role: 'Staff Product Designer',
    company: 'Quantum Metric',
    summary:
      'Partnered directly with the CEO and CTO on high-complexity platform initiatives, leveraging a computer programming foundation to align technical constraints with enterprise product strategy and workspace governance.',
    cases: [
      {
        id: 'unified-genai-digital-analyst',
        title: 'Unified Gen AI Digital Analyst & Agentic Ecosystem',
        summary:
          'Architected a cross-platform generative AI assistant in partnership with the CEO, CTO, VP of Product, and four engineering teams to eliminate fragmented analytics across dashboards, session replays, and behavioral maps. Designed adaptive workflows that balance one-click plain-language summaries for executives with transparent function-call execution logs and custom agent builders for technical analysts.',
        highlights: [
          '80% Faster Root-Cause Analysis (<7 min vs. 37 min)',
          '98% User Testing Success',
          '+40% AI Feature Opt-In',
        ],
        locked: true,
        image: {
          src: '/images/case/qm-felix-ai-hq.webp',
          alt: 'Felix AI Gen AI Digital Analyst alongside an executive insight card flagging a revenue drop anomaly (-34% vs yesterday), with key metrics ($324,248 revenue, 3,450 impacted sessions), trend chart, and plain-language root-cause summary.',
        },
        brief: {
          role: 'Staff Product Designer working directly with the CEO, CTO, VP of Product, and four engineering squads.',
          challenge: 'Diagnosing digital revenue drops required jumping across dashboards, session replays, and behavioral maps—averaging 37 minutes per investigation and limiting adoption among non-technical executives.',
          approach: 'Architected Felix AI as a unified cross-platform digital analyst combining one-click executive insight summaries with transparent tool-calling execution logs, evidence citations, and custom agent builders for technical analysts.',
          impact: 'Cut root-cause analysis time by 80% (<7 min vs. 37 min), achieved 98% user testing success, and drove +40% AI feature opt-in across enterprise accounts.',
        },
      },
      {
        id: 'admin-space-auto-pii',
        title: 'Admin Space: Automated PII Governance & Multi-Platform Privacy Controls',
        summary:
          'Redesigned enterprise privacy, security, and SDK data-capture governance across Web, iOS, and Android to eliminate a 30-day customer onboarding bottleneck and 90-day Customer Success Engineer training cycle. Introduced vertical-specific AI auto-configuration, URL/CSS blocklists, Data Loss Prevention (DLP) remediation, and audit changelogs to enforce data minimization at enterprise scale.',
        highlights: [
          '>91% Faster Setup (3 hrs → 15 min)',
          '$550K+ in CSE Time Savings',
          'Multi-Tenant Compliance',
        ],
        locked: true,
        image: {
          src: '/images/case/qm-ai-privacy-hq.webp',
          alt: 'Admin Space AI Privacy & Capture Governance: setup steps for automated PII detection, CSS and URL blocklist rules, and multi-platform SDK sync, with a 99.8% data-guarded protection status and governance rule coverage charts.',
        },
        brief: {
          role: 'Staff Product Designer owning enterprise privacy governance IA, multi-platform SDK rule workflows, and compliance audit UI.',
          challenge: 'Manual PII masking and capture setup across Web, iOS, and Android caused a 30-day enterprise onboarding bottleneck and required a 90-day training cycle for Customer Success Engineers.',
          approach: 'Introduced vertical-specific AI auto-configuration, unified URL/CSS blocklists, automated DLP remediation, and verifiable audit changelogs enforcing data minimization from day one.',
          impact: 'Reduced privacy configuration time by >91% (3 hours down to 15 minutes) and delivered $550K+ in Customer Success Engineer time savings.',
        },
      },
      {
        id: 'interactions-and-visible',
        title: 'Interactions & Visible: In-Context Behavioral Analytics & Progressive Disclosure',
        summary:
          'Led the end-to-end redesign of Quantum Metric’s visual analytics suite—unifying real-time browser overlays (Visible) with deep heatmap, scroll-depth, and A/B variant comparison workflows while mentoring a Junior Product Designer. Replaced high-friction setup and visual clutter with one-click session capture, data confidence indicators, and a three-tier progressive disclosure system powered by AI-suggested zones.',
        highlights: [
          '3-Tier Progressive Disclosure',
          '1-Click Session Capture & A/B Compare',
          'AI-Suggested Zones',
        ],
        locked: false,
        image: {
          src: '/images/case/qm-heatmaps-studio-hq.webp',
          alt: 'Overlays & Heatmaps panel over a product page showing click heatmap density, scroll-depth markers at 71% and 54%, navigation and buy-box click zones, active metrics, and an impression confidence histogram.',
        },
        brief: {
          role: 'Staff Product Designer leading end-to-end suite architecture and mentoring a Junior Product Designer.',
          challenge: 'Real-time browser overlays (Visible) and deep heatmap analysis lived in fragmented, visually cluttered workflows with slow manual zone setup and unclear statistical reliability.',
          approach: 'Unified both surfaces under a three-tier progressive disclosure model featuring one-click session capture, impression confidence histograms, A/B variant comparisons, and AI-suggested interaction zones.',
          impact: 'Streamlined visual analytics from setup to insight while giving product teams clear statistical confidence directly over live pages.',
        },
      },
    ],
  },
  {
    id: 'equinix',
    role: 'Product Design Lead',
    company: 'Equinix',
    summary:
      'Led 0-to-1 product design across distributed cloud and bare-metal infrastructure, working hand-in-hand with principal systems architects, directing user testing and design systems, and contributing directly to frontend code.',
    cases: [
      {
        id: 'equinix-precision-time',
        title: 'Edge Precision Time-as-a-Service',
        summary:
          'Expanded a single monitoring page into a 7-area self-service portal for Equinix’s enterprise PTP/NTP network timing service—designed and largely built in HTML, CSS, JavaScript, and D3, and launched publicly as Equinix Precision Time in March 2021.',
        highlights: ['Launched Publicly (GA)', '7-Area Portal + D3', '0-to-1 Architecture'],
        locked: false,
        image: {
          src: '/images/case/equinix-precision-time.webp',
          alt: 'Precision Time Service screens: a dashboard of nanosecond time offsets by device, service setup cards for Linux, Windows, and hardware clients, and a map of connected sites.',
          transparentBg: true,
        },
        brief: {
          role: 'Product Design Lead & UI Developer collaborating directly with network timing engineers and executive sponsors.',
          challenge: 'Financial and trading institutions required verifiable microsecond and nanosecond synchronization across global sites, but existing PTP/NTP tools were command-line heavy and opaque to operators.',
          approach: 'Designed and coded a 7-area self-service portal surfacing real-time nanosecond offsets by device, guided setup cards for Linux, Windows, and hardware clients, and a zoomable global site availability map.',
          impact: 'Launched publicly with Equinix Precision Time in March 2021 as the self-service portal customers use to order, verify, and manage enterprise timing.',
        },
      },
      {
        id: 'equinix-edge-metal',
        title: 'Edge Metal Bare-Metal Provisioning',
        summary:
          'As sole designer, mapped complex bare-metal provisioning flows and built a clickable real-time prototype in 3 weeks—organizing hardware, networking, and fleet actions into progressive levels that secured executive funding and set the blueprint for Equinix Metal.',
        highlights: ['Funded in 3 Weeks', '0-to-1 Bare-Metal Cloud', 'Sole Designer'],
        locked: false,
        image: {
          src: '/images/case/equinix-edge-metal-combo3.webp',
          alt: 'Three Edge Metal screens in sequence: the server setup wizard, a server detail page with network interfaces, and a New Connection flow linking two subnets at 10Mb.',
          transparentBg: true,
        },
        brief: {
          role: 'Product Design Lead (sole designer) partnering with principal systems architects from initial brief through interactive prototype and stakeholder pitch.',
          challenge: 'Provisioning physical bare-metal servers, network interfaces, and private subnet interconnections traditionally required lengthy manual tickets and deep hardware knowledge.',
          approach: 'Translated hardware specs, operating system selection, and L2/L3 subnet linking into progressive Levels 0–2, fleet summary cards, and confirmation-gated bulk actions.',
          impact: 'Took Edge Metal concepts from initial product brief to executive funding approval in 3 weeks and established shared Equinix Edge shell patterns.',
        },
      },
      {
        id: 'equinix-unified-edge-portal',
        title: 'Unified Edge Services Portal',
        summary:
          'Unified MillenniumDB, SmartKey, Edge Metal, and Precision Time into one account-first developer portal—introducing a shared dark navigation shell validated at 85% user satisfaction in A/B testing, a 5-level network hierarchy, and unified tenant and project billing.',
        highlights: ['85% A/B Satisfaction', '4 Products Unified', 'Platform Architecture'],
        locked: false,
        image: {
          src: '/images/case/equinix-edge-portal.webp',
          alt: 'Unified Edge Services Portal on desktop, laptop, and tablet: dashboard with projects, current billing, used storage, nodes in use, subscribed services, and an Edge Services map.',
          transparentBg: true,
        },
        brief: {
          role: 'Product Design Lead owning cross-product portal IA, shared UI component patterns, responsive layouts, and front-end CSS standards.',
          challenge: 'Equinix edge services (Edge Metal, MillenniumDB, Precision Time, SmartKey) were emerging as separate silos with disconnected navigation, billing views, and account permissions.',
          approach: 'Consolidated multi-product capabilities into one unified Edge Services portal with shared dark navigation, subscription visibility, unified onboarding and billing, and consistent design tokens across viewports.',
          impact: 'Reached 85% user satisfaction in A/B testing for the dark navigation shell and established one operational home across Equinix’s edge portfolio.',
        },
      },
      {
        id: 'equinix-millenniumdb',
        title: 'MillenniumDB Distributed Edge Database',
        summary:
          'Led end-to-end product design for Equinix’s globally distributed SQL/NoSQL edge database Beta—shipping a map-first console, prefilled cloud-connection wizard, CSS style guide, responsive marketing site, trial sign-up flow, and Beta brand.',
        highlights: ['Shipped to Beta', 'Distributed Systems', 'End-to-End UX & CSS'],
        locked: false,
        image: {
          src: '/images/case/equinix-millenniumdb.webp',
          alt: 'MillenniumDB for PostgreSQL dashboard: a universes table with locations, nodes, replication factor and status, above a universe map of global edge locations.',
        },
      },
    ],
  },
];

export interface CaseStudyEntry {
  item: CaseStudyItem;
  group: WorkCompanyGroup;
  index: number;
}

export const ALL_CASES: CaseStudyEntry[] = WORK_GROUPS.flatMap((group) =>
  group.cases.map((item) => ({ item, group }))
).map((entry, index) => ({ ...entry, index }));

export function getCaseBySlug(slug: string): CaseStudyEntry | undefined {
  return ALL_CASES.find((entry) => entry.item.id === slug);
}

export function getCaseByRoute(
  company: string | undefined,
  slug: string
): CaseStudyEntry | undefined {
  if (company) {
    const exact = ALL_CASES.find(
      (entry) => entry.group.id === company && entry.item.id === slug
    );
    if (exact) return exact;
  }
  return getCaseBySlug(slug);
}
