import React, { useState } from 'react';

type CraftTabId = 'anatomy' | 'dataviz' | 'filters' | 'agent';
type TileState = 'default' | 'hover' | 'focused';
type BulletMode = 'both' | 'onplan' | 'over';
type HierarchyLevel = 'group' | 'channel' | 'customer';
type ProductBranch = 'all' | 'kombucha' | 'sparkling';
type AgentStep = 'global' | 'scoped' | 'applied';

const CRAFT_TABS: { id: CraftTabId; label: string; specRef: string }[] = [
  { id: 'anatomy', label: 'Tile anatomy', specRef: 'C1–C5' },
  { id: 'dataviz', label: '120% bullet & variance', specRef: 'Data viz' },
  { id: 'filters', label: 'Hierarchy filters', specRef: 'F1–F2' },
  { id: 'agent', label: 'Scope-swap & telemetry', specRef: 'Phase 3B' },
];

const TILE_CONTRACTS = [
  {
    code: 'C1',
    rule: 'Title links to source page',
    detail: 'Clicking “Trade spend vs plan →” opens the Promotions ledger with active Customer, Product Group, and Date filters preserved.',
  },
  {
    code: 'C2',
    rule: 'Inline (i) definition & freshness',
    detail: 'Exposes plain-English formula, governed catalog source, and last refresh timestamp so users never cross-check in Excel.',
  },
  {
    code: 'C3',
    rule: 'Hover-only arrange handles',
    detail: 'Drag grip and corner resize handle appear on hover or keyboard focus, keeping the resting dashboard visually calm.',
  },
  {
    code: 'C4',
    rule: 'Rainbow focus ring from 0-to-1 sketch',
    detail: 'Scoped AI selection applies a muted rainbow border—carried straight from the original pen-on-paper note “gradient color as a sign of selection.”',
  },
  {
    code: 'C5',
    rule: 'Container-query safe minimums',
    detail: 'Each tile type declares a minimum column span on the 12-column grid so opening the push-style Agent panel never squashes charts.',
  },
];

const VARIANCE_ROWS = [
  { account: 'Kroger', delta: 40, formatted: '+$40K', status: 'Over plan' },
  { account: 'Publix', delta: 40, formatted: '+$40K', status: 'Over plan' },
  { account: 'Albertsons', delta: 18, formatted: '+$18K', status: 'Over plan' },
  { account: 'Target', delta: -10, formatted: '−$10K', status: 'Under plan' },
  { account: 'Whole Foods', delta: -24, formatted: '−$24K', status: 'Under plan' },
];

const HIERARCHY_DATA: Record<
  HierarchyLevel,
  { label: string; summary: string; nodes: { name: string; meta: string }[] }
> = {
  group: {
    label: 'Level 1 · Customer group',
    summary: 'Rolls up banners under parent buying groups for executive and finance reviews.',
    nodes: [
      { name: 'National Grocery', meta: '14 banners · $1.84M spend' },
      { name: 'Mass & Club', meta: '4 banners · $920K spend' },
      { name: 'Natural & Specialty', meta: '9 banners · $590K spend' },
    ],
  },
  channel: {
    label: 'Level 2 · Channel',
    summary: 'Slices trade rate and deductions by route to market (grocery, natural, club, foodservice).',
    nodes: [
      { name: 'Conventional Grocery', meta: '18 accounts · 94% of plan' },
      { name: 'Natural Channel', meta: '7 accounts · 86% of plan' },
      { name: 'Club', meta: '2 accounts · 108% of plan' },
    ],
  },
  customer: {
    label: 'Level 3 · Customer',
    summary: 'Targets individual retailer accounts for trade promotion managers and deduction analysts.',
    nodes: [
      { name: 'Kroger', meta: '108% of plan · +$40K variance' },
      { name: 'Walmart', meta: '112% of plan · 2 promos flagged' },
      { name: 'Target', meta: '89% of plan · −$10K variance' },
    ],
  },
};

