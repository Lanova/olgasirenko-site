import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CaseExecutiveSummary, type BriefRow } from './CaseExecutiveSummary';
import { VividlyPromotionsPrototype } from './VividlyPromotionsPrototype';

type ReelFrameId =
  | 'list'
  | 'tooltip'
  | 'need-me'
  | 'bulk'
  | 'drawer'
  | 'columns'
  | 'calendar';

interface ReelFrame {
  id: ReelFrameId;
  code: string;
  label: string;
  caption: string;
}

const REEL_FRAMES: ReelFrame[] = [
  {
    id: 'list',
    code: '01',
    label: 'List — default',
    caption:
      'One Promotions workspace with status as a filter chip, inline tier progress on every submitted row, and Need my approval (56) pinned in the Status column.',
  },
  {
    id: 'tooltip',
    code: '02',
    label: 'Multi-tier approval tooltip',
    caption:
      'Hovering Tier 1 of 3 explains every tier and the exact rule that triggered it (Trade rate %, Spend rate, Duration) without opening the promotion.',
  },
  {
    id: 'need-me',
    code: '03',
    label: 'Need my approval — one tap',
    caption:
      'Tapping Need my approval narrows 223 promotions down to the 56 waiting specifically on your tier—cutting queue lookup from 3 clicks to 1.',
  },
  {
    id: 'bulk',
    code: '04',
    label: 'Mixed selection & one-step guardrail',
    caption:
      'Selecting mixed rows swaps the filter bar for exact impact counts (Approve 2, Submit 1, More, Tag). Invalid transitions stay visible with a clear one-step rule explanation.',
  },
  {
    id: 'drawer',
    code: '05',
    label: 'Approval chain drawer',
    caption:
      'Decide in place without losing your scroll position: General, Lines, Analytics, Attachments, and the Approval chain tab with Approve/Decline only on your pending tier.',
  },
  {
    id: 'columns',
    code: '06',
    label: 'Columns view',
    caption:
      'Five active workflow stages (Pending, Submitted, Approved, Running, Completed) with per-card approval tags and segmented tier progress bars.',
  },
  {
    id: 'calendar',
    code: '07',
    label: 'Calendar view',
    caption:
      'Customer timeline view over the same dataset with live committed spend KPIs, Need my approval toggle, and status color coding.',
  },
];

type CompareTab = 'where' | 'finding';

const FULL_BRIEF: BriefRow[] = [
  {
    label: 'Context',
    text: 'Vividly is a trade promotion management platform for CPG brands. Sales and trade marketing teams plan promotions with retailers and distributors, and every promotion that commits trade spend goes through multi-tier approval (Manager → Director → VP) before it runs.',
  },
  {
    label: 'The problem',
    text: 'The product modeled each promotion status as its own page: Submission, Approval, Cancelled, Declined, Closed Promotions, and Open/Close Lines each lived apart from the main Promotions view—scattering one lifecycle across seven surfaces.',
  },
  {
    label: 'My role',
    text: 'Product Designer owning problem framing, interaction model, approval-state logic, Prism (MUI v6 / Material 3) prototype, engineering handoff, and the gated sunset plan for the six legacy pages.',
  },
  {
    label: 'Partners',
    text: 'Product Management, Platform Engineering, and Customer Experience (CX).',
  },
];

const METRICS_ROWS = [
  {
    measure: 'Pages an approver works across',
    before: '7',
    after: '1',
    delta: '6 legacy status pages retired',
  },
  {
    measure: 'Clicks to reach “what needs me”',
    before: '3',
    after: '1',
    delta: 'One-tap filter & saved view',
  },
  {
    measure: 'Time to find and act on an approval',
    before: '~15 s',
    after: '1–3 s',
    delta: '5–15× faster queue triage',
  },
];

const PROBLEM_COSTS = [
  {
    title: 'Navigation tax',
    body: 'To answer “what needs me?” a user had to know which status page held it, navigate there, and then filter it—three clicks and a context switch before any decision.',
  },
  {
    title: 'No sense of the chain',
    body: 'A page could tell you a promotion was submitted, but not which tier it was waiting on, which spend rule triggered that tier, or whether you had already signed your part.',
  },
  {
    title: 'Learned confusion',
    body: 'Users complained about the lock icon used for closed state, and newer users did not know the separate status pages existed, keeping approval adoption narrow.',
  },
];

const DECISIONS = [
  {
    decision: 'Where “my queue” lives',
    choice: '“Need my approval” pinned at the top of the Status filter, one tap',
    tradeoff:
      'Gave up a dedicated inbox page. A separate page would have re-created the problem; a filter composes with customer, product, date, and hierarchy filters.',
  },
  {
    decision: 'When a promo counts as Approved',
    choice: 'Stays in Submitted until every required tier signs off',
    tradeoff:
      'Gave up simpler status logic. Showing “Approved” after Tier 1 would have told VPs the work was done when their sign-off was still required.',
  },
  {
    decision: 'What intermediate approvers see',
    choice: 'Tag renamed from “Approved by you” to “Awaiting next tier”',
    tradeoff:
      'Gave up personal credit on the card. The tag now describes the promotion’s state rather than the viewer’s past action, matching the reframe.',
  },
  {
    decision: 'Vocabulary across the product',
    choice: '“Level” renamed to “Tier” across approval UI and copy',
    tradeoff:
      'Accepted short-term churn in Figma and copy. “Level” collided with promotion hierarchy levels.',
  },
  {
    decision: 'Cancelled & Declined in Card view',
    choice: 'Visible but disabled, labelled “List view only”',
    tradeoff:
      'Gave up full parity in Columns view. Hiding those statuses would have made users think historical data was lost when the legacy pages went away.',
  },
  {
    decision: 'High-volume approval queues',
    choice: 'Bulk approve, decline, cancel, and tag from a contextual bar',
    tradeoff:
      'Gave up per-item review friction. Confirmation modals guard destructive actions (Decline, Cancel) and backward moves only.',
  },
  {
    decision: 'Sunset sequencing',
    choice: 'Close every legacy use case in the main view first, remove pages second',
    tradeoff:
      'Gave up raw speed. A gated acceptance ticket made “can every task be done here?” the bar instead of an arbitrary ship date.',
  },
];

