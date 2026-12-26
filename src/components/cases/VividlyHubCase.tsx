import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CaseExecutiveSummary } from './CaseExecutiveSummary';
import {
  VividlyPhaseExplorer,
  type VividlyLightboxPayload,
} from './VividlyPhaseExplorer';
import { VividlyAIChatShowcase } from './VividlyAIChatShowcase';
import { VividlyCraftShowcase } from './VividlyCraftShowcase';

const BRIEF_ITEMS = [
  {
    label: 'Outcome',
    text: 'Replaced Vividly’s fixed Looker Overview page with the Vividly Hub: a modular home of 27 standard tiles, custom metric/chart/table builders, up to 5 personal tabs, an organization sharing library, and a human-in-the-loop AI agent. Phases 1–3 are in implementation with automated PR-preview QA; Phases 4–6 are designed and specified.',
  },
  {
    label: 'Stakes',
    text: 'Overview is the first screen every Vividly user sees after login. Because it showed the same static charts to sales, finance, and leadership with zero definitions or drill-downs, users left within seconds—driving ~50 documented workarounds across ~40 customers and pushing analysis into Excel, Power BI, and hand-maintained CSM decks.',
  },
  {
    label: 'Scope',
    text: 'End-to-end redesign from vision and cross-role needs analysis through six shippable phases, each backed by an interactive prototype and Claude Design engineering spec built on Prism (MUI v6 / Material 3), plus the Mixpanel, FullStory, and Stonly measurement loop.',
  },
  {
    label: 'My role',
    text: 'Lead Product Designer owning product vision, client research synthesis, the six-phase rollout strategy, every interactive prototype and Claude Design phase spec, and success measurement design. Partners: Product Management, Engineering, and Customer Experience (CX).',
  },
  {
    label: 'Lever',
    text: 'Change the unit of design from a static page to a self-contained tile—carrying its own definition, source link, global filters, and scoped AI agent—so arranging, customizing, tabbing, and sharing all reuse one shared component.',
  },
];

const TLDR_COMPARE = [
  {
    measure: 'Tiles available',
    oldOverview: 'Fixed set (~10 Looker tiles)',
    vividlyHub: '27 standard tiles + custom metrics, charts and tables',
  },
  {
    measure: 'Personalisation',
    oldOverview: 'None',
    vividlyHub: 'Hide, move, resize; up to 5 personal tabs',
  },
  {
    measure: 'Filters',
    oldOverview: 'Page-specific',
    vividlyHub: 'Customer, Product Group and Date, applied to every tile',
  },
  {
    measure: 'Getting to the source',
    oldOverview: 'Navigate separately across up to 16 pages',
    vividlyHub: 'Tile title links to the source page, active filters kept',
  },
  {
    measure: 'Asking “why”',
    oldOverview: 'Export to Excel and analyse offline',
    vividlyHub: 'Ask the Vividly Agent, globally or scoped to one tile',
  },
];

const EVIDENCE_SIGNALS = [
  {
    signal: '~50 documented workarounds across ~40 customers',
    meaning: 'Reporting needs were routinely served outside the product.',
  },
  {
    signal: 'A senior CSM hand-maintaining offline dashboards for 6 accounts',
    meaning: 'Customers depended on people, not the product, for standard views.',
  },
  {
    signal: 'Oldest unserved reporting request: 3.5 years',
    meaning: 'Demand had outrun what a static Looker embed could absorb.',
  },
  {
    signal: 'Custom Looker overview pages forked per client',
    meaning: 'The standard Overview couldn’t flex, so it was cloned and maintained account by account.',
  },
  {
    signal: 'Accounts moving analysis to Power BI & external BI tools',
    meaning: 'Users were leaving Vividly to work where they could cut the data themselves.',
  },
  {
    signal: 'Recurring Gong call themes',
    meaning: 'Forecast vs. actual, trends over time, spend vs. budget, open liabilities, slice-and-dice, and executive summaries.',
  },
];

const ROLE_NEEDS = [
  {
    user: 'Trade promotion manager',
    job: 'See which promotions made money, across all of them',
    answer: 'Sales tiles (expected vs. actual, top and overspent customers), linked directly to source',
  },
  {
    user: 'Any user',
    job: 'Hide what I never look at, move what matters to the top',
    answer: 'Hide, move, and resize tiles; organize into up to 5 personal tabs',
  },
  {
    user: 'Finance & deductions team',
    job: 'Month-end accruals, aging, and resolution status',
    answer: 'Finance tiles (open amount, sales review, aging buckets, resolution mix)',
  },
  {
    user: 'Finance or sales exec',
    job: 'One-screen trade health without anyone assembling a deck',
    answer: 'Top metrics row, global filters, and shareable tabs',
  },
  {
    user: 'Analyst',
    job: 'Flexible pivots, formulas, and rollups',
    answer: 'Custom metric, chart, and table builders; complex work routed to API and MCP',
  },
  {
    user: 'CSM (internal)',
    job: 'Build account-specific views without engineering tickets',
    answer: 'Custom builders plus one-click publish to the organization library',
  },
  {
    user: 'Non-technical sales rep',
    job: 'Ask a data question in plain language',
    answer: 'Vividly Agent on the page and scoped directly to every tile',
  },
];