const PRODUCT_BRANCHES: Record<ProductBranch, { label: string; breadcrumb: string; skuCount: string }> = {
  all: {
    label: 'All Beverages',
    breadcrumb: 'Beverages (All groups)',
    skuCount: '42 SKUs in scope',
  },
  kombucha: {
    label: 'Kombucha',
    breadcrumb: 'Beverages › Kombucha › Original, Ginger, Berry',
    skuCount: '18 SKUs in scope',
  },
  sparkling: {
    label: 'Sparkling Water',
    breadcrumb: 'Beverages › Sparkling Water › Citrus, Unflavored',
    skuCount: '24 SKUs in scope',
  },
};

const AGENT_TELEMETRY = [
  {
    event: 'ask_submitted',
    trigger: 'User submits a global prompt or tile-scoped question',
    why: 'Separates broad exploratory prompts from tile-triggered variance checks.',
  },
  {
    event: 'scope_changed / scope_cleared',
    trigger: 'Agent swaps focus to a new tile or returns to full-tab scope',
    why: 'Verifies whether users stay in one thread while inspecting multiple tiles.',
  },
  {
    event: 'citation_clicked',
    trigger: 'User opens a source record or catalog citation inside an answer',
    why: 'Measures trust verification behavior (hypothesis H3).',
  },
  {
    event: 'card_edit_applied / card_edit_undone',
    trigger: 'User confirms a previewed tile edit or clicks Undo on the receipt',
    why: 'Tracks acceptance rate and rollback frequency for human-in-the-loop edits.',
  },
  {
    event: 'panel_closed / thread_new',
    trigger: 'User dismisses the push side panel or starts a clean thread',
    why: 'Measures session depth and whether the push layout disrupts reading flow.',
  },
];

