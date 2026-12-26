import React, { useState } from 'react';

export interface VividlyLightboxPayload {
  src: string;
  alt: string;
  caption: string;
}

interface PhaseView {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
  isSpec?: boolean;
}

interface PhaseDefinition {
  id: string;
  num: string;
  shortLabel: string;
  title: string;
  status: string;
  goal: string;
  bullets: string[];
  engineeringNote: string;
  views: PhaseView[];
}

const PHASES: PhaseDefinition[] = [
  {
    id: 'phase-1',
    num: '01',
    shortLabel: 'Layout shell',
    title: 'Phase 1 · Layout shell',
    status: 'In implementation',
    goal: 'Ship the page structure and routing with no live data, so the grid, header, and side panel can be built and QA’d before any card logic.',
    bullets: [
      'Date line, “Hello, {first name}” greeting, and a “Back to old Overview” link in the header.',
      'Labelled placeholder regions: AI question line, prompt bar, three suggested prompts, tabs bar, and a card grid of 3 metric cards, 2 charts, and 2 tables.',
      'AI side panel placeholder that opens and closes cleanly, showing “Open AI chat” in the prompt bar when collapsed.',
      '12-column grid driven by card-area width—not viewport width—across three tiers (≥1100 px, 760–1099 px, <760 px) with minimum widths per card type (KPI 220 px, line/donut 360 px, bar/table 420 px) so charts never break when the ~380 px panel opens.',
    ],
    engineeringNote:
      'Container-query layout tokens specified in Claude Design so engineering could validate responsive reflow before connecting backend data.',
    views: [
      {
        id: 'p1-proto',
        label: 'Prototype shell',
        src: '/assets/aistudio/13_Phase_1_1c15545b.png',
        alt: 'Phase 1 Layout shell wireframe showing the Hello greeting, AI prompt bar, three suggested prompt chips, tabs region, 3 metric cards, 2 charts, 2 tables, and the right-hand AI side panel placeholder.',
        caption:
          'Phase 1 prototype shell: placeholder regions for greeting, prompt bar, tabs, 12-column card grid, and push-style AI side panel.',
      },
      {
        id: 'p1-spec',
        label: 'Claude Design spec',
        src: '/assets/aistudio/14_Phase_1_Spec_d9239336.png',
        alt: 'Phase 1 engineering handoff spec detailing the 12-column container-query grid driven by card-area width across Tier L, Tier M, and Tier S, minimum card widths, and layout reflow examples A through D.',
        caption:
          'Phase 1 Claude Design engineering spec: 12-column container-query breakpoints driven by card-area width, minimum tile widths, and reflow examples A–D.',
        isSpec: true,
      },
    ],
  },
  {
    id: 'phase-2',
    num: '02',
    shortLabel: 'Hub (2a & 2b)',
    title: 'Phase 2 · Hub without AI (2a, 2b)',
    status: 'In implementation',
    goal: 'Deliver a working Overview built from real tiles that users can arrange, hide, resize, and filter—without waiting for AI or custom builders.',
    bullets: [
      'Phase 2a ships 18 core tiles across Overview, Sales, and Finance (trade spend vs plan, expected vs actual by month with overrun caps, top 5 overspent customers, open amount, sales review).',
      'Phase 2b adds 9 more tiles (27 total), including biggest variances by customer, active transactions, deduction aging buckets, spend lag, and resolution mix.',
      'Global Customer, Product Group, and Date filters apply to every tile (year-only in 2a; year plus months in 2b).',
      'Every tile title links to its source page with active filters preserved; an (i) tooltip surfaces definition, calculation, and last refresh. Deliberately out of scope: AI, tile editing, Share, Download.',
    ],
    engineeringNote:
      'Spec covers all 27 tiles, zero-spinner loading rules (skeleton only after 300 ms), per-tile retry states, keyboard accessibility, and Mixpanel event schemas (hub_viewed, filter_changed, tile_moved, source_link_clicked).',
    views: [
      {
        id: 'p2a-proto',
        label: 'Phase 2a · 18 core tiles',
        src: '/assets/aistudio/11_Phase_2a_9176550d.png',
        alt: 'Phase 2a Vividly Hub prototype displaying 18 core tiles across Overview, Sales, and Finance with global Customer, Product Group, and Current year filters, plus monthly Expected vs Actual spend chart.',
        caption:
          'Phase 2a live prototype: 18 core tiles across Overview, Sales, and Finance with global filter chips and + Add tile menu.',
      },
      {
        id: 'p2b-proto',
        label: 'Phase 2b · +9 tiles (27 total)',
        src: '/assets/aistudio/10_Phase_2b_0c23d7c9.png',
        alt: 'Phase 2b Vividly Hub prototype adding 9 additional tiles including Top promotions actual spend, Active Transactions, Sales Review by tag, Spend lag, and Resolution mix.',
        caption:
          'Phase 2b expansion: 9 additional tiles completing the 27-tile catalog, including spend lag, deduction aging, and resolution mix.',
      },
      {
        id: 'p2-spec',
        label: 'Claude Design spec',
        src: '/assets/aistudio/12_Phase_2_Spec_d45f466e.png',
        alt: 'Phase 2 engineering handoff spec documenting the 27-tile catalog, KPI/chart/table card anatomy, skeleton loading and per-tile error states, hierarchical filters, accessibility, and Mixpanel analytics events.',
        caption:
          'Phase 2 Claude Design engineering spec: 27-tile catalog, card anatomy, 300 ms skeleton & error rules, filter hierarchy, and Mixpanel telemetry schema.',
        isSpec: true,
      },
    ],
  },
  {
    id: 'phase-3',
    num: '03',
    shortLabel: 'Vividly Agent',
    title: 'Phase 3 · Vividly Agent (3A & 3B)',
    status: 'In implementation',
    goal: 'Layer AI onto the Phase 2 Hub strictly as a recommender, not an autonomous actor—answering “why?” from the shared metric catalog and previewing every change.',
    bullets: [
      '“How can I help you today?” prompt bar with three suggested questions opens the right-side Agent panel globally without locking to a tile.',
      'A sparkle button on every tile focuses the Agent on that specific tile (highlighted with a muted rainbow border) while pushing the grid smoothly—never overlaying cards.',
      'Phase 3A ships read-only Q&A across 6 tested interaction states (table answer, comparison, clarification, error + retry, tile Q&A, read-only fallback for edit requests).',
      'Phase 3B adds human-in-the-loop tile edits and creation: every proposed change previews first with explicit confirmation, an AI-edited marker, and a one-click Undo receipt.',
    ],
    engineeringNote:
      'Every number is computed by Vividly from the same shared metric catalog as the tiles—never invented by the model—so chat answers always reconcile to the cent.',
    views: [
      {
        id: 'p3a-proto',
        label: 'Phase 3A · Read-only Q&A',
        src: '/assets/aistudio/08_Phase_3A_-_AI_Agent_57e507fd.png',
        alt: 'Phase 3A Vividly Agent prototype demonstrating read-only Q&A with stage switcher covering table answers, comparisons, clarification prompts, error recovery, tile-scoped questions, and read-only edit fallback.',
        caption:
          'Phase 3A interactive prototype: read-only Vividly Agent across 6 non-deterministic outcome states (answer, comparison, clarification, error, tile focus, read-only fallback).',
      },
      {
        id: 'p3b-proto',
        label: 'Phase 3B · HITL edit & preview',
        src: '/assets/aistudio/07_Phase_3B_-_AI_Agent_b52fd2a6.png',
        alt: 'Phase 3B Vividly Agent prototype showing human-in-the-loop tile editing: previewing a requested tile change before applying, Undo receipt, adding a new tile, and the AI-edited state indicator.',
        caption:
          'Phase 3B interactive prototype: recommend-then-confirm tile edits with live preview before apply, AI-edited indicator, and Undo receipt.',
      },
      {
        id: 'p3-spec',
        label: 'Claude Design spec',
        src: '/assets/aistudio/09_Phase_3_AI_Agent_Spec_ffa01b27.png',
        alt: 'Phase 3A and 3B engineering handoff spec detailing outcome state machines (ANSWER, CLARIFICATION, PREVIEW, ERROR), user flow diagrams, stage-by-stage behavior, QA checklists, and explicit Later out-of-scope boundaries.',
        caption:
          'Phase 3 Claude Design engineering spec: outcome state matrix (ANSWER, CLARIFICATION, PREVIEW, ERROR), user flows, and automated QA checklists.',
        isSpec: true,
      },
    ],
  },
  {
    id: 'phase-4',
    num: '04',
    shortLabel: 'Custom tiles',
    title: 'Phase 4 · Custom tiles',
    status: 'Designed & specified',
    goal: 'Let analysts, operators, and CSMs build what the 27-tile standard catalog doesn’t cover—without filing an engineering or CSM ticket.',
    bullets: [
      'Metric builder: author a single KPI from formulas over approved catalog metrics (+ − × ÷, MIN, MAX, AVG) with card-level and per-operand filters, saved to My metrics.',
      'Impossible-overlap filter conflict detection warns users inline when per-metric filters produce a zero-intersection query before saving.',
      'Chart builder: pair 1–2 metrics broken down by one of 12 dimensions rendered as columns, bars, or lines.',
      'Table builder: combine up to 10 metrics as columns against one row dimension—always bounded to the approved catalog so personal tiles never pollute company-wide definitions.',
    ],
    engineeringNote:
      'Specifies drag-and-drop placement, distinct visual states (Editing, Selected for AI, Preview while building), keyboard formula navigation, and inline “Create from formula” sub-flows.',
    views: [
      {
        id: 'p4-proto',
        label: 'Prototype workspace',
        src: '/assets/aistudio/05_Phase_4_-customize_e8b30e03.png',
        alt: 'Phase 4 Vividly Hub prototype featuring the customizable 27-tile workspace with + Add tile builder entry point and embedded AI prompt bar.',
        caption:
          'Phase 4 prototype workspace: customizable Hub supporting metric formulas, custom charts, and multi-column tables from the approved metric catalog.',
      },
      {
        id: 'p4-spec',
        label: 'Claude Design spec',
        src: '/assets/aistudio/06_Phase_4_Customize_Spec_15036819.png',
        alt: 'Phase 4 engineering handoff spec covering the Metric formula builder with per-operand filters and overlap warnings, Chart builder across 12 dimensions, Table builder up to 10 metrics, and C1 through C10 interaction rules.',
        caption:
          'Phase 4 Claude Design engineering spec: Metric, Chart, and Table builders, per-operand filter conflict warnings, keyboard formula rules, and C1–C10 rendering states.',
        isSpec: true,
      },
    ],
  },
  {
    id: 'phase-5',
    num: '05',
    shortLabel: 'Personal tabs',
    title: 'Phase 5 · Personal tabs',
    status: 'Designed & specified',
    goal: 'Turn one Hub into several focused workspaces—so an account manager can keep Walmart Q4 promo health separate from Kroger deduction disputes.',
    bullets: [
      'Up to five personal tabs per user with create, inline rename, drag-to-reorder, duplicate, and delete confirmation.',
      'Every new tab starts from two clear paths: “Build your own” (Add tile) or “Build with AI” (Vividly Agent scoped directly to the new tab).',
      'Guardrails modeled on real export habits: 31-character Excel-safe name cap (live counter appears at 24 characters), case-insensitive inline duplicate validation with zero toast noise, and 200 px label truncation.',
      'Disabled states include explicit explanatory tooltips and role-aware controls across Viewer, Editor, Publisher, and Admin permissions.',
    ],
    engineeringNote:
      'Full T1–T6 specification covers horizontal overflow chevrons, drag chip physics, delete modal copy, RBAC permission matrix, and Mixpanel tab-lifecycle events.',
    views: [
      {
        id: 'p5-proto',
        label: 'Prototype workspace',
        src: '/assets/aistudio/03_Phase_5_-_tabs_63332b09.png',
        alt: 'Phase 5 Vividly Hub prototype displaying the multi-tab workspace bar with Overview, Walmart Q4 promo performance, Kroger deduction disputes, Target trade spend vs plan, and Albertsons ROI tabs alongside custom tiles.',
        caption:
          'Phase 5 prototype: up to five focused personal tabs with 200 px truncation, overflow scrolling, and custom formula tiles.',
      },
      {
        id: 'p5-spec',
        label: 'Claude Design spec',
        src: '/assets/aistudio/04_Phase_5_Tabs_Spec_77854a1c.png',
        alt: 'Phase 5 engineering handoff spec detailing T1 through T6 tab rules: 5-tab cap, 31-character Excel limit, inline duplicate errors, drag reorder, delete modal, overflow scrolling, RBAC matrix, and telemetry events.',
        caption:
          'Phase 5 Claude Design engineering spec: T1–T6 rules (5-tab cap, 31-char limit, inline validation), RBAC permission table, and analytics events.',
        isSpec: true,
      },
    ],
  },
  {
    id: 'phase-6',
    num: '06',
    shortLabel: 'Publish & share',
    title: 'Phase 6 · Sharing & organization library',
    status: 'Designed & specified',
    goal: 'Let strong views spread across the team through an organization library instead of being rebuilt by hand—or forked into one-off client Looker pages.',
    bullets: [
      'Two-step Publish → Notify modal includes an AI-drafted summary description (with Regenerate) so recipients understand what a tile or tab answers before adding it.',
      'Copy-on-add isolation: published tiles and tabs become independent copies in recipients’ Hubs, so one person’s edit never silently changes everyone else’s dashboard.',
      'Safe publisher updates: if an owner updates a tab you’ve already customized, the update arrives as a separate tab with a “Keep both / Discard” choice.',
      'Admin Push lets leaders distribute a standard tab to everyone’s Hub (users can hide it, never delete it), paired with email and in-app notification bell alerts.',
    ],
    engineeringNote:
      'Resolved hard governance defaults with PM up front—copy-on-add over live sync, clear Unpublish vs. Delete semantics, and full Viewer/Editor/Publisher/Admin permission tables.',
    views: [
      {
        id: 'p6-proto',
        label: 'Prototype workspace',
        src: '/assets/aistudio/01_Phase_6_-_publish_fa3aaba1.png',
        alt: 'Phase 6 Vividly Hub prototype showing a shared Retail metrics tab with published custom KPI tiles including Spend per promotion ($114.6K), Walmart deduction rate (14.4%), and Q4 spend vs budget (14.9%).',
        caption:
          'Phase 6 prototype: shared Retail metrics tab built from reusable custom KPIs published through the organization library.',
      },
      {
        id: 'p6-spec',
        label: 'Claude Design spec',
        src: '/assets/aistudio/02_Phase_6_Publish_Spec_2bb379f3.png',
        alt: 'Phase 6 engineering handoff spec covering P1 through P9 publishing workflows: 2-step Publish and Notify modal, Organization Library copy-on-add isolation, Unpublish vs Delete, Admin Push conflict banner, notifications, and RBAC matrix.',
        caption:
          'Phase 6 Claude Design engineering spec: P1–P9 rules for Publish → Notify, copy-on-add isolation, Admin Push conflict handling, and RBAC governance.',
        isSpec: true,
      },
    ],
  },
];

