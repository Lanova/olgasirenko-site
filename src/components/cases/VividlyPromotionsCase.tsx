import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CaseExecutiveSummary, type BriefRow } from './CaseExecutiveSummary';
import { VividlyPromotionsPrototype } from './VividlyPromotionsPrototype';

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

      {/* 2. Opening Product Walkthrough GIF */}
      <section className="mdb-section" aria-labelledby="vp-reel-heading">
        <div className="vh-section-head">
          <h2 id="vp-reel-heading" className="mdb-section-title">
            The unified workspace in motion
          </h2>
          <p className="mdb-body">
            End-to-end walkthrough of the redesigned Promotions workspace—from default
            List view, multi-tier hover rules, and one-tap queue filtering to mixed bulk
            status changes, the promotion side drawer, Columns, and Calendar.
          </p>
        </div>

        <figure className="vp-reel">
          <button
            type="button"
            className="vp-reel-cal-btn"
            onClick={() => setLightboxOpen(true)}
            aria-label="Inspect full-resolution Promotions workspace walkthrough GIF"
          >
            <img
              src="/images/case/vividly/promotions/bulk-status-change-walkthrough.gif"
              alt="Animated walkthrough of the unified Vividly Promotions workspace covering List view, multi-tier approval tooltip, Need my approval filter, search and filter menus, bulk status changes, promotion decision drawer, Columns view, and Calendar view"
              className="vp-reel-cal-img"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="vp-reel__bar">
            <div className="vp-reel__caption">
              <strong className="vp-reel__title">
                42-state walkthrough · Promotions &amp; Bulk Status Change
              </strong>
              <span className="vp-reel__sub">
                Click to inspect full resolution, or scroll down to try every view and
                approval control interactively.
              </span>
            </div>
          </figcaption>
        </figure>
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

      {/* Fullscreen Lightbox for Walkthrough GIF */}
      {lightboxOpen &&
        createPortal(
          <div
            className="mdb-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Full-resolution Promotions walkthrough preview"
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
                  src="/images/case/vividly/promotions/bulk-status-change-walkthrough.gif"
                  alt="Animated walkthrough of the unified Vividly Promotions workspace covering List view, multi-tier approval tooltip, Need my approval filter, bulk status changes, promotion decision drawer, Columns view, and Calendar view"
                  className="mdb-lightbox__img"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mdb-lightbox__caption">
                42-state Promotions &amp; Bulk Status Change walkthrough — List,
                Columns, Calendar, filters, bulk guardrails, and approval chain drawer.
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