const SOLUTION_PILLARS = [
  {
    title: 'Filters brought forward',
    body: 'Status, Approval Role, Date, Customer, Product, and Product Group sit as chips directly under the page header. “Need my approval” is a pinned banner in the Status picker with a live count; turning it on auto-selects Submitted.',
  },
  {
    title: 'State on the card and row',
    body: 'Submitted items carry “Needs your approval” or “Awaiting next tier” tags and a segmented tier bar with a hover tooltip showing every tier’s triggering rule—so an approver reads chain progress without opening anything.',
  },
  {
    title: 'Decide in the drawer',
    body: 'The Promotion side drawer brings General, Lines, Analytics (Spend, Forecast Lift, Expected ROI), Attachments, and Approval Chain together. Approve and Decline appear only on the tier row that belongs to you.',
  },
  {
    title: 'Honest feedback',
    body: 'Approving an intermediate tier keeps the promotion in Submitted and confirms “Approved at Tier 2, waiting on VP.” Only the final required approver moves the promotion to Approved.',
  },
  {
    title: 'Clear the queue in one pass',
    body: 'Multi-select swaps the filter bar for a contextual bulk bar showing exact counts (e.g., Approve 2, Submit 1) and enforces one-step state-machine transitions with inline teaching tooltips.',
  },
  {
    title: 'Return to your setup',
    body: 'Saved views persist filters, sort order, row density, and calendar grouping, so “My Approvals” stays one click away on every visit.',
  },
  {
    title: 'Reach beyond the app',
    body: 'A daily digest email mirrors the approver’s queue sorted by deadline urgency, with a single deep-link CTA straight back into the filtered Promotions view.',
  },
];

const LEADERSHIP_ITEMS = [
  {
    title: 'Reframing the brief',
    body: 'Moved the conversation from “redesign the Approval page” to “remove the need for status pages,” putting a platform simplification on the roadmap nobody had originally asked for.',
  },
  {
    title: 'Designing the logic, not just the UI',
    body: 'Specified approval rules as derived states (needsMyApproval, approvedByMe, fully approved) and edge cases so Product and Engineering resolved behavior early instead of in QA.',
  },
  {
    title: 'Language as system design',
    body: 'Renaming Level to Tier and “Approved by you” to “Awaiting next tier” eliminated collisions with promotion hierarchy and made every status label describe the object consistently.',
  },
  {
    title: 'De-risking the sunset',
    body: 'Turned “can we delete these pages?” into a gated acceptance story: every Cancel, Decline, Submission, and Approval use case had to work in the main view first.',
  },
  {
    title: 'Thinking past the screen',
    body: 'Designed the daily digest email and in-app guidance as part of the core feature so adoption didn’t depend on training.',
  },
];

const STACK_TOOLS = [
  {
    name: 'Claude + MUI (Prism)',
    role: 'Interactive prototyping & production design system',
    detail:
      'Built high-fidelity stateful prototypes on Prism (MUI v6 / Material 3) to validate multi-tier transitions, mixed bulk selections, and keyboard flows directly in code.',
    logos: [
      { src: '/images/case/vividly/tools/claude.svg', alt: 'Claude logo' },
      { src: '/images/case/vividly/tools/mui.svg', alt: 'Material UI logo' },
    ],
  },
  {
    name: 'Gong',
    role: 'Customer discovery & executive approver interviews',
    detail:
      'Reviewed sales and CX call recordings with CPG directors and VPs to map how senior approvers triage queues between meetings and where status pages caused drop-off.',
    logos: [{ src: '/images/case/vividly/tools/gong.svg', alt: 'Gong logo' }],
  },
  {
    name: 'Stonly',
    role: 'In-app guidance & sunset transition cues',
    detail:
      'Paired the unified workspace rollout with targeted, non-blocking transition guides directing legacy status-page visitors to saved views and one-tap approval filters.',
    logos: [{ src: '/images/case/vividly/tools/stonly.svg', alt: 'Stonly logo' }],
  },
  {
    name: 'Mixpanel + FullStory',
    role: 'Funnel telemetry & session replay',
    detail:
      'Tracked time-to-first-approval, click depth before action, bulk transition usage, and legacy status-page traffic decline to verify readiness for the gated sunset.',
    logos: [
      { src: '/images/case/vividly/tools/mixpanel.svg', alt: 'Mixpanel logo' },
      { src: '/images/case/vividly/tools/fullstory.svg', alt: 'FullStory logo' },
    ],
  },
];

interface WalkthroughReelProps {
  onZoomCalendar: () => void;
}