const DESIGN_NEEDS = [
  {
    lead: '1. Purpose at a glance.',
    body: 'Users needed to know in seconds what the page is for and what needs them. Result: personalized greeting, “How can I help you today?” prompt bar, and suggested questions such as “What needs my attention today?”',
  },
  {
    lead: '2. Trust in the number.',
    body: 'Users previously double-checked figures elsewhere before acting. Result: every tile displays its definition, calculation, and last refresh inside an (i) tooltip, and its title links straight to the source page with active filters preserved.',
  },
  {
    lead: '3. Control without a CSM.',
    body: 'Each role needed a different home. Result: arrange existing tiles first (Phase 2), then build custom tiles (Phase 4) and personal tabs (Phase 5).',
  },
  {
    lead: '4. An answer to “why?”',
    body: 'Users exported to Excel whenever a number moved. Result: the Vividly Agent, scoped to any tile, computes answers from the exact same metric catalog as the tiles.',
  },
  {
    lead: '5. Getting it to someone else.',
    body: 'Users rebuilt views by hand to send upward. Result: publish tiles and tabs to the organization library with copy-on-add safety (Phase 6).',
  },
];

const DECISIONS_TABLE = [
  {
    decision: 'How to ship',
    choice: 'Six phases: shell, tiles (2a/2b), Agent (3A/3B), custom tiles, tabs, sharing',
    tradeoff: 'Gave up a big-bang launch. Each phase is usable alone and de-risks the next.',
  },
  {
    decision: 'Old vs. new',
    choice: '“Back to old Overview” on every Hub page, plus a one-question Stonly “What’s missing?” prompt on switch-back',
    tradeoff: 'Gave up forcing migration. Switch-back rate and its reasons became our earliest success signal when no baseline existed.',
  },
  {
    decision: 'Early tiles',
    choice: 'Arrange, but do not edit (Phase 2)',
    tradeoff: 'Deferred full builder flexibility. Hide, move, and resize covered most immediate needs without builder complexity.',
  },
  {
    decision: 'Filters',
    choice: 'Three global filters (Customer, Product Group, Date) all tiles follow',
    tradeoff: 'Avoided noisy per-tile filter chips. One shared context makes the entire screen trustworthy at a glance.',
  },
  {
    decision: 'Every tile',
    choice: 'Title links to source page with filters kept; (i) shows definition, calculation, and last refresh',
    tradeoff: 'Slightly busier card header than a minimalist KPI card—worth it because trust comes from being able to verify the number.',
  },
  {
    decision: 'AI behaviour',
    choice: 'Agent pushes the page (no overlay), focuses on one tile, and previews every change before applying',
    tradeoff: 'Gave up autonomous execution. A recommend-then-confirm model fits high-stakes financial trade data.',
  },
  {
    decision: 'Layout',
    choice: '12-column grid driven by card-area width, with minimum widths per tile type',
    tradeoff: 'Gave up free-form canvas positioning. Charts and tables never squash or break when the Agent side panel opens.',
  },
  {
    decision: 'Sharing',
    choice: 'Published tiles and tabs become independent copies that don’t auto-update',
    tradeoff: 'Gave up live sync. Copy-on-add prevents one person’s edit from silently altering everyone else’s Hub.',
  },
];