export const VividlyCraftShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CraftTabId>('anatomy');
  const [tileState, setTileState] = useState<TileState>('focused');
  const [infoOpen, setInfoOpen] = useState<boolean>(false);
  const [bulletMode, setBulletMode] = useState<BulletMode>('both');
  const [hierarchyLevel, setHierarchyLevel] = useState<HierarchyLevel>('group');
  const [productBranch, setProductBranch] = useState<ProductBranch>('kombucha');
  const [hasTileOverride, setHasTileOverride] = useState<boolean>(true);
  const [agentStep, setAgentStep] = useState<AgentStep>('scoped');

  const activeHierarchy = HIERARCHY_DATA[hierarchyLevel];
  const activeProduct = PRODUCT_BRANCHES[productBranch];

  return (
    <div className="vh-craft" aria-label="Vividly Hub system craft interactive showcase">
      <div className="vh-craft__tabs" role="tablist" aria-label="System craft areas">
        {CRAFT_TABS.map((tab) => {
          const isSelected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`vh-craft__tab${isSelected ? ' is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="vh-craft__tab-ref">{tab.specRef}</span>
              <span className="vh-craft__tab-label">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="vh-craft__panel" role="tabpanel">
        {/* TAB 1: SHARED TILE ANATOMY */}
        {activeTab === 'anatomy' && (
          <div className="vh-craft__body">
            <div className="vh-craft__header">
              <div>
                <h3 className="vh-craft__title">One shared Prism tile component (C1–C5)</h3>
                <p className="vh-craft__lead">
                  Toggle the resting, hover, and AI-focused states below—or click the <strong>(i)</strong> button inside the tile—to inspect how one component carries definition, source navigation, grid handles, and scoped AI focus without visual clutter.
                </p>
              </div>
              <div className="mdb-segmented" role="group" aria-label="Tile interaction state">
                {(
                  [
                    { id: 'default', label: 'Default' },
                    { id: 'hover', label: 'Hover' },
                    { id: 'focused', label: 'AI Focused' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`mdb-segmented__btn${tileState === s.id ? ' is-active' : ''}`}
                    onClick={() => setTileState(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="vh-craft__split">
              {/* Live Prism Tile Specimen */}
              <div className="vh-craft__stage">
                <div
                  className={`vh-specimen-tile vh-specimen-tile--${tileState}`}
                  aria-label={`Live tile preview in ${tileState} state`}
                >
                  {tileState === 'hover' && (
                    <div className="vh-specimen-tile__drag" aria-hidden="true">
                      ⋮⋮ Drag to reorder
                    </div>
                  )}

                  <div className="vh-specimen-tile__top">
                    <div className="vh-specimen-tile__title-row">
                      <span className="vh-specimen-tile__title">
                        Trade spend vs plan <span aria-hidden="true">→</span>
                      </span>
                      <button
                        type="button"
                        className={`vh-specimen-tile__icon-btn${infoOpen ? ' is-active' : ''}`}
                        onClick={() => setInfoOpen((prev) => !prev)}
                        aria-expanded={infoOpen}
                        aria-label="Toggle tile metric definition and refresh metadata"
                      >
                        i
                      </button>
                    </div>
                    <div className="vh-specimen-tile__actions">
                      <button
                        type="button"
                        className={`vh-specimen-tile__ai-btn${tileState === 'focused' ? ' is-active' : ''}`}
                        onClick={() =>
                          setTileState((prev) => (prev === 'focused' ? 'default' : 'focused'))
                        }
                        aria-pressed={tileState === 'focused'}
                      >
                        {tileState === 'focused' ? 'In Agent scope' : 'Ask AI'}
                      </button>
                    </div>
                  </div>

                  {infoOpen && (
                    <div className="vh-specimen-popover" role="region" aria-label="Metric definition">
                      <div className="vh-specimen-popover__row">
                        <span className="vh-specimen-popover__k">Formula</span>
                        <span className="vh-specimen-popover__v vh-tabular">
                          actual_spend / planned_spend × 100
                        </span>
                      </div>
                      <div className="vh-specimen-popover__row">
                        <span className="vh-specimen-popover__k">Dataset</span>
                        <span className="vh-specimen-popover__v">
                          Spend (actual vs. plan vs. budget)
                        </span>
                      </div>
                      <div className="vh-specimen-popover__row">
                        <span className="vh-specimen-popover__k">Freshness</span>
                        <span className="vh-specimen-popover__v vh-tabular">
                          Refreshed 4 min ago · YTD 2026
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="vh-specimen-tile__metric">
                    <span className="vh-specimen-tile__value vh-tabular">91%</span>
                    <span className="vh-specimen-tile__sub vh-tabular">
                      $3.05M actual of $3.35M plan · −$300K under plan
                    </span>
                  </div>

                  {/* Mini 120% track preview inside tile */}
                  <div className="vh-bullet__track" aria-hidden="true">
                    <div className="vh-bullet__fill vh-bullet__fill--ok" style={{ width: '75.8%' }} />
                    <div className="vh-bullet__plan-mark" style={{ left: '83.3%' }} />
                  </div>
                  <div className="vh-specimen-tile__foot vh-tabular">
                    <span>0%</span>
                    <span>Plan 100%</span>
                    <span>120%</span>
                  </div>

                  {tileState === 'hover' && (
                    <div className="vh-specimen-tile__resize" aria-hidden="true">
                      Resize ↘
                    </div>
                  )}
                </div>

                <p className="vh-craft__caption">
                  {tileState === 'default' &&
                    'Resting state: quiet single-elevation card with filter-preserving source link, inline (i) definition, and zero layout chrome.'}
                  {tileState === 'hover' &&
                    'Hover / keyboard focus: top drag grip and corner resize affordances reveal smoothly while snapping to 12-column grid minimums.'}
                  {tileState === 'focused' &&
                    'AI Focused state: muted rainbow gradient border anchors the tile being discussed in the push-style Vividly Agent panel—traced directly to the 0-to-1 paper sketch.'}
                </p>
              </div>

              {/* C1-C5 Contract Specification List */}
              <ol className="vh-craft__spec-list">
                {TILE_CONTRACTS.map((item) => (
                  <li key={item.code} className="vh-craft__spec-row">
                    <span className="vh-craft__spec-code vh-tabular">{item.code}</span>
                    <div>
                      <strong className="vh-craft__spec-title">{item.rule}</strong>
                      <p className="vh-craft__spec-detail">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* TAB 2: 120% OVERSPEND BULLET & VARIANCE */}
        {activeTab === 'dataviz' && (
          <div className="vh-craft__body">
            <div className="vh-craft__header">
              <div>
                <h3 className="vh-craft__title">120% overspend scale &amp; diverging variance bars</h3>
                <p className="vh-craft__lead">
                  Standard 0–100% progress bars clip the exact moment a promotion goes over budget. Extending the track to <strong>120%</strong> with a fixed 100% plan line lets overspend breathe visually—paired with explicit text labels so status never relies on color alone.
                </p>
              </div>
              <div className="mdb-segmented" role="group" aria-label="Bullet bar comparison mode">
                {(
                  [
                    { id: 'both', label: 'Compare both' },
                    { id: 'onplan', label: 'On plan (91%)' },
                    { id: 'over', label: 'Overspent (108%)' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    className={`mdb-segmented__btn${bulletMode === mode.id ? ' is-active' : ''}`}
                    onClick={() => setBulletMode(mode.id)}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="vh-craft__viz-grid">
              {/* 120% Bullet Track Demo */}
              <div className="vh-craft__viz-panel">
                <span className="vh-craft__subhead">Bullet track scaled to 120%</span>

                {(bulletMode === 'both' || bulletMode === 'onplan') && (
                  <div className="vh-bullet">
                    <div className="vh-bullet__top">
                      <strong className="vh-bullet__name">Portfolio YTD spend vs plan</strong>
                      <span className="vh-bullet__status vh-bullet__status--ok vh-tabular">
                        91% · On plan (−$300K)
                      </span>
                    </div>
                    <div className="vh-bullet__track">
                      <div className="vh-bullet__fill vh-bullet__fill--ok" style={{ width: '75.8%' }} />
                      <div className="vh-bullet__plan-mark" style={{ left: '83.3%' }} />
                    </div>
                    <div className="vh-bullet__scale vh-tabular">
                      <span>0%</span>
                      <span>100% plan ($3.35M)</span>
                      <span>120%</span>
                    </div>
                  </div>
                )}

                {(bulletMode === 'both' || bulletMode === 'over') && (
                  <div className="vh-bullet">
                    <div className="vh-bullet__top">
                      <strong className="vh-bullet__name">Club channel Q3 spend vs plan</strong>
                      <span className="vh-bullet__status vh-bullet__status--over vh-tabular">
                        108% · Overspent (+$270K over)
                      </span>
                    </div>
                    <div className="vh-bullet__track">
                      <div className="vh-bullet__fill vh-bullet__fill--over" style={{ width: '90%' }} />
                      <div className="vh-bullet__plan-mark" style={{ left: '83.3%' }} />
                    </div>
                    <div className="vh-bullet__scale vh-tabular">
                      <span>0%</span>
                      <span>100% plan ($3.35M)</span>
                      <span>120%</span>
                    </div>
                  </div>
                )}

                <p className="vh-craft__note">
                  Spec rule: track runs to 120% so overspend has visual room past the 100% reference line without clipping; values above 120% show an explicit overflow callout (`120%+`).
                </p>
              </div>

              {/* Diverging Customer Variance Bars */}
              <div className="vh-craft__viz-panel">
                <span className="vh-craft__subhead">Diverging spend variance by customer</span>
                <ul className="vh-variance-list">
                  {VARIANCE_ROWS.map((row) => {
                    const isOver = row.delta > 0;
                    const pct = Math.min(Math.abs(row.delta) / 45, 1) * 100;
                    return (
                      <li key={row.account} className="vh-variance-row">
                        <span className="vh-variance-row__name">{row.account}</span>
                        <div className="vh-variance-row__axis" aria-hidden="true">
                          <div className="vh-variance-row__neg">
                            {!isOver && (
                              <span
                                className="vh-variance-row__bar vh-variance-row__bar--under"
                                style={{ width: `${pct}%` }}
                              />
                            )}
                          </div>
                          <span className="vh-variance-row__zero" />
                          <div className="vh-variance-row__pos">
                            {isOver && (
                              <span
                                className="vh-variance-row__bar vh-variance-row__bar--over"
                                style={{ width: `${pct}%` }}
                              />
                            )}
                          </div>
                        </div>
                        <span
                          className={`vh-variance-row__val vh-tabular ${
                            isOver ? 'is-over' : 'is-under'
                          }`}
                        >
                          {row.formatted} · {row.status}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="vh-craft__note">
                  Backed by null-safe <code>spend_variance</code> so promotions without a planned baseline still rank cleanly instead of dropping out.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: HIERARCHY FILTERS & OVERRIDE SAFETY */}
        {activeTab === 'filters' && (
          <div className="vh-craft__body">
            <div className="vh-craft__header">
              <div>
                <h3 className="vh-craft__title">Global hierarchy filters (F1 / F2) &amp; override safety</h3>
                <p className="vh-craft__lead">
                  CPG organizations slice the same dollars by buying group, route-to-market channel, or individual banner—and by multi-level brand trees. Global filters cascade to every tile, while any intentional per-tile date override surfaces a calm inline warning with one-click reset.
                </p>
              </div>
            </div>

            <div className="vh-craft__filter-demo">
              {/* Simulated Global Bar */}
              <div className="vh-filter-bar">
                <div className="vh-filter-bar__group">
                  <span className="vh-filter-bar__label">Customer view level (F1)</span>
                  <div className="mdb-segmented" role="group" aria-label="Customer hierarchy level">
                    {(
                      [
                        { id: 'group', label: 'L1 · Group' },
                        { id: 'channel', label: 'L2 · Channel' },
                        { id: 'customer', label: 'L3 · Customer' },
                      ] as const
                    ).map((lvl) => (
                      <button
                        key={lvl.id}
                        type="button"
                        className={`mdb-segmented__btn${hierarchyLevel === lvl.id ? ' is-active' : ''}`}
                        onClick={() => setHierarchyLevel(lvl.id)}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="vh-filter-bar__group">
                  <span className="vh-filter-bar__label">Product group tree (F2)</span>
                  <div className="mdb-segmented" role="group" aria-label="Product group branch">
                    {(
                      [
                        { id: 'all', label: 'All Beverages' },
                        { id: 'kombucha', label: 'Kombucha' },
                        { id: 'sparkling', label: 'Sparkling' },
                      ] as const
                    ).map((branch) => (
                      <button
                        key={branch.id}
                        type="button"
                        className={`mdb-segmented__btn${productBranch === branch.id ? ' is-active' : ''}`}
                        onClick={() => setProductBranch(branch.id)}
                      >
                        {branch.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Scope Readout */}
              <div className="vh-filter-scope">
                <div className="vh-filter-scope__col">
                  <span className="vh-craft__subhead">{activeHierarchy.label}</span>
                  <p className="vh-craft__note">{activeHierarchy.summary}</p>
                  <ul className="vh-filter-nodes">
                    {activeHierarchy.nodes.map((node) => (
                      <li key={node.name} className="vh-filter-nodes__item">
                        <strong>{node.name}</strong>
                        <span className="vh-tabular">{node.meta}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="vh-filter-scope__col">
                  <span className="vh-craft__subhead">Product tree &amp; date override guardrail</span>
                  <div className="vh-filter-tree-readout">
                    <strong>{activeProduct.breadcrumb}</strong>
                    <span className="vh-tabular">{activeProduct.skuCount} · Date: Current year 2026</span>
                  </div>

                  <div className={`vh-override-banner${hasTileOverride ? ' is-warn' : ''}`}>
                    {hasTileOverride ? (
                      <>
                        <span>
                          <strong>1 tile is on its own date range</strong> (Deduction aging locked to Q4 2025) — all other 8 tiles follow Current year 2026.
                        </span>
                        <button
                          type="button"
                          className="vh-override-banner__btn"
                          onClick={() => setHasTileOverride(false)}
                        >
                          Reset all
                        </button>
                      </>
                    ) : (
                      <>
                        <span>
                          <strong>All 9 tiles aligned</strong> to Current year 2026, {activeHierarchy.label.split(' · ')[1]}, and {activeProduct.label}.
                        </span>
                        <button
                          type="button"
                          className="vh-override-banner__btn"
                          onClick={() => setHasTileOverride(true)}
                        >
                          Simulate override
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AI SCOPE-SWAP & TELEMETRY */}
        {activeTab === 'agent' && (
          <div className="vh-craft__body">
            <div className="vh-craft__header">
              <div>
                <h3 className="vh-craft__title">Scoped conversation swap, preview-before-apply &amp; Mixpanel contract</h3>
                <p className="vh-craft__lead">
                  Clicking the AI trigger on any tile swaps scope inside the same push-style side panel rather than spawning orphaned chats. Every proposed tile edit previews before writing, returns an Undo receipt, and emits a clean Mixpanel event schema.
                </p>
              </div>
              <div className="mdb-segmented" role="group" aria-label="Agent scope-swap step">
                {(
                  [
                    { id: 'global', label: '1. Global scope' },
                    { id: 'scoped', label: '2. Tile scope-swap' },
                    { id: 'applied', label: '3. Preview & Undo' },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`mdb-segmented__btn${agentStep === st.id ? ' is-active' : ''}`}
                    onClick={() => setAgentStep(st.id)}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="vh-agent-flow">
              <div className="vh-agent-flow__card">
                <span className="vh-craft__subhead">
                  {agentStep === 'global' && 'Step 1 · Global tab context (Finance · YTD 2026)'}
                  {agentStep === 'scoped' && 'Step 2 · Scope swapped to “Trade spend vs plan” (rainbow ring active)'}
                  {agentStep === 'applied' && 'Step 3 · Preview confirmed → Card updated with Undo receipt'}
                </span>
                {agentStep === 'global' && (
                  <p className="vh-agent-flow__msg">
                    <strong>Scope:</strong> Finance tab · All customers · YTD 2026. User asks <em>“What needs my attention today?”</em> Agent summarizes top variances across Kroger, Walmart, and open deduction aging—each number citing its governed dataset.
                  </p>
                )}
                {agentStep === 'scoped' && (
                  <p className="vh-agent-flow__msg">
                    <strong>Scope swap:</strong> User clicks the AI button on <em>Trade spend vs plan (91%)</em>. The panel stays open, appends a quiet divider <code>Scope switched → Trade spend vs plan</code>, highlights the tile with its muted rainbow border, and offers one-tap prompts: <em>“Why is Trade spend vs plan at 91%?”</em> and <em>“Compare to last year.”</em>
                  </p>
                )}
                {agentStep === 'applied' && (
                  <p className="vh-agent-flow__msg">
                    <strong>Preview-before-apply:</strong> User asks to add a Last Year comparison series. Agent renders a side-by-side preview of the modified tile and waits for confirmation. Clicking <strong>Apply change</strong> updates the tile and displays an inline receipt: <code>Card updated · Undo</code>—emitting <code>card_edit_applied</code> (or <code>card_edit_undone</code> if reverted).
                  </p>
                )}
              </div>

              <div className="vh-table-wrap">
                <table className="vh-table">
                  <thead>
                    <tr>
                      <th>Mixpanel / FullStory event</th>
                      <th>When it fires</th>
                      <th>Product signal measured</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AGENT_TELEMETRY.map((row) => (
                      <tr key={row.event}>
                        <td className="vh-table__key vh-tabular">
                          <code>{row.event}</code>
                        </td>
                        <td>{row.trigger}</td>
                        <td className="vh-table__strong">{row.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