const PromotionsWalkthroughReel: React.FC<WalkthroughReelProps> = ({
  onZoomCalendar,
}) => {
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % REEL_FRAMES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [playing]);

  const active = REEL_FRAMES[frameIndex];

  const handleSelectFrame = (idx: number) => {
    setFrameIndex(idx);
    setPlaying(false);
  };

  return (
    <figure
      className="vp-reel"
      aria-label="Animated product walkthrough of the unified Promotions workspace"
    >
      <div className="vp-reel__stage">
        {/* Shared Prism App Shell Chrome */}
        {active.id !== 'calendar' ? (
          <div className="vp-app-mock">
            {/* Top Bar */}
            <div className="vp-app-top">
              <div className="vp-app-top__left">
                <span className="vp-app-burger" aria-hidden="true">
                  ☰
                </span>
                <span className="vup-brand-bars" aria-hidden="true">
                  <i style={{ background: '#F59E0B' }} />
                  <i style={{ background: '#EF4444' }} />
                  <i style={{ background: '#14B8A6' }} />
                  <i style={{ background: '#3B82F6' }} />
                  <i style={{ background: '#6366F1' }} />
                </span>
                <span className="vp-app-org">Solstice Foods — North America ▾</span>
              </div>
              <div className="vp-app-top__right" aria-hidden="true">
                <span className="vp-app-help">?</span>
                <span className="vp-app-avatar">D</span>
              </div>
            </div>
            <div className="vup-accent-line" aria-hidden="true" />

            <div className="vp-app-body">
              {/* Left Dark Rail */}
              <aside className="vp-app-rail" aria-hidden="true">
                <span className="vp-rail-item">Overview</span>
                <span className="vp-rail-item">Business</span>
                <span className="vp-rail-item is-active">Promotions</span>
                <span className="vp-rail-item">Manage</span>
                <span className="vp-rail-item">Insights</span>
              </aside>

              {/* Main Workspace Content */}
              <div className="vp-app-main">
                {/* Page Header Row */}
                <div className="vp-app-head">
                  <div className="vp-app-head__left">
                    <strong className="vp-app-title">Promotions</strong>
                    <span className="vp-app-select">
                      View: <b>{active.id === 'columns' ? 'Columns' : 'List'} ▾</b>
                    </span>
                  </div>
                  <div className="vp-app-head__right">
                    <span className="vp-app-btn-primary">+ Add</span>
                    <span className="vp-app-btn-text">↑ Upload</span>
                    <span className="vp-app-btn-text">↓ Download</span>
                  </div>
                </div>

                {/* Filter / Contextual Bulk Bar */}
                {active.id === 'bulk' ? (
                  <div className="vp-app-bulkbar">
                    <span className="vp-app-bulkbar__sel vh-tabular">
                      ☑ <strong>3 selected</strong> ·{' '}
                      <span className="vp-teal-link">Select all 223 promotions</span>
                    </span>
                    <div className="vp-app-bulkbar__acts">
                      <span className="vp-app-bulk-btn is-primary">Approve 2</span>
                      <span className="vp-app-bulk-btn">Submit 1</span>
                      <span className="vp-app-bulk-btn is-open">More ▾</span>
                      <span className="vp-app-bulk-btn">Tag</span>
                    </div>
                  </div>
                ) : (
                  <div className="vp-app-filters">
                    <span className="vp-app-search">⌕ Search</span>
                    <span className="vp-app-filter-btn">Filter</span>
                    <span
                      className={`vp-app-chip${
                        active.id === 'need-me' ? ' is-selected' : ''
                      }`}
                    >
                      Status{active.id === 'need-me' ? ': Submitted' : ''} ▾ ×
                    </span>
                    <span className="vp-app-chip">Customer ▾ ×</span>
                    <span className="vp-app-chip">Product Group ▾ ×</span>
                    <span className="vp-app-chip">Event Date ▾ ×</span>
                    <span className="vp-app-sort">Sort by: Start Date ▾</span>
                  </div>
                )}

                {/* Frame-specific Content Surface */}
                {active.id === 'columns' ? (
                  <div className="vp-reel-cols">
                    {[
                      {
                        title: 'PENDING',
                        count: 58,
                        tone: 'is-pending',
                        cards: [
                          {
                            name: 'Q1 Endcap Reset — Kroger',
                            meta: 'Kroger · $14,000',
                            tag: '',
                            tiers: '',
                          },
                          {
                            name: 'Q1 Rollback Support — Meijer',
                            meta: 'Meijer · $187,480',
                            tag: '',
                            tiers: '',
                          },
                        ],
                      },
                      {
                        title: 'SUBMITTED',
                        count: 110,
                        need: 56,
                        tone: 'is-submitted',
                        cards: [
                          {
                            name: 'Q1 Seasonal Feature — Ahold Stop & Shop',
                            meta: 'Ahold · $188,740',
                            tag: 'Needs your approval',
                            tiers: 'Tier 2 of 3',
                            amber: true,
                          },
                          {
                            name: 'Q3 Everyday Value — Whole Foods',
                            meta: 'Whole Foods · $101,370',
                            tag: 'Awaiting next tier',
                            tiers: 'Tier 2 of 3',
                            amber: false,
                          },
                        ],
                      },
                      {
                        title: 'APPROVED',
                        count: 2,
                        tone: 'is-approved',
                        cards: [
                          {
                            name: 'Q3 Basket Builder — Kroger',
                            meta: 'Kroger · $73,000',
                            tag: '',
                            tiers: '',
                          },
                        ],
                      },
                      {
                        title: 'RUNNING',
                        count: 27,
                        tone: 'is-running',
                        cards: [
                          {
                            name: 'Q2 Seasonal Feature — Costco',
                            meta: 'Costco · $83,000',
                            tag: '',
                            tiers: '',
                          },
                        ],
                      },
                      {
                        title: 'COMPLETED',
                        count: 26,
                        tone: 'is-completed',
                        cards: [
                          {
                            name: 'Q1 Club Pack — Publix',
                            meta: 'Publix · $133,000',
                            tag: '',
                            tiers: '',
                          },
                        ],
                      },
                    ].map((col) => (
                      <div key={col.title} className={`vp-reel-col ${col.tone}`}>
                        <div className="vp-reel-col__head">
                          <span className="vh-tabular">
                            {col.title} <b>{col.count}</b>
                          </span>
                          {col.need && (
                            <span className="vp-reel-col__need vh-tabular">
                              Need my approval {col.need}
                            </span>
                          )}
                        </div>
                        <div className="vp-reel-col__body">
                          {col.cards.map((c) => {
                            const isAmber = 'amber' in c && Boolean(c.amber);
                            return (
                            <div
                              key={c.name}
                              className={`vp-reel-card${isAmber ? ' is-need' : ''}`}
                            >
                              <strong className="vp-reel-card__name">{c.name}</strong>
                              <span className="vp-reel-card__meta vh-tabular">
                                {c.meta}
                              </span>
                              {c.tag && (
                                <span
                                  className={`vp-reel-card__tag${
                                    isAmber ? ' is-amber' : ''
                                  }`}
                                >
                                  {c.tag}
                                </span>
                              )}
                              {c.tiers && (
                                <span className="vp-reel-card__tier vh-tabular">
                                  ••• {c.tiers}
                                </span>
                              )}
                            </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="vp-reel-table-zone">
                    <table className="vp-reel-table">
                      <thead>
                        <tr>
                          <th style={{ width: '28px' }} aria-label="Select" />
                          <th>Promotion</th>
                          <th>Customer</th>
                          <th>
                            <span className="vp-th-status">
                              Status{' '}
                              <span
                                className={`vp-need-pill vh-tabular${
                                  active.id === 'need-me' ? ' is-active' : ''
                                }`}
                              >
                                ⏱ Need my approval <b>56</b>
                              </span>
                            </span>
                          </th>
                          <th>Duration</th>
                          <th className="vp-num">Expected Spend</th>
                          <th className="vp-num">Trade Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            checked: active.id === 'bulk',
                            name: 'Q1 Endcap Reset — Kroger',
                            customer: 'Kroger',
                            status: 'Pending',
                            tier: '',
                            dots: 0,
                            dates: 'Jan 1 – Mar 10, 2025',
                            spend: '$14,000',
                            rate: '34.5%',
                            needMe: false,
                          },
                          {
                            checked: active.id === 'bulk',
                            highlight: active.id === 'tooltip' || active.id === 'drawer',
                            name: 'Q1 Seasonal Feature — Ahold Stop & Shop',
                            customer: 'Ahold Stop & Shop',
                            status: 'Submitted',
                            tier: 'Tier 1 of 3',
                            dots: 1,
                            dates: 'Jan 1 – Mar 12, 2025',
                            spend: '$188,740',
                            rate: '27.0%',
                            needMe: true,
                          },
                          {
                            checked: false,
                            name: 'Q1 Rollback Support — Meijer',
                            customer: 'Meijer',
                            status: 'Pending',
                            tier: '',
                            dots: 0,
                            dates: 'Jan 1 – Mar 14, 2025',
                            spend: '$187,480',
                            rate: '25.6%',
                            needMe: false,
                          },
                          {
                            checked: active.id === 'bulk',
                            name: 'Q3 Everyday Value — Whole Foods',
                            customer: 'Whole Foods',
                            status: 'Submitted',
                            tier: 'Tier 2 of 3',
                            dots: 2,
                            dates: 'Jan 11 – Mar 20, 2025',
                            spend: '$101,370',
                            rate: '27.8%',
                            needMe: true,
                          },
                          {
                            checked: false,
                            name: 'Q3 Aisle Takeover — Kroger',
                            customer: 'Kroger',
                            status: 'Submitted',
                            tier: 'Tier 2 of 3',
                            dots: 2,
                            dates: 'Jan 11 – Mar 24, 2025',
                            spend: '$98,850',
                            rate: '25.0%',
                            needMe: true,
                          },
                        ]
                          .filter((r) => active.id !== 'need-me' || r.needMe)
                          .map((row) => (
                            <tr
                              key={row.name}
                              className={`${row.checked ? 'is-checked' : ''}${
                                row.highlight ? ' is-highlight' : ''
                              }`}
                            >
                              <td>
                                <span
                                  className={`vp-check-box${
                                    row.checked ? ' is-on' : ''
                                  }`}
                                  aria-hidden="true"
                                >
                                  {row.checked ? '✓' : ''}
                                </span>
                              </td>
                              <td className="vp-promo-name">{row.name}</td>
                              <td>{row.customer}</td>
                              <td>
                                <span
                                  className={`vp-status-chip ${
                                    row.status === 'Submitted'
                                      ? 'is-submitted'
                                      : 'is-pending'
                                  }`}
                                >
                                  {row.status}
                                </span>
                                {row.tier && (
                                  <span className="vp-tier-inline vh-tabular">
                                    <span className="vp-dots" aria-hidden="true">
                                      {[1, 2, 3].map((d) => (
                                        <i
                                          key={d}
                                          className={
                                            d < row.dots
                                              ? 'is-done'
                                              : d === row.dots
                                                ? 'is-active'
                                                : ''
                                          }
                                        />
                                      ))}
                                    </span>
                                    {row.tier}
                                  </span>
                                )}
                              </td>
                              <td className="vp-muted-cell vh-tabular">{row.dates}</td>
                              <td className="vp-num vh-tabular">{row.spend}</td>
                              <td className="vp-num vh-tabular">{row.rate}</td>
                            </tr>
                          ))}
                      </tbody>
                    </table>

                    <div className="vp-reel-table-foot vh-tabular">
                      <span>
                        {active.id === 'need-me' ? '1–10 of 56' : '1–10 of 223'}
                      </span>
                      <span>Rows per page: 10 ▾</span>
                    </div>

                    {/* Frame 02: Dark Multi-Tier Approval Hover Tooltip */}
                    {active.id === 'tooltip' && (
                      <div className="vp-dark-popover vp-dark-popover--tier">
                        <div className="vp-dark-popover__kicker">
                          MULTI-TIER APPROVAL
                        </div>
                        <div className="vp-dark-tier">
                          <span className="vp-dark-num is-gold">1</span>
                          <div>
                            <div className="vp-dark-row">
                              <strong>Tier 1 — Manager</strong>
                              <span className="is-gold">Awaiting</span>
                            </div>
                            <p>
                              Triggered by <b>Trade rate %</b> below <b>30%</b>
                            </p>
                          </div>
                        </div>
                        <div className="vp-dark-tier">
                          <span className="vp-dark-num">2</span>
                          <div>
                            <div className="vp-dark-row">
                              <strong>Tier 2 — Director</strong>
                              <span>Pending</span>
                            </div>
                            <p>
                              Triggered by <b>Spend rate</b> at or above <b>$20,000</b>
                            </p>
                          </div>
                        </div>
                        <div className="vp-dark-tier">
                          <span className="vp-dark-num">3</span>
                          <div>
                            <div className="vp-dark-row">
                              <strong>Tier 3 — VP</strong>
                              <span>Pending</span>
                            </div>
                            <p>
                              Triggered by <b>Duration</b> greater than <b>90 days</b>
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Frame 04: Bulk More Menu + Disabled One-Step Rule Tooltip */}
                    {active.id === 'bulk' && (
                      <div className="vp-bulk-popover-stack">
                        <div className="vp-more-menu">
                          <div className="vp-more-item">
                            <span>Move to Pending</span>
                            <b className="vh-tabular">2</b>
                          </div>
                          <div className="vp-more-item is-disabled">
                            <span>Run</span>
                            <b className="vh-tabular">0</b>
                          </div>
                          <div className="vp-more-item is-disabled">
                            <span>Complete</span>
                            <b className="vh-tabular">0</b>
                          </div>
                          <div className="vp-more-item is-danger">
                            <span>Decline</span>
                            <b className="vh-tabular">2</b>
                          </div>
                          <div className="vp-more-item is-danger">
                            <span>Cancel</span>
                            <b className="vh-tabular">3</b>
                          </div>
                        </div>
                        <div className="vp-dark-popover vp-dark-popover--rule">
                          <strong>Only Approved promotions can run.</strong>
                          <p>
                            Approve Submitted ones first. Statuses move forward one step
                            at a time.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Frame 05: Right-Side Promotion Decision Drawer */}
                    {active.id === 'drawer' && (
                      <div className="vp-side-drawer">
                        <div className="vp-side-drawer__head">
                          <div>
                            <span className="vp-status-chip is-submitted">
                              Submitted
                            </span>
                            <strong>Q1 Seasonal Feature — Ahold Stop &amp; Shop</strong>
                            <span className="vp-muted-cell vh-tabular">
                              $188,740 Expected Spend · +157% Forecast Lift · 3.36× ROI
                            </span>
                          </div>
                        </div>
                        <div className="vp-side-drawer__tabs" aria-hidden="true">
                          <span>General</span>
                          <span>Lines (2)</span>
                          <span>Analytics</span>
                          <span className="is-active">Approval chain</span>
                        </div>
                        <div className="vp-side-drawer__tiers">
                          <div className="vp-drawer-step is-done">
                            <span className="vp-step-badge is-done" aria-hidden="true">✓</span>
                            <div className="vp-drawer-step__body">
                              <strong>Tier 1 · Manager</strong>
                              <span className="vp-drawer-step__sub">
                                Approved by M. Ortiz · Trade rate &lt; 30%
                              </span>
                            </div>
                          </div>
                          <div className="vp-drawer-step is-you">
                            <span className="vp-step-badge is-you" aria-hidden="true">2</span>
                            <div className="vp-drawer-step__body">
                              <strong>Tier 2 · Director (You)</strong>
                              <span className="vp-drawer-step__sub">
                                Needs your approval · Spend ≥ $20,000
                              </span>
                              <div className="vp-drawer-actions">
                                <span className="vp-drawer-cta is-primary">Approve</span>
                                <span className="vp-drawer-cta is-secondary">Decline</span>
                              </div>
                            </div>
                          </div>
                          <div className="vp-drawer-step">
                            <span className="vp-step-badge" aria-hidden="true">3</span>
                            <div className="vp-drawer-step__body">
                              <strong>Tier 3 · VP</strong>
                              <span className="vp-drawer-step__sub">
                                Pending prior tier · Duration &gt; 90 days
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="vp-reel-cal-btn"
            onClick={onZoomCalendar}
            aria-label="Inspect full-resolution Calendar view capture"
          >
            <img
              src="/images/case/vividly-promotions-hq.webp"
              alt="Unified Vividly Promotions Calendar view showing committed spend KPIs, Customer Gantt timeline bars, Need my approval filter, and status legend"
              className="vp-reel-cal-img"
              referrerPolicy="no-referrer"
            />
          </button>
        )}
      </div>

      {/* GIF-style Footer Strip with Step Caption & Playback Controls */}
      <figcaption className="vp-reel__bar">
        <div className="vp-reel__caption">
          <strong className="vp-reel__title vh-tabular">
            {active.code} · {active.label}
          </strong>
          <span className="vp-reel__sub">{active.caption}</span>
        </div>

        <div className="vp-reel__controls">
          <div className="vp-reel__dots" role="tablist" aria-label="Walkthrough frames">
            {REEL_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                role="tab"
                aria-selected={idx === frameIndex}
                aria-label={`${frame.code} ${frame.label}`}
                className={`vp-reel__dot${idx === frameIndex ? ' is-active' : ''}`}
                onClick={() => handleSelectFrame(idx)}
              >
                <span className="vh-tabular">{frame.code}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="vp-reel__play"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}
          >
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </figcaption>
    </figure>
  );
};

export const VividlyPromotionsCase: React.FC = () => {
  const [compareTab, setCompareTab] = useState<CompareTab>('where');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  return (
    <div className="mdb-case">
      {/* 1. Editorial Header */}
      <header className="mdb-header">
        <p className="mdb-kicker">Vividly · Product Design · Multi-Tier Approvals</p>
        <h1 id="case-page-title" className="mdb-title">
          Approval Promotions: turning seven status pages into one workspace
        </h1>
        <p className="mdb-dek">
          I reframed promotion approval from a set of destinations into a state of the
          promotion itself—collapsing seven status-specific pages into one Promotions
          workspace where approval is a filter, a card tag, and a drawer tab rather than
          a place you navigate to.
        </p>

        <CaseExecutiveSummary
          outcome="7 → 1 pages · 3 → 1 clicks to “what needs me” · ~15 s → 1–3 s to find and act on an approval (5–15× speedup)"
          role="Product Designer — problem framing, interaction model, approval-state logic, Prism prototype & sunset plan"
          scope="Columns, List & Calendar views, multi-tier approval chain drawer, mixed bulk transitions, saved views, daily digest email"
          lever="“Status is an attribute, not an address.” Reframing every legacy status page as a saved query over one dataset turned a page-redesign request into a platform simplification."
          fullBrief={FULL_BRIEF}
        />
      </header>

      {/* 2. Opening Auto-Playing Walkthrough Reel (GIF-style preview right at the start) */}
      <section className="mdb-section" aria-labelledby="vp-reel-heading">
        <div className="vh-section-head">
          <h2 id="vp-reel-heading" className="mdb-section-title">
            The unified workspace in motion
          </h2>
          <p className="mdb-body">
            Watch the seven-step walkthrough—from default List view and multi-tier hover
            rules to one-tap queue filtering, mixed bulk guardrails, the decision drawer,
            Columns, and Calendar—or scroll down to try every control interactively.
          </p>
        </div>

        <PromotionsWalkthroughReel onZoomCalendar={() => setLightboxOpen(true)} />
      </section>

      {/* 3. Context & Headline Outcomes */}
      <section className="mdb-section" aria-labelledby="vp-context-heading">
        <h2 id="vp-context-heading" className="mdb-section-title">
          High-stakes, low-frequency, time-poor
        </h2>
        <p className="mdb-body">
          Vividly is a trade promotion management platform for CPG brands. Sales and
          trade marketing teams plan promotions with retailers and distributors, and
          every promotion that commits trade spend goes through multi-tier approval
          before it runs. A promotion can require sign-off from a Manager, then a
          Director, then a VP—triggered by rules such as expected spend, spend rate,
          discount depth, or duration.
        </p>
        <p className="mdb-body">
          Approvers are usually senior leaders who visit briefly between meetings, want
          to clear their queue, and leave. Every second of hunting is friction on money
          moving, and a missed approval delays a retailer program.
        </p>

        <div className="vh-table-wrap">
          <table className="vh-table">
            <thead>
              <tr>
                <th>Measure</th>
                <th>Before</th>
                <th>After</th>
                <th>Impact</th>
              </tr>
            </thead>
            <tbody>
              {METRICS_ROWS.map((row) => (
                <tr key={row.measure}>
                  <td>
                    <strong>{row.measure}</strong>
                  </td>
                  <td className="vh-tabular">{row.before}</td>
                  <td className="vh-tabular">
                    <strong>{row.after}</strong>
                  </td>
                  <td>{row.delta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. The Problem */}
      <section className="mdb-section" aria-labelledby="vp-problem-heading">
        <h2 id="vp-problem-heading" className="mdb-section-title">
          The problem: one lifecycle scattered across seven surfaces
        </h2>
        <p className="mdb-body">
          The product had modeled each promotion status as its own page. Submission,
          Approval, Cancelled, Declined, Closed Promotions, and Open/Close Lines each
          lived apart from the main Promotions view. The obvious brief was “make the
          Approval page better”—but polishing one of seven pages would have left the
          structural cost untouched.
        </p>

        <div className="vp-cost-grid">
          {PROBLEM_COSTS.map((cost, idx) => (
            <div key={cost.title} className="vp-cost-card">
              <span className="vp-cost-num vh-tabular">0{idx + 1}</span>
              <h3 className="vp-cost-title">{cost.title}</h3>
              <p className="vp-cost-body">{cost.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Before and After */}
      <section className="mdb-section" aria-labelledby="vp-compare-heading">
        <div className="vh-section-head">
          <h2 id="vp-compare-heading" className="mdb-section-title">
            Before and after
          </h2>
          <p className="mdb-body">
            The legacy UI split one promotion’s lifecycle across separate navigation
            destinations and buried filtering behind a 15-field form. The unified
            workspace keeps everything in one view and puts the approver’s queue one tap
            away.
          </p>
        </div>

        <div
          className="mdb-segmented"
          role="tablist"
          aria-label="Before and after comparison"
        >
          <button
            type="button"
            role="tab"
            aria-selected={compareTab === 'where'}
            className={`mdb-segmented__btn${compareTab === 'where' ? ' is-active' : ''}`}
            onClick={() => setCompareTab('where')}
          >
            Where promotions live
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={compareTab === 'finding'}
            className={`mdb-segmented__btn${
              compareTab === 'finding' ? ' is-active' : ''
            }`}
            onClick={() => setCompareTab('finding')}
          >
            Finding what needs me
          </button>
        </div>

        {compareTab === 'where' ? (
          <div className="pt-shell-compare">
            {/* BEFORE: Separate page per status */}
            <article className="vh-compare-card">
              <header className="vh-compare-card__head">
                <span className="vh-compare-card__eyebrow">
                  Before · a separate page per status
                </span>
                <p className="vh-compare-card__summary">
                  Planning, Execution, Closed, Declined, and Cancelled lived as separate
                  destinations inside the sidebar flyout—splitting one promotion’s
                  lifecycle across seven pages.
                </p>
              </header>
              <div className="vp-legacy-stage">
                <div className="vp-legacy-nav">
                  <div className="vp-legacy-rail" aria-hidden="true">
                    <div className="vp-legacy-rail__item">Scenarios</div>
                    <div className="vp-legacy-rail__item is-active">Promotions</div>
                    <div className="vp-legacy-rail__item">Manage</div>
                  </div>
                  <div className="vp-legacy-flyout">
                    <span>Planning</span>
                    <span>Execution</span>
                    <span>Closed</span>
                    <span>Declined</span>
                    <span>Cancelled</span>
                  </div>
                  <div className="vp-legacy-bg-cols" aria-hidden="true">
                    <span>Transaction ID</span>
                    <span>ERP integration</span>
                    <span>Test companies</span>
                    <span>Hierarchies test</span>
                  </div>
                </div>
              </div>
            </article>

            {/* AFTER: One view, status is a filter */}
            <article className="vh-compare-card">
              <header className="vh-compare-card__head">
                <span className="vh-compare-card__eyebrow">
                  After · one view, status is a filter
                </span>
                <p className="vh-compare-card__summary">
                  One Promotions workspace where status is a combinable filter chip,
                  views switch between Columns, List, and Calendar, and tier progress
                  shows directly on every row.
                </p>
              </header>
              <div className="vp-after-stage">
                <div className="vp-mini-prism">
                  <div className="vp-mini-prism__top">
                    <strong>Promotions</strong>
                    <span>View: List ▾</span>
                    <span className="vp-mini-chip is-blue">Status: Approved ×</span>
                    <span className="vp-mini-chip is-blue">Customer: Costco ×</span>
                  </div>
                  <div className="vp-mini-prism__row">
                    <div>
                      <strong>Easter Candy Display</strong>
                      <span>Target · Mar 15 – Apr 30, 2025</span>
                    </div>
                    <div className="vp-mini-prism__status">
                      <span className="vp-status-chip is-submitted">Submitted</span>
                      <span className="vp-tier-inline vh-tabular">••• Tier 2 of 3</span>
                    </div>
                    <strong className="vh-tabular">$90,000</strong>
                  </div>
                  <div className="vp-mini-prism__row">
                    <div>
                      <strong>Q1 Seasonal Feature</strong>
                      <span>Ahold Stop &amp; Shop · Jan 1 – Mar 12, 2025</span>
                    </div>
                    <div className="vp-mini-prism__status">
                      <span className="vp-status-chip is-submitted">Submitted</span>
                      <span className="vp-tier-inline vh-tabular">••• Tier 1 of 3</span>
                    </div>
                    <strong className="vh-tabular">$188,740</strong>
                  </div>
                </div>
              </div>
            </article>
          </div>
        ) : (
          <div className="pt-shell-compare">
            {/* BEFORE: 15-field Advanced Search */}
            <article className="vh-compare-card">
              <header className="vh-compare-card__head">
                <span className="vh-compare-card__eyebrow">
                  Before · filters behind Advanced Search
                </span>
                <p className="vh-compare-card__summary">
                  A 15-field Advanced Search modal with zero concept of “my” approvals,
                  requiring manual combinations on every visit.
                </p>
              </header>
              <div className="vp-legacy-stage">
                <div className="vp-legacy-form">
                  <div className="vp-legacy-form__head">⌕ Advanced Search</div>
                  <div className="vp-legacy-form__grid">
                    {[
                      'Customer',
                      'First Receiver',
                      'Product',
                      'Product Group',
                      'Promotion Type',
                      'Promotion Status',
                      'Tags',
                      'Created By',
                      'Has Attachments',
                      'Has Contracts',
                      'Is Starred?',
                      'Line Status',
                      'Month',
                      'Year: 2025, 2026',
                    ].map((field) => (
                      <div key={field} className="vp-legacy-field">
                        <span>{field}</span>
                        <span aria-hidden="true">▾</span>
                      </div>
                    ))}
                  </div>
                  <div className="vp-legacy-form__foot">
                    <span className="vp-legacy-search-btn">Search</span>
                    <span className="vp-legacy-reset">Reset fields</span>
                  </div>
                </div>
              </div>
            </article>

            {/* AFTER: Need my approval is one tap */}
            <article className="vh-compare-card">
              <header className="vh-compare-card__head">
                <span className="vh-compare-card__eyebrow">
                  After · “Need my approval” is one tap
                </span>
                <p className="vh-compare-card__summary">
                  Pinned at the top of the Status picker with a live count, cleanly
                  separated from “Approved by me” and “Waiting on others.”
                </p>
              </header>
              <div className="vp-after-stage">
                <div className="vp-role-showcase">
                  <div className="vp-role-showcase__item is-pinned">
                    <span className="vp-role-radio is-on" aria-hidden="true" />
                    <div className="vp-role-showcase__text">
                      <strong>Need my approval</strong>
                      <span>Waiting on you specifically</span>
                    </div>
                    <span className="vp-role-badge is-amber vh-tabular">56</span>
                  </div>
                  <div className="vp-role-showcase__item">
                    <span className="vp-role-radio" aria-hidden="true" />
                    <div className="vp-role-showcase__text">
                      <strong>Approved by me</strong>
                      <span>My past approvals, still in review</span>
                    </div>
                    <span className="vp-role-badge vh-tabular">14</span>
                  </div>
                  <div className="vp-role-showcase__item">
                    <span className="vp-role-radio" aria-hidden="true" />
                    <div className="vp-role-showcase__text">
                      <strong>Waiting on others</strong>
                      <span>Pending another approver</span>
                    </div>
                    <span className="vp-role-badge vh-tabular">40</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}
      </section>

      {/* 6. Interactive Clickable Prototype */}
      <section className="mdb-section" aria-labelledby="vp-proto-heading">
        <div className="vh-section-head">
          <h2 id="vp-proto-heading" className="mdb-section-title">
            Try the workflow yourself
          </h2>
          <p className="mdb-body">
            Switch between Columns, List, and Calendar over one live dataset. Tap{' '}
            <strong>Need my approval</strong>, open the Status picker to see why
            Declined and Cancelled are labelled <em>List view only</em> in Columns view,
            select multiple items to trigger the contextual bulk bar, or open any
            promotion to approve your tier inside the Approval Chain drawer.
          </p>
        </div>

        <VividlyPromotionsPrototype />
      </section>

      {/* 7. The Reframe & Key Decisions */}
      <section className="mdb-section" aria-labelledby="vp-reframe-heading">
        <h2 id="vp-reframe-heading" className="mdb-section-title">
          The reframe: status is an attribute, not an address
        </h2>
        <p className="mdb-body">
          A promotion does not move between places; it moves between states. Once I
          framed it that way, every legacy status page became a saved query on one
          dataset, and the design question changed from “how do we improve the Approval
          page?” to “what is the smallest set of controls that reproduces all seven
          pages inside one view?”
        </p>

        <ol className="vp-primitives">
          <li>
            <strong>Status and Approval Role as filters</strong> — combinable with
            customer, product, date, and hierarchy filters.
          </li>
          <li>
            <strong>Approval state on the object</strong> — a tag and segmented tier
            progress bar on every card and row.
          </li>
          <li>
            <strong>The full chain in the drawer</strong> — showing every tier’s
            triggering rule and surfacing Approve/Decline only where it is your turn.
          </li>
        </ol>

        <h3 className="vp-subhead">Key decisions and trade-offs</h3>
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
              {DECISIONS.map((row) => (
                <tr key={row.decision}>
                  <td>
                    <strong>{row.decision}</strong>
                  </td>
                  <td>{row.choice}</td>
                  <td>{row.tradeoff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. The Solution & Engineering Contract */}
      <section className="mdb-section" aria-labelledby="vp-solution-heading">
        <h2 id="vp-solution-heading" className="mdb-section-title">
          One workspace, approval woven through every layer
        </h2>
        <p className="mdb-body">
          Three interchangeable views (Columns, List, Calendar) share one state model so
          approvers never lose context switching between triage, bulk editing, and
          timeline planning.
        </p>

        <div className="vp-pillar-grid">
          {SOLUTION_PILLARS.map((pillar) => (
            <div key={pillar.title} className="vp-pillar-card">
              <h3 className="vp-pillar-title">{pillar.title}</h3>
              <p className="vp-pillar-body">{pillar.body}</p>
            </div>
          ))}
        </div>

        <p className="mdb-body vp-contract-note">
          The work shipped as a high-fidelity prototype and engineering handoff built on
          the Prism design system (MUI v6 / Material 3), specifying approval rules as
          derived states (<code>needsMyApproval</code>, <code>approvedByMe</code>,{' '}
          <code>fully approved</code>) so engineering implemented one shared contract
          across the board, the drawer, bulk actions, and the daily digest email.
        </p>
      </section>

      {/* 9. How I Led It & Reflection */}
      <section className="mdb-section" aria-labelledby="vp-led-heading">
        <h2 id="vp-led-heading" className="mdb-section-title">
          How I led it &amp; reflection
        </h2>
        <p className="mdb-body">
          The principal-level work was less the screens than changing what the team
          believed the problem was.
        </p>

        <ul className="vp-led-list">
          {LEADERSHIP_ITEMS.map((item) => (
            <li key={item.title}>
              <strong>{item.title}.</strong> {item.body}
            </li>
          ))}
        </ul>

        <div className="vp-reflection">
          <h3 className="vp-subhead">Reflection</h3>
          <p className="mdb-body">
            The biggest lever was a sentence, not a screen: status is an attribute, not
            an address. Next time I would land that framing with stakeholders in week
            one, before any page-level exploration, because early iterations polished
            surfaces the reframe later removed. What comes next is the same pattern
            applied wider—Closed Promotions and Open/Close Lines follow the Cancelled
            and Declined path into the main view, and the approval queue extends to a
            Hub tile.
          </p>
        </div>
      </section>

      {/* 10. Research, Design & Measurement Stack */}
      <section className="mdb-section mdb-section--tools" aria-labelledby="vp-stack-heading">
        <h2 id="vp-stack-heading" className="mdb-section-title">
          Research, design &amp; measurement stack
        </h2>
        <ul className="mdb-tools-grid vh-tools-grid">
          {STACK_TOOLS.map((tool) => (
            <li key={tool.name} className="mdb-tool vh-tool">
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

      {/* Fullscreen Lightbox for Calendar Capture */}
      {lightboxOpen &&
        createPortal(
          <div
            className="mdb-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Full-resolution Calendar view preview"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="mdb-lightbox__inner"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="mdb-lightbox__close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
              >
                ✕ Close
              </button>
              <div className="mdb-lightbox__scroll">
                <img
                  src="/images/case/vividly-promotions-hq.webp"
                  alt="Unified Vividly Promotions Calendar view showing committed spend KPIs, Customer Gantt timeline bars, Need my approval filter, and status legend"
                  className="mdb-lightbox__img"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mdb-lightbox__caption">
                Unified Promotions Calendar view — Customer Gantt timeline, live spend
                KPIs, and one-tap Need my approval filter.
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