const BEFORE_AFTER_SCENES = [
  {
    id: 'landing',
    label: 'Landing page',
    summary:
      'Before: a fixed Looker embed with colliding four-axis charts, $0.00 placeholders, and a noisy promotional calendar—the exact same screen for every role. After: a personalized Hub with global filters, 27 role-relevant tiles, and personal tabs.',
    before: {
      label: 'Before · Fixed Looker Overview',
      src: '/images/case/vividly/hub-legacy/before-1-fixed-overview.png',
      alt: 'Legacy Vividly Overview page showing a static Looker embed with colliding multi-axis Unit Comparison and Spend Comparison charts, $0.00 Amount in Sales Review, and a test-filled Promotional Calendar.',
      caption:
        'Legacy Overview: static Looker embed with colliding multi-axis charts, $0.00 placeholders, and zero role customization.',
    },
    after: {
      label: 'After · Vividly Hub (Tiles, Filters & Tabs)',
      src: '/assets/aistudio/03_Phase_5_-_tabs_63332b09.png',
      alt: 'New Vividly Hub showing personalized Hello, Dana greeting, prompt bar, five personal tabs (Overview, Walmart Q4 promo, Kroger deduction disputes, Target trade spend, Albertsons ROI), global filters, and modular KPI and chart tiles.',
      caption:
        'Vividly Hub: one personalized decision home with global Customer, Product Group, and Date filters, scannable KPIs, and focused personal tabs.',
    },
  },
  {
    id: 'why',
    label: 'Asking “why?”',
    summary:
      'Before: an unexplained Unit Comparison chart plotting units formatted as $4,000,000.00 dollars with no definition, calculation, or link to underlying records—so answering “why?” meant exporting to Excel. After: every tile carries an (i) definition, a filter-preserving source link, and a scoped Vividly Agent.',
    before: {
      label: 'Before · Unexplained charts, export to Excel',
      src: '/images/case/vividly/hub-legacy/before-3-unexplained-chart.png',
      alt: 'Legacy Unit Comparison chart plotting Expected Units as $4,000,000.00 on a dollar y-axis alongside % Accuracy, with no hover definition, calculation note, or drill-down link.',
      caption:
        'Legacy chart: “Unit Comparison” formatted units as $4,000,000.00 with no definition, no source drill-down, and no way to ask what drove the spike.',
    },
    after: {
      label: 'After · Scoped Vividly Agent with preview-before-apply',
      src: '/assets/aistudio/07_Phase_3B_-_AI_Agent_b52fd2a6.png',
      alt: 'Vividly Hub Phase 3B with the Vividly Agent side panel pushing the grid cleanly, scoped to a tile, previewing a requested tile edit before applying, and providing an Undo receipt.',
      caption:
        'Vividly Agent: opens in a push-style side panel scoped to a single tile, computes answers from the shared metric catalog, and previews every edit before applying.',
    },
  },
  {
    id: 'customize',
    label: 'Making it yours',
    summary:
      'Before: because the standard Overview could not be customized, CSMs cloned messy one-off Looker pages per client—still cluttered with “No Results” panels and dead links. After: searchable + Add tile across 27 standard tiles plus custom KPI, Chart, and Table builders.',
    before: {
      label: 'Before · One-off forked Looker page per client',
      src: '/images/case/vividly/hub-legacy/before-5-client-fork.png',
      alt: 'Legacy one-off client-specific Looker dashboard with raw Company ID filter, sparse giant metric tiles, empty No Results card, and inconsistent styling.',
      caption:
        'Legacy workaround: CSMs manually forked bespoke Looker pages per client because users could not hide empty cards or add the metrics their role needed.',
    },
    after: {
      label: 'After · Searchable + Add tile & custom builders',
      src: '/assets/aistudio/05_Phase_4_-customize_e8b30e03.png',
      alt: 'Vividly Hub Phase 4 showing the custom tile builder and searchable Add tile workflow for KPIs, charts, and tables grounded in Vividly’s metric catalog.',
      caption:
        'Phase 4 custom builder: assemble KPIs, charts, and tables directly from governed measures, with live preview and formula validation—no engineering ticket required.',
    },
  },
];

const LEGACY_DETOUR_STEPS = [
  {
    step: '01',
    title: 'Land on a fixed Overview',
    detail: 'Every role—sales, finance, and leadership—saw the exact same colliding Looker embed.',
    src: '/images/case/vividly/hub-legacy/before-1-fixed-overview.png',
    alt: 'Legacy Vividly Overview with colliding dual-axis charts and $0.00 Sales Review card.',
  },
  {
    step: '02',
    title: 'Scroll past empty sections',
    detail: 'Sparse fields left huge blocks reading “No results” with no way to hide or reorder them.',
    src: '/images/case/vividly/hub-legacy/before-2-empty-scroll.png',
    alt: 'Legacy Overview scrolled down showing empty No results panels for Last Actual Spend Upload and Last consumption POS upload date.',
  },
  {
    step: '03',
    title: 'Hit unexplained charts',
    detail: 'Unit Comparison formatted units as $4,000,000.00 with zero (i) definition or drill-down.',
    src: '/images/case/vividly/hub-legacy/before-3-unexplained-chart.png',
    alt: 'Legacy Unit Comparison chart mislabeling units as dollar amounts up to $4,000,000.00.',
  },
  {
    step: '04',
    title: 'Jump to another dashboard',
    detail: 'Deductions lived on a separate DRM page—even containing literal “This data powers X, Y, Z” placeholder text.',
    src: '/images/case/vividly/hub-legacy/before-4-other-dashboard.png',
    alt: 'Legacy separate DRM dashboard with aging buckets, empty 0 K Top 5 Customers chart, and placeholder copy “This data powers X, Y, Z”.',
  },
  {
    step: '05',
    title: 'Fork one-off client pages',
    detail: 'Because the standard page could not flex, teams cloned bespoke overviews account by account.',
    src: '/images/case/vividly/hub-legacy/before-5-client-fork.png',
    alt: 'Legacy one-off forked client ROI Looker page with raw Company ID filter and sparse tiles.',
  },
];

const OUTCOMES = [
  {
    lead: 'One home for every role.',
    body: 'Sales, trade marketing, finance, and executive leadership start from the same surface—each arranged around the numbers they act on.',
  },
  {
    lead: 'Answers in place.',
    body: 'Inline definitions, filter-preserving source links, and the catalog-backed Vividly Agent replace the export-to-Excel detour for “why did this change?”',
  },
  {
    lead: 'Personal and shareable.',
    body: 'Users assemble custom tiles and focused tabs, and teams reuse proven views through the organization library instead of requesting one-off forked client pages.',
  },
  {
    lead: 'Measurable from day one.',
    body: 'Mixpanel events, FullStory session replays, and Stonly switch-back prompts track Hub adoption, switch-back rate, and “What’s missing?” themes—giving the redesign a baseline the legacy Overview never had.',
  },
];