interface VividlyPhaseExplorerProps {
  onInspect: (payload: VividlyLightboxPayload) => void;
}

export const VividlyPhaseExplorer: React.FC<VividlyPhaseExplorerProps> = ({ onInspect }) => {
  const [activePhaseId, setActivePhaseId] = useState<string>(PHASES[2].id); // Default to Phase 3 (Vividly Agent) as focal showcase
  const [selectedViews, setSelectedViews] = useState<Record<string, string>>({});

  const activePhase = PHASES.find((p) => p.id === activePhaseId) ?? PHASES[0];
  const activeViewId = selectedViews[activePhase.id] ?? activePhase.views[0].id;
  const activeView =
    activePhase.views.find((v) => v.id === activeViewId) ?? activePhase.views[0];

  const handleSelectView = (phaseId: string, viewId: string) => {
    setSelectedViews((prev) => ({ ...prev, [phaseId]: viewId }));
  };

  const activeIdx = PHASES.findIndex((p) => p.id === activePhase.id);

  return (
    <div className="vh-explorer" aria-label="Six-phase Vividly Hub rollout explorer">
      {/* Phase selector strip */}
      <div className="vh-phase-tabs" role="tablist" aria-label="Rollout phases">
        {PHASES.map((phase) => {
          const isSelected = phase.id === activePhase.id;
          return (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`vh-phase-tab${isSelected ? ' is-active' : ''}`}
              onClick={() => setActivePhaseId(phase.id)}
            >
              <span className="vh-phase-tab__num">{phase.num}</span>
              <span className="vh-phase-tab__label">{phase.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active phase panel */}
      <div className="vh-phase-panel" role="tabpanel" aria-label={activePhase.title}>
        {/* Top bar: title + metadata + prototype/spec view switcher */}
        <div className="vh-phase-head">
          <div className="vh-phase-head__copy">
            <div className="vh-phase-meta">
              <span>Phase {activePhase.num} of 06</span>
              <span aria-hidden="true">·</span>
              <span>{activePhase.status}</span>
            </div>
            <h3 className="vh-phase-title">{activePhase.title}</h3>
            <p className="vh-phase-goal">{activePhase.goal}</p>
          </div>

          <div className="vh-view-controls">
            <div className="mdb-segmented" role="group" aria-label="Artifact view">
              {activePhase.views.map((view) => (
                <button
                  key={view.id}
                  type="button"
                  className={`mdb-segmented__btn${view.id === activeView.id ? ' is-active' : ''}`}
                  onClick={() => handleSelectView(activePhase.id, view.id)}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Media stage: standard frame for prototypes, bounded scrollable sheet for tall Claude Design specs */}
        <figure className="vh-stage">
          <div className="vh-stage__bar">
            <span className="vh-stage__label">
              {activeView.isSpec
                ? 'Claude Design engineering handoff spec — scroll inside or open fullscreen'
                : `${activePhase.title} · ${activeView.label}`}
            </span>
            <button
              type="button"
              className="vh-stage__expand"
              onClick={() =>
                onInspect({
                  src: activeView.src,
                  alt: activeView.alt,
                  caption: activeView.caption,
                })
              }
            >
              Inspect full resolution ↗
            </button>
          </div>

          {activeView.isSpec ? (
            <div className="vh-stage__spec-scroll" tabIndex={0} aria-label={`${activePhase.title} engineering spec scroll area`}>
              <button
                type="button"
                className="vh-stage__img-btn"
                onClick={() =>
                  onInspect({
                    src: activeView.src,
                    alt: activeView.alt,
                    caption: activeView.caption,
                  })
                }
                aria-label={`Open full-resolution ${activeView.label} for ${activePhase.title}`}
              >
                <img
                  src={activeView.src}
                  alt={activeView.alt}
                  className="vh-stage__img vh-stage__img--spec"
                  referrerPolicy="no-referrer"
                />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="vh-stage__proto-btn"
              onClick={() =>
                onInspect({
                  src: activeView.src,
                  alt: activeView.alt,
                  caption: activeView.caption,
                })
              }
              aria-label={`Open full-resolution ${activeView.label} for ${activePhase.title}`}
            >
              <img
                src={activeView.src}
                alt={activeView.alt}
                className="vh-stage__img"
                referrerPolicy="no-referrer"
              />
            </button>
          )}

          <figcaption className="mdb-caption">{activeView.caption}</figcaption>
        </figure>

        {/* Bullets + Engineering Handoff Note */}
        <div className="vh-phase-details">
          <ul className="mdb-list vh-phase-list">
            {activePhase.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <div className="vh-phase-handoff">
            <span className="vh-phase-handoff__k">Handoff &amp; system note</span>
            <p className="vh-phase-handoff__v">{activePhase.engineeringNote}</p>
          </div>
        </div>

        {/* Sequential footer nav */}
        <div className="vh-phase-foot">
          <button
            type="button"
            className="vh-phase-step-btn"
            disabled={activeIdx === 0}
            onClick={() => setActivePhaseId(PHASES[Math.max(0, activeIdx - 1)].id)}
          >
            ← {activeIdx > 0 ? `Phase ${PHASES[activeIdx - 1].num}: ${PHASES[activeIdx - 1].shortLabel}` : 'Start of rollout'}
          </button>
          <button
            type="button"
            className="vh-phase-step-btn"
            disabled={activeIdx === PHASES.length - 1}
            onClick={() => setActivePhaseId(PHASES[Math.min(PHASES.length - 1, activeIdx + 1)].id)}
          >
            {activeIdx < PHASES.length - 1
              ? `Phase ${PHASES[activeIdx + 1].num}: ${PHASES[activeIdx + 1].shortLabel} →`
              : 'All 6 phases complete'}
          </button>
        </div>
      </div>
    </div>
  );
};