const LEADERSHIP_POINTS = [
  {
    lead: 'Vision before pixels.',
    body: 'Benchmarked Mercury and Stripe for calm financial craft, and Amplitude, Salesforce, Tableau Pulse, and ThoughtSpot for enterprise AI—producing a clear stance: an agent that recommends but never acts on its own.',
  },
  {
    lead: 'Phasing as a design tool.',
    body: 'Broke the full vision into six independently shippable phases, each delivered as a working prototype and a Claude Design engineering spec so value landed early without stalling on downstream scope.',
  },
  {
    lead: 'Systems, not screens.',
    body: 'Built on Prism (MUI v6 / Material 3) with one shared tile component, container-query grid rules, and a unified builder model—so Overview, custom tiles, tabs, and sharing all extend the same architecture.',
  },
  {
    lead: 'Designing the measurement.',
    body: 'With no legacy usage baseline, designed the non-coercive opt-in loop (“Back to old Overview” + one-question Stonly prompt) alongside Mixpanel event schemas and FullStory tracking.',
  },
  {
    lead: 'Clear defaults on hard calls.',
    body: 'Resolved the sharing model (copy-on-add instead of live sync, and no silent “set as default for everyone”) with PM before Phase 6 could stall implementation.',
  },
];

const STACK_TOOLS = [
  {
    id: 'claude-mui',
    name: 'Claude Design & Prism (MUI v6)',
    role: 'Code-first design system, AI prototypes & engineering handoff specs',
    detail:
      'Authored all six interactive phase prototypes and Claude Design engineering specs on Prism (MUI v6 / Material 3), specifying container queries, AI outcome state machines, formula validation, and RBAC rules.',
    logos: [
      { src: '/images/case/vividly/tools/claude.svg', alt: 'Claude logo' },
      { src: '/images/case/vividly/tools/mui.svg', alt: 'MUI logo' },
    ],
  },
  {
    id: 'gong-research',
    name: 'Gong & Client Interviews (Quant & Qual)',
    role: 'Discovery, call synthesis & role-segmented validation',
    detail:
      'Combined role-segmented qualitative interviews with current CPG clients, Gong call themes, and a two-surface validation survey testing purpose clarity, number trust, and sharing without export.',
    logos: [
      { src: '/images/case/vividly/tools/gong.svg', alt: 'Gong logo' },
    ],
  },
  {
    id: 'stonly',
    name: 'Stonly',
    role: 'In-app notifications, guided rollout & feedback',
    detail:
      'Powered in-app release updates, the “New Vividly Hub is available” opt-in banner, and the contextual one-question “What’s missing?” prompt whenever a user switched back to the legacy Overview.',
    logos: [
      { src: '/images/case/vividly/tools/stonly.svg', alt: 'Stonly logo' },
    ],
  },
  {
    id: 'mixpanel-fullstory',
    name: 'Mixpanel & FullStory',
    role: 'Product telemetry, AI chat events & session replays',
    detail:
      'Instrumented Hub adoption and Vividly Agent events (hub_viewed, filter_changed, ask_submitted, scope_changed, citation_clicked, card_edit_applied, card_edit_undone) paired with FullStory replays.',
    logos: [
      { src: '/images/case/vividly/tools/mixpanel.svg', alt: 'Mixpanel logo' },
      { src: '/images/case/vividly/tools/fullstory.svg', alt: 'FullStory logo' },
    ],
  },
];

export const VividlyHubCase: React.FC = () => {
  const [compareId, setCompareId] = useState<string>(BEFORE_AFTER_SCENES[0].id);
  const [lightbox, setLightbox] = useState<VividlyLightboxPayload | null>(null);

  const activeCompare =
    BEFORE_AFTER_SCENES.find((s) => s.id === compareId) ?? BEFORE_AFTER_SCENES[0];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <div className="mdb-case">
      {/* Editorial Header */}
      <header className="mdb-header">
        <span className="work-group__role">
          Vividly · Vividly Hub &amp; AI Agent, Enterprise Trade Promotion Platform · Confidential
        </span>
        <h1 id="case-page-title" className="mdb-title">
          From fixed report to decision surface
        </h1>
        <p className="case-page__dek">
          I replaced Vividly’s static Looker Overview with the Vividly Hub: a modular home built from tiles users can arrange, customize, and share, paired with an embedded AI agent that answers “why?” from the same metric catalog—answering one question on login: <em>where do I stand right now?</em>
        </p>

        <CaseExecutiveSummary
          outcome="Replaced a fixed Looker page with a 6-phase modular Hub (27 tiles, custom builders, 5 personal tabs, org library, HITL AI Agent). Phases 1–3 in implementation; 4–6 fully specified."
          role="Lead Product Designer owning vision, client research, six-phase rollout, Claude Design specs & measurement."
          scope="Prism (MUI v6 / Material 3) tile architecture, 6 prototypes + specs, Mixpanel / FullStory / Stonly loop."
          lever="Make the tile—not the page—the unit of design: one component carrying definition, source link, global filters, and a scoped AI agent."
          fullBrief={BRIEF_ITEMS}
        />
      </header>

      {/* Hero Visual: Vividly Hub Flagship Decision Surface */}
      <figure className="pt-hero">
        <button
          type="button"
          className="pt-media-btn pt-media-btn--hero"
          onClick={() =>
            setLightbox({
              src: '/images/case/vividly-hub-ai-agent-hq.webp',
              alt: 'Vividly Hub AI Agent workspace: personalized Hello, Dana prompt bar, My overview AI summary flagging high-priority exceptions (Walmart trade spend over plan, Kroger deductions, Target BOGO), KPI metric cards, and the Vividly Assistant side panel recommending a $340K dispute with plan-vs-actual chart and one-click confirmation.',
              caption:
                'Vividly Hub North Star & AI Agent workspace: decision-first landing surface with recoverable dollar exceptions, shared-catalog KPIs, and human-in-the-loop confirmation.',
            })
          }
          aria-label="Inspect full-resolution Vividly Hub AI Agent workspace"
        >
          <img
            src="/images/case/vividly-hub-ai-agent-hq.webp"
            alt="Vividly Hub AI Agent workspace: personalized Hello, Dana prompt bar, My overview AI summary flagging high-priority exceptions (Walmart trade spend over plan, Kroger deductions, Target BOGO), KPI metric cards, and the Vividly Assistant side panel recommending a $340K dispute with plan-vs-actual chart and one-click confirmation."
            className="pt-media-img"
            referrerPolicy="no-referrer"
          />
        </button>
        <figcaption className="mdb-caption">
          <strong>Vividly Hub &amp; AI Agent.</strong> One personal decision surface uniting trade spend, deductions, and promotional ROI with a catalog-backed AI recommender that previews every action before a human confirms (click to inspect full resolution).
        </figcaption>
      </figure>

      {/* At-a-Glance Comparison Table (Old Overview vs Vividly Hub) */}
      <section className="mdb-section" aria-labelledby="vh-tldr-heading">
        <h2 id="vh-tldr-heading" className="mdb-section-title">
          What changed at a glance
        </h2>
        <div className="mdb-prose">
          <p>
            Overview is the default screen every Vividly user lands on after login. That makes it the most-seen page in the product—and the surface that decides whether Vividly feels like a passive system of record or a tool that helps teams act.
          </p>
        </div>

        <div className="vh-table-wrap">
          <table className="vh-table">
            <thead>
              <tr>
                <th>Measure</th>
                <th>Old Overview</th>
                <th>Vividly Hub</th>
              </tr>
            </thead>
            <tbody>
              {TLDR_COMPARE.map((row) => (
                <tr key={row.measure}>
                  <td className="vh-table__key">{row.measure}</td>
                  <td className="vh-table__muted">{row.oldOverview}</td>
                  <td className="vh-table__strong">{row.vividlyHub}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* AI & Chat Brought Forward: Interactive Real Examples */}
      <section className="mdb-section" aria-labelledby="vh-aichat-heading">
        <h2 id="vh-aichat-heading" className="mdb-section-title">
          The Vividly AI Agent &amp; chat experience in action
        </h2>
        <div className="mdb-prose">
          <p>
            Instead of bolting a generic floating chatbot on top of static charts, I designed <strong>conversational analysis directly into the Hub’s grid</strong>. Users start from a prompt bar (“How can I help you today?”) or click the sparkle trigger on any tile to open a 480px push-style side panel scoped to that exact metric—answering from Vividly’s governed catalog, clarifying ambiguous terms before guessing, and previewing every proposed edit with one-click Undo.
          </p>
          <p>
            Step through five real conversation scenarios from Phases 3A, 3B, and the North Star below:
          </p>
        </div>

        <VividlyAIChatShowcase />
      </section>

      {/* The Problem & Needs Analysis */}
      <section className="mdb-section" aria-labelledby="vh-problem-heading">
        <h2 id="vh-problem-heading" className="mdb-section-title">
          The problem &amp; needs analysis
        </h2>
        <div className="mdb-prose">
          <p>
            The old Overview was a fixed Looker embed with roughly ten tiles—showing the same unit comparison, spend comparison, promotional calendar, and sales review cards to every role with no way to change them. Sales and trade marketing wanted spend versus plan and promotion health; finance wanted open deductions, sales review, and disputes; leaders wanted one number they could trust. Each left Overview within seconds, often traversing up to 16 pages to piece together one answer.
          </p>
          <ul className="mdb-list">
            <li>
              <strong>One page for everyone, useful to no one.</strong> Finance, sales, and leadership saw identical tiles while most of what each role actually needed lived elsewhere.
            </li>
            <li>
              <strong>Charts without meaning.</strong> Values had no definitions, no comparison context, and no link to underlying records—forcing users to export to Excel just to answer “why?”
            </li>
            <li>
              <strong>No way to make it yours.</strong> Nothing could be hidden, moved, added, or saved, so internal teams forked one-off Looker pages per client instead.
            </li>
            <li>
              <strong>No usage baseline.</strong> Little telemetry existed for the legacy page, meaning the redesign also had to build its own instrumentation and switch-back measurement loop.
            </li>
          </ul>
          <p>
            Quantitative and qualitative interviews with current clients, Gong call analysis, and a cross-role survey revealed the real insight: <strong>the core need was not “better charts.”</strong> Users could not answer their own questions without a person in the loop, so both the analysis and the value were leaving Vividly.
          </p>
        </div>

        {/* Evidence Table */}
        <div className="vh-subblock">
          <h3 className="vh-sub-title">Research evidence</h3>
          <div className="vh-table-wrap">
            <table className="vh-table vh-table--2col">
              <thead>
                <tr>
                  <th>Signal</th>
                  <th>What it showed</th>
                </tr>
              </thead>
              <tbody>
                {EVIDENCE_SIGNALS.map((item) => (
                  <tr key={item.signal}>
                    <td className="vh-table__strong vh-tabular">{item.signal}</td>
                    <td>{item.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Who Needs What Matrix */}
        <div className="vh-subblock">
          <h3 className="vh-sub-title">Who needs what</h3>
          <div className="vh-table-wrap">
            <table className="vh-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Job to be done</th>
                  <th>How the Hub answers it</th>
                </tr>
              </thead>
              <tbody>
                {ROLE_NEEDS.map((row) => (
                  <tr key={row.user}>
                    <td className="vh-table__key">{row.user}</td>
                    <td>{row.job}</td>
                    <td className="vh-table__strong">{row.answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5 Needs + Validation Loop */}
        <div className="mdb-prose">
          <h3 className="vh-sub-title">Five needs that shaped the design</h3>
          <ul className="mdb-list">
            {DESIGN_NEEDS.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
          <p>
            <strong>Validation plan.</strong> Live-page qualitative interviews test three explicit hypotheses: users immediately recognize what the page is for (H2), they trust the numbers without cross-checking (H3), and they no longer export to share upward (H5). A two-surface Stonly in-app survey asks Hub visitors what they came for and whether they found it, while asking non-users where they go first instead. AI is asked about last and neutrally, and Mixpanel + FullStory results are segmented by role rather than averaged—since analysts and occasional users want fundamentally different workflows.
          </p>
        </div>
      </section>

      {/* Before and After Interactive Comparison */}
      <section className="mdb-section" aria-labelledby="vh-compare-heading">
        <div className="vh-section-head">
          <h2 id="vh-compare-heading" className="mdb-section-title">
            Before and after
          </h2>
          <div className="mdb-segmented" role="group" aria-label="Before and after comparison">
            {BEFORE_AFTER_SCENES.map((scene) => (
              <button
                key={scene.id}
                type="button"
                className={`mdb-segmented__btn${scene.id === activeCompare.id ? ' is-active' : ''}`}
                onClick={() => setCompareId(scene.id)}
              >
                {scene.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mdb-prose">
          <p>{activeCompare.summary}</p>
        </div>

        <div className="pt-shell-compare">
          <figure className="pt-media-card vh-compare-card">
            <span className="vh-compare-kicker">{activeCompare.before.label}</span>
            <button
              type="button"
              className="pt-media-btn pt-media-btn--compare"
              onClick={() =>
                setLightbox({
                  src: activeCompare.before.src,
                  alt: activeCompare.before.alt,
                  caption: activeCompare.before.caption,
                })
              }
              aria-label={`Inspect full-resolution ${activeCompare.before.label}`}
            >
              <img
                src={activeCompare.before.src}
                alt={activeCompare.before.alt}
                className="pt-media-img"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">{activeCompare.before.caption}</figcaption>
          </figure>

          <figure className="pt-media-card vh-compare-card">
            <span className="vh-compare-kicker vh-compare-kicker--after">
              {activeCompare.after.label}
            </span>
            <button
              type="button"
              className="pt-media-btn pt-media-btn--compare"
              onClick={() =>
                setLightbox({
                  src: activeCompare.after.src,
                  alt: activeCompare.after.alt,
                  caption: activeCompare.after.caption,
                })
              }
              aria-label={`Inspect full-resolution ${activeCompare.after.label}`}
            >
              <img
                src={activeCompare.after.src}
                alt={activeCompare.after.alt}
                className="pt-media-img"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">{activeCompare.after.caption}</figcaption>
          </figure>
        </div>

        {/* Legacy 5-step friction flow with real legacy UI screenshots */}
        <div className="vh-subblock">
          <h3 className="vh-sub-title">The legacy five-step detour the Hub replaced (click any screen to inspect)</h3>
          <ol className="vh-legacy-flow">
            {LEGACY_DETOUR_STEPS.map((item) => (
              <li key={item.step} className="vh-legacy-flow__item">
                <button
                  type="button"
                  className="vh-legacy-flow__shot"
                  onClick={() =>
                    setLightbox({
                      src: item.src,
                      alt: item.alt,
                      caption: `Before · ${item.step} · ${item.title} — ${item.detail}`,
                    })
                  }
                  aria-label={`Inspect legacy screen ${item.step}: ${item.title}`}
                >
                  <img src={item.src} alt={item.alt} referrerPolicy="no-referrer" />
                </button>
                <span className="vh-legacy-flow__num vh-tabular">{item.step}</span>
                <strong className="vh-legacy-flow__title">{item.title}</strong>
                <p className="vh-legacy-flow__detail">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The Reframe & Key Decisions */}
      <section className="mdb-section" aria-labelledby="vh-reframe-heading">
        <h2 id="vh-reframe-heading" className="mdb-section-title">
          The reframe &amp; key trade-offs
        </h2>
        <div className="mdb-prose">
          <p>
            <strong>The landing page is a decision surface, not a report.</strong> The initial brief asked to “refresh the Overview charts.” I reframed it around the single question every user brings on login: <em>where do I stand right now, and what needs me?</em>
          </p>
          <p>
            That changed the fundamental unit of design from a <strong>page</strong> to a <strong>tile</strong>. A tile is a question with an answer: it carries its own definition, source link, global filter contract, and an AI agent you can ask about it. The very first 0-to-1 pen-on-paper <em>Agentic Dashboard</em> sketch already locked three ideas that survived all the way to engineering specs: separating <em>Overview</em> and <em>AI Help</em> without hiding the numbers, triggering <em>“Analyze with AI”</em> directly from a card, and using a <em>“gradient color as a sign of selection”</em>—which became the Hub’s muted rainbow AI focus ring.
          </p>
          <p>
            It also established our core guardrail for AI: <strong>the agent analyses and recommends, but never acts on its own.</strong> Every proposed edit is previewed first, every number is computed from Vividly’s shared metric catalog, and the human decides.
          </p>
        </div>

        <div className="vh-table-wrap">
          <table className="vh-table">
            <thead>
              <tr>
                <th>Decision</th>
                <th>What I chose</th>
                <th>What I gave up, and why it was worth it</th>
              </tr>
            </thead>
            <tbody>
              {DECISIONS_TABLE.map((row) => (
                <tr key={row.decision}>
                  <td className="vh-table__key">{row.decision}</td>
                  <td className="vh-table__strong">{row.choice}</td>
                  <td>{row.tradeoff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Six-Phase Solution Explorer */}
      <section className="mdb-section" aria-labelledby="vh-phases-heading">
        <h2 id="vh-phases-heading" className="mdb-section-title">
          Six shippable phases: prototypes &amp; Claude Design specs
        </h2>
        <div className="mdb-prose">
          <p>
            Each phase ships something usable on its own and lays the architectural ground for the next—moving the Hub from a page users look at, to a page they shape, to a page that works for them. Everything is built on <strong>Prism (MUI v6 / Material 3)</strong> and one shared tile component so metrics, charts, and tables behave identically across Overview, personal tabs, and the organization library.
          </p>
          <p>
            Select any phase below to switch between the live interactive prototype views and the corresponding <strong>Claude Design</strong> engineering handoff specification.
          </p>
        </div>

        <VividlyPhaseExplorer onInspect={(payload) => setLightbox(payload)} />
      </section>

      {/* System Craft: Tile Anatomy, Data Viz & Guardrails */}
      <section className="mdb-section" aria-labelledby="vh-craft-heading">
        <h2 id="vh-craft-heading" className="mdb-section-title">
          System craft: tile anatomy, data viz &amp; guardrails
        </h2>
        <div className="mdb-prose">
          <p>
            High-trust enterprise portals live or die in the edge cases: what happens when spend crosses 100% of plan, when one tile overrides the global date range, or when a user clicks a second tile while an AI conversation is already open? Explore the four core interaction patterns specified in Prism and Claude Design below.
          </p>
        </div>

        <VividlyCraftShowcase />
      </section>

      {/* The North Star */}
      <section className="mdb-section" aria-labelledby="vh-northstar-heading">
        <h2 id="vh-northstar-heading" className="mdb-section-title">
          The North Star: from self-service to decision-first
        </h2>
        <div className="mdb-prose">
          <p>
            Phases 1–6 make the page yours. The North Star makes it work for you—surfacing what needs a decision before you have to ask.
          </p>
          <ul className="mdb-list">
            <li>
              <strong>Decision-first landing.</strong> “Good morning, Dana. Three things need a decision and $530K is recoverable.” Exceptions are ranked by dollar impact (for example, Walmart 28% over plan, a Kroger dispute window closing in 4 days, a promo running at 0.7× ROI)—each explicitly labelled <em>Recommended — you decide</em>.
            </li>
            <li>
              <strong>Quiet auto-reconciliation.</strong> Routine wins stay calm rather than noisy—for example, <em>“$182K in deductions matched cleanly to 3 promotions — analyzed, nothing to decide”</em>—so teams spend attention only where judgment actually matters.
            </li>
            <li>
              <strong>Plan vs. reality in one place.</strong> Revenue actuals, latest estimate, and budget sit on a single tile, with “what’s driving the gap” broken down by account.
            </li>
            <li>
              <strong>One unchanging guardrail.</strong> The agent describes and recommends; people decide. Every number is computed by Vividly from the shared metric catalog, never hallucinated by the model.
            </li>
          </ul>
        </div>

        <figure className="pt-media-card">
          <button
            type="button"
            className="pt-media-btn pt-media-btn--sequence"
            onClick={() =>
              setLightbox({
                src: '/assets/aistudio/16_AI_Assistant_Dashboard_2304f0e2.png',
                alt: 'Early Vividly AI Assistant Dashboard vision showing Hello, Dana greeting, prompt bar with suggested questions, Overview/Sales/Finance tabs, Trade Spend ($4.24M), Promo ROI (1.8x), Open Deductions ($612K), Spend vs plan, Spend by account, and Sales Review cards.',
                caption:
                  'Early AI Assistant Dashboard vision: establishing the calm financial aesthetic, prompt-first entry point, and shared-catalog KPI rhythm that guided Phases 1–6.',
              })
            }
            aria-label="Inspect full-resolution early AI Assistant Dashboard vision"
          >
            <img
              src="/assets/aistudio/16_AI_Assistant_Dashboard_2304f0e2.png"
              alt="Early Vividly AI Assistant Dashboard vision showing Hello, Dana greeting, prompt bar with suggested questions, Overview/Sales/Finance tabs, Trade Spend ($4.24M), Promo ROI (1.8x), Open Deductions ($612K), Spend vs plan, Spend by account, and Sales Review cards."
              className="pt-media-img"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            <strong>Vision before pixels.</strong> Early AI Assistant Dashboard exploration establishing the calm Mercury/Stripe-inspired hierarchy, suggested questions, and multi-role tab structure prior to breaking delivery into six phases (click to inspect full resolution).
          </figcaption>
        </figure>
      </section>

      {/* Outcomes & How I Led It */}
      <section className="mdb-section" aria-labelledby="vh-outcomes-heading">
        <h2 id="vh-outcomes-heading" className="mdb-section-title">
          Outcomes &amp; leadership
        </h2>
        <div className="mdb-prose">
          <p>
            Phases 1–3 are in active implementation with automated QA running against every pull request preview; Phases 4–6 are completely designed and specified in Claude Design for sequential delivery.
          </p>
          <ul className="mdb-list">
            {OUTCOMES.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
        </div>

        <div className="vh-subblock">
          <h3 className="vh-sub-title">How I led it</h3>
          <div className="mdb-prose mdb-decisions">
            {LEADERSHIP_POINTS.map((item) => (
              <p key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Reflection */}
      <section className="mdb-section" aria-labelledby="vh-reflection-heading">
        <h2 id="vh-reflection-heading" className="mdb-section-title">
          Reflection
        </h2>
        <div className="mdb-prose">
          <p>
            <strong>What worked best:</strong> making the tile—not the page—the unit of design. That single architectural call let one Prism component carry the metric definition, the filter-preserving source link, the global filter contract, and the scoped Vividly Agent, so every subsequent phase compounded rather than forked.
          </p>
          <p>
            <strong>What I’d do differently:</strong> lock explicit numeric success targets with Product Management before Phase 2 rather than alongside it, so the first live release shipped with agreed-upon thresholds in addition to Mixpanel and FullStory tracking.
          </p>
        </div>
      </section>

      {/* Research, Design & Measurement Stack */}
      <section className="mdb-section mdb-section--tools" aria-labelledby="vh-stack-heading">
        <h2 id="vh-stack-heading" className="mdb-section-title">
          Research, design &amp; measurement stack
        </h2>
        <ul className="mdb-tools-grid vh-tools-grid">
          {STACK_TOOLS.map((tool) => (
            <li key={tool.id} className="mdb-tool vh-tool">
              <span className="mdb-tool__logos">
                {tool.logos.map((logo) => (
                  <img
                    key={logo.src}
                    src={logo.src}
                    alt={logo.alt}
                    className="mdb-tool__logo"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </span>
              <div className="mdb-tool__body">
                <span className="mdb-tool__name">{tool.name}</span>
                <span className="mdb-tool__role">{tool.role}</span>
                <p className="vh-tool__detail">{tool.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Fullscreen Scrollable Lightbox (supports tall Claude Design specs comfortably) */}
      {lightbox &&
        createPortal(
          <div
            className="mdb-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Full-resolution preview"
            onClick={() => setLightbox(null)}
          >
            <div className="mdb-lightbox__inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="mdb-lightbox__close"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
              >
                ✕ Close
              </button>
              <div className="mdb-lightbox__scroll">
                <img
                  src={lightbox.src}
                  alt={lightbox.alt}
                  className="mdb-lightbox__img"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mdb-lightbox__caption">{lightbox.caption}</p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
