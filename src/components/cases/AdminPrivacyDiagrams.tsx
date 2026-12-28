import React, { useState } from 'react';

/* =============================================================================
   0. QUANTITATIVE BASELINE BOARD
   Replaces the multi-screenshot research collage (04-quant-research-charts)
   with a crisp, cohesive telemetry dashboard in Olga's exact portfolio palette.
   ============================================================================= */
interface VerticalRow {
  name: string;
  total: number;
  web: number;
  native: number;
  accounts: number;
}

const VERTICAL_DPS: VerticalRow[] = [
  { name: 'Retail', total: 561, web: 384, native: 169, accounts: 135 },
  { name: 'Travel & Hospitality', total: 362, web: 192, native: 168, accounts: 76 },
  { name: 'Financial Services', total: 259, web: 216, native: 39, accounts: 33 },
  { name: 'Telecommunications', total: 162, web: 90, native: 61, accounts: 24 },
  { name: 'Other', total: 122, web: 89, native: 33, accounts: 38 },
  { name: 'Healthcare', total: 97, web: 76, native: 21, accounts: 12 },
  { name: 'Casinos & Gaming', total: 72, web: 39, native: 33, accounts: 6 },
];

const CSE_ACTIVITY_HOURS = [
  { os: 'iOS', hours: 1.51, delta: 'Baseline (+15% vs. Android · +7% vs. Web)', pct: 100, highlight: true },
  { os: 'Web', hours: 1.41, delta: '7% faster per activity than iOS', pct: 93.4, highlight: false },
  { os: 'Android', hours: 1.32, delta: '15% faster per activity than iOS', pct: 87.4, highlight: false },
];

const OS_FOOTPRINT = [
  { os: 'Web', dps: '1,085 DPs', share: 66, sessions: '1,776M sessions/mo' },
  { os: 'iOS', dps: '272 DPs', share: 17, sessions: '769M sessions/mo' },
  { os: 'Android', dps: '257 DPs', share: 16, sessions: '184M sessions/mo' },
];

export const QuantitativeBaselineBoard: React.FC = () => {
  const maxVertical = 561;

  return (
    <figure
      className="apd-card apd-quant"
      aria-labelledby="apd-quant-title"
    >
      <div className="apd-card__head">
        <span className="apd-eyebrow">Quantitative baseline · 2024 internal telemetry</span>
        <h3 id="apd-quant-title" className="apd-card__title">
          iOS properties averaged 21.4 hrs/DP vs. 13.3 hrs/DP on Android—with CSEs
          spending 7–15% more time per iOS configuration activity
        </h3>
      </div>

      <div className="apd-quant__grid">
        {/* Panel 1: Hours per DP (iOS vs Android) + Platform Footprint */}
        <div className="apd-qpanel">
          <div className="apd-qpanel__head">
            <span className="apd-lane-tag apd-lane-tag--violet">
              Configuration &amp; upkeep per DP
            </span>
            <strong className="apd-qpanel__stat fx-tabular">+8.1 hrs/DP on iOS</strong>
          </div>

          <div className="apd-compare-bars">
            <div className="apd-cbar">
              <div className="apd-cbar__row">
                <span className="apd-cbar__label">iOS digital properties</span>
                <strong className="apd-cbar__val fx-tabular">21.4 hrs / DP</strong>
              </div>
              <div className="apd-cbar__track">
                <div className="apd-cbar__fill apd-cbar__fill--violet" style={{ width: '100%' }} />
              </div>
            </div>

            <div className="apd-cbar">
              <div className="apd-cbar__row">
                <span className="apd-cbar__label">Android digital properties</span>
                <strong className="apd-cbar__val fx-tabular">13.3 hrs / DP</strong>
              </div>
              <div className="apd-cbar__track">
                <div className="apd-cbar__fill apd-cbar__fill--cyan" style={{ width: '62.1%' }} />
              </div>
            </div>
          </div>

          <div className="apd-footprint">
            <span className="apd-footprint__title">Purchased DPs &amp; monthly session volume</span>
            <div className="apd-footprint__bar" aria-hidden="true">
              <span className="apd-fp-seg apd-fp-seg--web" style={{ width: '66%' }} />
              <span className="apd-fp-seg apd-fp-seg--ios" style={{ width: '17%' }} />
              <span className="apd-fp-seg apd-fp-seg--and" style={{ width: '17%' }} />
            </div>
            <div className="apd-footprint__list">
              {OS_FOOTPRINT.map((item) => (
                <div key={item.os} className="apd-footprint__item">
                  <strong>
                    {item.os} · {item.share}%
                  </strong>
                  <span className="fx-tabular">
                    {item.dps} ({item.sessions})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 2: Hours per Technical Activity Logged */}
        <div className="apd-qpanel">
          <div className="apd-qpanel__head">
            <span className="apd-lane-tag apd-lane-tag--cyan">
              Hours per technical activity logged
            </span>
            <strong className="apd-qpanel__stat fx-tabular">2,700+ iOS activities</strong>
          </div>

          <div className="apd-compare-bars">
            {CSE_ACTIVITY_HOURS.map((row) => (
              <div key={row.os} className="apd-cbar">
                <div className="apd-cbar__row">
                  <span className="apd-cbar__label">{row.os} configuration</span>
                  <strong className="apd-cbar__val fx-tabular">{row.hours.toFixed(2)} hrs</strong>
                </div>
                <div className="apd-cbar__track">
                  <div
                    className={`apd-cbar__fill ${
                      row.highlight ? 'apd-cbar__fill--violet' : 'apd-cbar__fill--muted'
                    }`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <span className="apd-cbar__note">{row.delta}</span>
              </div>
            ))}
          </div>

          <p className="apd-qpanel__foot">
            In 2024, CSEs logged over <strong>2,700</strong> activities on iOS DPs alone—each
            carrying <strong>7–15%</strong> direct time-savings potential when simplified.
          </p>
        </div>

        {/* Panel 3: Digital Properties by Industry Vertical */}
        <div className="apd-qpanel">
          <div className="apd-qpanel__head">
            <span className="apd-lane-tag apd-lane-tag--violet">
              Digital properties by vertical
            </span>
            <div className="apd-vlegend" aria-label="Legend">
              <span className="apd-vlegend__item">
                <i className="apd-vdot apd-vdot--web" aria-hidden="true" /> Web
              </span>
              <span className="apd-vlegend__item">
                <i className="apd-vdot apd-vdot--native" aria-hidden="true" /> Native
              </span>
            </div>
          </div>

          <div className="apd-vbars">
            {VERTICAL_DPS.map((v) => {
              const webPct = (v.web / maxVertical) * 100;
              const nativePct = (v.native / maxVertical) * 100;
              return (
                <div key={v.name} className="apd-vrow">
                  <div className="apd-vrow__meta">
                    <span className="apd-vrow__name">{v.name}</span>
                    <span className="apd-vrow__nums fx-tabular">
                      <strong>{v.total}</strong> DPs · {v.accounts} accts
                    </span>
                  </div>
                  <div className="apd-vrow__track" title={`${v.name}: ${v.web} Web, ${v.native} Native`}>
                    <span
                      className="apd-vrow__web"
                      style={{ width: `${webPct}%` }}
                    />
                    <span
                      className="apd-vrow__native"
                      style={{ width: `${nativePct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="apd-qpanel__foot">
            Retail, Travel &amp; Hospitality, and Financial Services drive the largest
            footprint—directly informing our industry-specific AI starter templates.
          </p>
        </div>

        {/* Panel 4: Native vs Web Efficiency & Post-Onboarding Maintenance */}
        <div className="apd-qpanel">
          <div className="apd-qpanel__head">
            <span className="apd-lane-tag apd-lane-tag--cyan">
              Native vs. web operational drag
            </span>
            <strong className="apd-qpanel__stat fx-tabular">Ongoing overhead</strong>
          </div>

          <div className="apd-drag-stats">
            <div className="apd-drag-card">
              <strong className="apd-drag-card__val fx-tabular">-16%</strong>
              <div>
                <span className="apd-drag-card__label">Faster on Web than Mobile</span>
                <p className="apd-drag-card__sub">
                  Average CSE time per logged activity was 16% lower for Web configuration
                  than Native mobile.
                </p>
              </div>
            </div>

            <div className="apd-drag-card">
              <strong className="apd-drag-card__val fx-tabular">10–13×</strong>
              <div>
                <span className="apd-drag-card__label">Heavier native onboarding load</span>
                <p className="apd-drag-card__sub">
                  Complex enterprise accounts required up to 13× more CSE hours on native
                  mobile onboarding than on web.
                </p>
              </div>
            </div>
          </div>

          <div className="apd-split-box">
            <div className="apd-cbar__row">
              <span className="apd-cbar__label">Where native CSE hours actually went</span>
              <span className="apd-cbar__val fx-tabular">53% Onboarding · 47% Ongoing</span>
            </div>
            <div className="apd-split-bar" aria-hidden="true">
              <span className="apd-split-bar__onb" style={{ width: '53%' }}>
                53% Onboarding
              </span>
              <span className="apd-split-bar__ong" style={{ width: '47%' }}>
                47% Ongoing
              </span>
            </div>
            <p className="apd-qpanel__foot">
              Nearly half (<strong>47%</strong>) of all native CSE hours were spent on
              post-onboarding maintenance—proving customers needed self-service governance,
              not just faster initial install.
            </p>
          </div>
        </div>
      </div>

      <figcaption className="apd-card__foot">
        Synthesized from 2024 Quantum Metric internal CSE telemetry across 1,614 active
        digital properties spanning Web, iOS, and Android.
      </figcaption>
    </figure>
  );
};

/* =============================================================================
   1. BUSINESS IMPACT FORMULA
   Replaces the low-res burgundy slide crop with a crisp editorial calculation
   card native to Olga Sirenko's light & dark portfolio palette.
   ============================================================================= */
export const BusinessImpactFormula: React.FC = () => {
  return (
    <figure
      className="apd-card apd-impact"
      aria-labelledby="apd-impact-title"
    >
      <div className="apd-card__head">
        <span className="apd-eyebrow">Business impact model · iOS configuration gap</span>
        <h3 id="apd-impact-title" className="apd-card__title">
          Reducing configuration and upkeep time on iOS digital properties is valued at
          over $550,000
        </h3>
      </div>

      <div className="apd-equation" role="group" aria-label="CSE time savings formula">
        <div className="apd-factor">
          <strong className="apd-factor__value fx-tabular">8.1 hrs</strong>
          <span className="apd-factor__label">Savings per DP</span>
          <span className="apd-factor__sub">21.4 hrs iOS vs. 13.3 hrs Android</span>
        </div>

        <span className="apd-operator" aria-hidden="true">
          ×
        </span>

        <div className="apd-factor">
          <strong className="apd-factor__value fx-tabular">$250</strong>
          <span className="apd-factor__label">Per PS hour</span>
          <span className="apd-factor__sub">Professional Services list price</span>
        </div>

        <span className="apd-operator" aria-hidden="true">
          ×
        </span>

        <div className="apd-factor">
          <strong className="apd-factor__value fx-tabular">272</strong>
          <span className="apd-factor__label">iOS DPs sold</span>
          <span className="apd-factor__sub">Active customer iOS properties</span>
        </div>

        <span className="apd-operator apd-operator--eq" aria-hidden="true">
          =
        </span>

        <div className="apd-factor apd-factor--result">
          <strong className="apd-factor__value fx-tabular">$550,800</strong>
          <span className="apd-factor__label">CSE time captured</span>
          <span className="apd-factor__sub">$550K+ reclaimed engineering value</span>
        </div>
      </div>

      <figcaption className="apd-card__foot">
        Quantifies the direct Professional Services opportunity from closing the 8.1-hour
        iOS setup gap and moving routine configuration from internal CSEs to customer
        self-service.
      </figcaption>
    </figure>
  );
};

/* =============================================================================
   2. CROSS-PLATFORM USER FLOW SCHEMA
   Replaces the low-contrast tiny FigJam flow crop with a crystal-clear,
   interactive, portfolio-styled user flow & platform branch schema.
   ============================================================================= */
interface PlatformBranch {
  id: string;
  label: string;
  tag: string;
  steps: string[];
  validation: string;
  outcomes: string[];
  question: string;
}

const CORE_FLOW_STEPS = [
  { num: '01', title: 'Entry / Event', note: 'Locate correct settings surface' },
  { num: '02', title: 'Create Event', note: 'Start from industry template or custom' },
  { num: '03', title: 'Select Platform', note: 'Web · iOS · Android' },
  { num: '04', title: 'Capture Method', note: 'API · Tap · View Controller · Text' },
  { num: '05', title: 'Validate Rule', note: 'Verify live match before publish' },
  { num: '06', title: 'Save & Approve', note: 'Recorded in compliance changelog' },
];

const PLATFORM_BRANCHES: PlatformBranch[] = [
  {
    id: 'ios-api',
    label: 'iOS API',
    tag: 'Network & endpoints',
    steps: ['API Endpoint', 'Request / Response Code', 'Selector Verification'],
    validation: 'Validate match',
    outcomes: ['Not matched', 'Matched + Optional config', 'Validation error'],
    question: 'Does the user understand technical API selector terminology?',
  },
  {
    id: 'ios-tap',
    label: 'iOS Tap',
    tag: 'Gestures & controls',
    steps: ['Target Element', 'View Class & Hierarchy', 'Text & Attributes (Single / Exact)'],
    validation: 'Validate selector',
    outcomes: ['Not matched', 'Matched + Optional config', 'Validation error'],
    question: 'How does the user validate that the tap selector matches the right element?',
  },
  {
    id: 'ios-vc',
    label: 'iOS View Controller',
    tag: 'Screen transitions',
    steps: ['View Controller Name', 'Triggering Screen State', 'Lifecycle Check'],
    validation: 'Validate screen',
    outcomes: ['Not matched', 'Matched + Optional config', 'Validation error'],
    question: 'Does the user have the right entry point for screen-level rules?',
  },
  {
    id: 'ios-text',
    label: 'iOS Text',
    tag: 'Labels & PII masking',
    steps: ['Text Field / Pattern', 'Capture · Encrypt · Block', 'Scope Rule'],
    validation: 'Validate privacy',
    outcomes: ['Not matched', 'Matched + Optional config', 'Validation error'],
    question: 'Can the admin confirm sensitive text is masked before payload leaves device?',
  },
];

export const CrossPlatformFlowSchema: React.FC = () => {
  const [activeBranchId, setActiveBranchId] = useState<string>('all');

  const visibleBranches =
    activeBranchId === 'all'
      ? PLATFORM_BRANCHES
      : PLATFORM_BRANCHES.filter((b) => b.id === activeBranchId);

  return (
    <figure
      className="apd-card apd-flow"
      aria-labelledby="apd-flow-title"
    >
      <div className="apd-card__head apd-card__head--split">
        <div>
          <span className="apd-eyebrow">User flow &amp; platform architecture schema</span>
          <h3 id="apd-flow-title" className="apd-card__title">
            End-to-end event &amp; privacy setup across Web, iOS, and Android
          </h3>
        </div>

        <div className="fx-seg" role="tablist" aria-label="Filter iOS capture branches">
          <button
            type="button"
            role="tab"
            aria-selected={activeBranchId === 'all'}
            className={`fx-seg__btn${activeBranchId === 'all' ? ' is-active' : ''}`}
            onClick={() => setActiveBranchId('all')}
          >
            All 4 branches
          </button>
          {PLATFORM_BRANCHES.map((branch) => (
            <button
              key={branch.id}
              type="button"
              role="tab"
              aria-selected={activeBranchId === branch.id}
              className={`fx-seg__btn${activeBranchId === branch.id ? ' is-active' : ''}`}
              onClick={() => setActiveBranchId(branch.id)}
            >
              {branch.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lane 1: Core User Flow Spine */}
      <div className="apd-flow__spine">
        <div className="apd-lane-head">
          <span className="apd-lane-tag apd-lane-tag--violet">Core user flow</span>
          <span className="apd-lane-note">
            Shared entry spine unifying Web, iOS, and Android setup
          </span>
        </div>

        <ol className="apd-spine-steps">
          {CORE_FLOW_STEPS.map((step, idx) => (
            <li key={step.num} className="apd-spine-step">
              <div className="apd-spine-node">
                <span className="apd-spine-node__num fx-tabular">{step.num}</span>
                <strong className="apd-spine-node__title">{step.title}</strong>
                <span className="apd-spine-node__note">{step.note}</span>
              </div>
              {idx < CORE_FLOW_STEPS.length - 1 && (
                <span className="apd-spine-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Lane 2: Platform-Specific iOS Configuration Branches */}
      <div className="apd-flow__branches">
        <div className="apd-lane-head">
          <span className="apd-lane-tag apd-lane-tag--cyan">Platform branches</span>
          <span className="apd-lane-note">
            Every native iOS decision point, validation checkpoint, and research risk
            mapped before UI design
          </span>
        </div>

        <div className="apd-branch-list">
          {visibleBranches.map((branch) => (
            <div key={branch.id} className="apd-branch">
              <div className="apd-branch__meta">
                <strong className="apd-branch__name">{branch.label}</strong>
                <span className="apd-branch__tag">{branch.tag}</span>
              </div>

              <div className="apd-branch__track">
                {branch.steps.map((step) => (
                  <React.Fragment key={step}>
                    <span className="apd-node">{step}</span>
                    <span className="apd-arrow" aria-hidden="true">
                      →
                    </span>
                  </React.Fragment>
                ))}
                <span className="apd-node apd-node--decision">{branch.validation}</span>
                <span className="apd-arrow" aria-hidden="true">
                  →
                </span>
                <div className="apd-outcomes">
                  {branch.outcomes.map((outcome) => (
                    <span
                      key={outcome}
                      className={`apd-outcome${
                        outcome.startsWith('Matched') ? ' is-primary' : ''
                      }`}
                    >
                      {outcome}
                    </span>
                  ))}
                </div>
              </div>

              <p className="apd-branch__question">
                <strong>Research checkpoint:</strong> {branch.question}
              </p>
            </div>
          ))}
        </div>
      </div>

      <figcaption className="apd-card__foot">
        Redesigned from the original FigJam architecture map—preserving every iOS API,
        Tap, View Controller, and Text branch plus the validation checkpoints that exposed
        where admins got stuck.
      </figcaption>
    </figure>
  );
};

/* =============================================================================
   3. NATIVE SDK TO HTML5 DOM ARCHITECTURE SCHEMA
   Replaces the crimson/black marketing diagram with a crisp, interactive,
   portfolio-styled translation schema in Olga's violet & cyan palette.
   ============================================================================= */
type HighlightPair = 'all' | 'screen' | 'balance' | 'input' | 'action';

interface MappingNote {
  id: HighlightPair;
  label: string;
  nativeNode: string;
  domNode: string;
  policy: string;
  explanation: string;
}

const MAPPING_NOTES: MappingNote[] = [
  {
    id: 'all',
    label: 'Full tree',
    nativeNode: 'UIScreen → UIView hierarchy',
    domNode: 'Document → HTML5 DOM',
    policy: 'Unified model',
    explanation:
      'Native iOS and Android UI hierarchies translate into familiar HTML5 DOM counterparts so one set of privacy rules works consistently across every platform.',
  },
  {
    id: 'screen',
    label: 'Screen title',
    nativeNode: 'UIViewController · UILabel ("Accounts")',
    domNode: 'Element <h1> · Text "Accounts"',
    policy: 'Capture',
    explanation:
      'Screen titles and structural navigation map to semantic headings, giving analysts readable page names without exposing personal data.',
  },
  {
    id: 'balance',
    label: 'Account balance',
    nativeNode: 'UIView · UILabel ("$1,245.45")',
    domNode: 'Element <a> · Text "Balance"',
    policy: 'Encrypt / Mask',
    explanation:
      'Sensitive account figures are flagged at the native view layer and masked or encrypted before telemetry ever leaves the device.',
  },
  {
    id: 'input',
    label: 'Text field',
    nativeNode: 'UITextField',
    domNode: 'Element <input> / Attribute',
    policy: 'Do not capture',
    explanation:
      'Form inputs and credential fields are blocked automatically at the point of capture across iOS, Android, and Web.',
  },
  {
    id: 'action',
    label: 'Tap action',
    nativeNode: 'UIButton',
    domNode: 'Element <a> · Attribute <href>',
    policy: 'Capture',
    explanation:
      'Interactive buttons translate into standard clickable DOM targets so rage clicks, dead clicks, and conversion events work identically on web and mobile.',
  },
];

export const SdkDomArchitectureSchema: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState<HighlightPair>('all');

  const activeNote =
    MAPPING_NOTES.find((m) => m.id === selectedPair) ?? MAPPING_NOTES[0];

  const isHit = (pair: HighlightPair) =>
    selectedPair === 'all' || selectedPair === pair;

  return (
    <figure
      className="apd-card apd-sdk"
      aria-labelledby="apd-sdk-title"
    >
      <div className="apd-card__head apd-card__head--split">
        <div>
          <span className="apd-eyebrow">
            Technical foundation · Unified privacy schema
          </span>
          <h3 id="apd-sdk-title" className="apd-card__title">
            How the SDK translates native iOS &amp; Android view trees into HTML5 DOM
            counterparts
          </h3>
        </div>

        <div className="fx-seg" role="tablist" aria-label="Inspect SDK to DOM mapping">
          {MAPPING_NOTES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedPair === item.id}
              className={`fx-seg__btn${selectedPair === item.id ? ' is-active' : ''}`}
              onClick={() => setSelectedPair(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Visual Architecture Schema */}
      <div className="apd-sdk__grid">
        {/* Column 1: Native iOS / Android Tree */}
        <div className="apd-tree apd-tree--native">
          <div className="apd-tree__head">
            <span className="apd-lane-tag apd-lane-tag--violet">iOS · Android SDK</span>
            <span className="apd-tree__sub">Native view hierarchy</span>
          </div>

          <div className="apd-tree__body">
            <div className={`apd-tree-node${isHit('screen') ? ' is-active' : ' is-dim'}`}>
              <code>UIScreen</code>
              <span>Root display</span>
            </div>
            <div className="apd-tree-stem" aria-hidden="true" />
            <div className={`apd-tree-node${isHit('screen') ? ' is-active' : ' is-dim'}`}>
              <code>UIWindow</code>
              <span>App container</span>
            </div>
            <div className="apd-tree-fork" aria-hidden="true" />

            <div className="apd-tree-pair">
              <div className="apd-tree-col">
                <div
                  className={`apd-tree-node${
                    isHit('input') || isHit('balance') ? ' is-active' : ' is-dim'
                  }`}
                >
                  <code>UIViewController</code>
                </div>
                <div className="apd-tree-stem" aria-hidden="true" />
                <div
                  className={`apd-tree-node${
                    isHit('input') || isHit('balance') ? ' is-active' : ' is-dim'
                  }`}
                >
                  <code>UIView</code>
                </div>
                <div className="apd-tree-stem" aria-hidden="true" />
                <div className="apd-tree-leaves">
                  <button
                    type="button"
                    className={`apd-leaf${
                      selectedPair === 'balance' ? ' is-selected' : ''
                    }${!isHit('balance') ? ' is-dim' : ''}`}
                    onClick={() => setSelectedPair('balance')}
                  >
                    <code>UILabel</code>
                    <span className="apd-leaf__policy">Encrypt</span>
                  </button>
                  <button
                    type="button"
                    className={`apd-leaf${
                      selectedPair === 'input' ? ' is-selected' : ''
                    }${!isHit('input') ? ' is-dim' : ''}`}
                    onClick={() => setSelectedPair('input')}
                  >
                    <code>UITextField</code>
                    <span className="apd-leaf__policy apd-leaf__policy--block">Block</span>
                  </button>
                </div>
              </div>

              <div className="apd-tree-col">
                <div
                  className={`apd-tree-node${
                    isHit('action') || isHit('screen') ? ' is-active' : ' is-dim'
                  }`}
                >
                  <code>UIViewController</code>
                </div>
                <div className="apd-tree-stem" aria-hidden="true" />
                <div
                  className={`apd-tree-node${
                    isHit('action') || isHit('screen') ? ' is-active' : ' is-dim'
                  }`}
                >
                  <code>UIView</code>
                </div>
                <div className="apd-tree-stem" aria-hidden="true" />
                <div className="apd-tree-leaves">
                  <button
                    type="button"
                    className={`apd-leaf${
                      selectedPair === 'action' ? ' is-selected' : ''
                    }${!isHit('action') ? ' is-dim' : ''}`}
                    onClick={() => setSelectedPair('action')}
                  >
                    <code>UIButton</code>
                    <span className="apd-leaf__policy apd-leaf__policy--cap">Capture</span>
                  </button>
                  <button
                    type="button"
                    className={`apd-leaf${
                      selectedPair === 'screen' ? ' is-selected' : ''
                    }${!isHit('screen') ? ' is-dim' : ''}`}
                    onClick={() => setSelectedPair('screen')}
                  >
                    <code>UILabel</code>
                    <span className="apd-leaf__policy apd-leaf__policy--cap">Capture</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center: SDK Translation Bridge + Portfolio-Styled Mobile Preview */}
        <div className="apd-bridge">
          <div className="apd-bridge__badge">
            <span className="apd-bridge__arrow" aria-hidden="true">
              ⇄
            </span>
            <strong>QM SDK</strong>
            <span>Point-of-capture translation</span>
          </div>

          <div className="apd-phone" aria-label="Sample mobile banking screen governed by SDK">
            <div className="apd-phone__status">
              <span className="fx-tabular">9:41</span>
              <span>iOS · SDK Active</span>
            </div>

            <div
              className={`apd-phone__header${
                selectedPair === 'screen' ? ' is-highlight' : ''
              }`}
            >
              <strong>Accounts</strong>
              <span className="apd-phone__tag">&lt;h1&gt; Capture</span>
            </div>

            <div
              className={`apd-phone__balance${
                selectedPair === 'balance' ? ' is-highlight' : ''
              }`}
            >
              <span className="apd-phone__balance-label">Balance · Protected PII</span>
              <strong className="apd-phone__balance-val fx-tabular">
                {selectedPair === 'balance' ? '•••••••' : '$1,245.45'}
              </strong>
            </div>

            <div className="apd-phone__txns">
              <span className="apd-phone__section">Transactions</span>
              <div className="apd-phone__row">
                <div>
                  <strong>Royalz Invest.</strong>
                  <span>Aug 2, 2023</span>
                </div>
                <span className="fx-tabular">-$2,400.00</span>
              </div>
              <div className="apd-phone__row">
                <div>
                  <strong>Music Subscr.</strong>
                  <span>Aug 1, 2023</span>
                </div>
                <span className="fx-tabular">-$21.36</span>
              </div>
            </div>

            <div
              className={`apd-phone__nav${
                selectedPair === 'action' ? ' is-highlight' : ''
              }`}
            >
              <span>Cards</span>
              <span className="apd-phone__fab" aria-hidden="true">
                +
              </span>
              <span>Settings</span>
            </div>
          </div>
        </div>

        {/* Column 3: Unified HTML5 DOM Tree */}
        <div className="apd-tree apd-tree--dom">
          <div className="apd-tree__head">
            <span className="apd-lane-tag apd-lane-tag--cyan">HTML5 DOM</span>
            <span className="apd-tree__sub">Unified replay &amp; rule target</span>
          </div>

          <div className="apd-tree__body">
            <div className={`apd-tree-node${isHit('screen') ? ' is-active' : ' is-dim'}`}>
              <code>Document</code>
              <span>Page root</span>
            </div>
            <div className="apd-tree-stem" aria-hidden="true" />
            <div className={`apd-tree-node${isHit('screen') ? ' is-active' : ' is-dim'}`}>
              <code>Root Element &lt;html&gt;</code>
              <span>Normalized tree</span>
            </div>
            <div className="apd-tree-fork" aria-hidden="true" />

            <div className="apd-tree-pair">
              <div className="apd-tree-col">
                <div
                  className={`apd-tree-node${isHit('input') ? ' is-active' : ' is-dim'}`}
                >
                  <code>Element &lt;head&gt;</code>
                </div>
                <div className="apd-tree-stem" aria-hidden="true" />
                <div
                  className={`apd-tree-node${isHit('input') ? ' is-active' : ' is-dim'}`}
                >
                  <code>Element &lt;title&gt;</code>
                </div>
                <div className="apd-tree-stem" aria-hidden="true" />
                <div className="apd-tree-leaves">
                  <button
                    type="button"
                    className={`apd-leaf${
                      selectedPair === 'input' ? ' is-selected' : ''
                    }${!isHit('input') ? ' is-dim' : ''}`}
                    onClick={() => setSelectedPair('input')}
                  >
                    <code>Text &ldquo;Cards&rdquo;</code>
                    <span className="apd-leaf__policy">Metadata</span>
                  </button>
                </div>
              </div>

              <div className="apd-tree-col">
                <div
                  className={`apd-tree-node${
                    isHit('balance') || isHit('action') || isHit('screen')
                      ? ' is-active'
                      : ' is-dim'
                  }`}
                >
                  <code>Element &lt;body&gt;</code>
                </div>
                <div className="apd-tree-stem" aria-hidden="true" />
                <div className="apd-tree-leaves">
                  <button
                    type="button"
                    className={`apd-leaf${
                      selectedPair === 'action' ? ' is-selected' : ''
                    }${!isHit('action') ? ' is-dim' : ''}`}
                    onClick={() => setSelectedPair('action')}
                  >
                    <code>Attribute &lt;href&gt;</code>
                    <span className="apd-leaf__policy apd-leaf__policy--cap">Link</span>
                  </button>
                  <button
                    type="button"
                    className={`apd-leaf${
                      selectedPair === 'balance' ? ' is-selected' : ''
                    }${!isHit('balance') ? ' is-dim' : ''}`}
                    onClick={() => setSelectedPair('balance')}
                  >
                    <code>&lt;a&gt; &ldquo;Balance&rdquo;</code>
                    <span className="apd-leaf__policy">Masked</span>
                  </button>
                  <button
                    type="button"
                    className={`apd-leaf${
                      selectedPair === 'screen' ? ' is-selected' : ''
                    }${!isHit('screen') ? ' is-dim' : ''}`}
                    onClick={() => setSelectedPair('screen')}
                  >
                    <code>&lt;h1&gt; &ldquo;Accounts&rdquo;</code>
                    <span className="apd-leaf__policy apd-leaf__policy--cap">Heading</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Mapping Inspector Footer */}
      <div className="apd-sdk__inspector" role="status">
        <div className="apd-sdk__pair">
          <code>{activeNote.nativeNode}</code>
          <span aria-hidden="true">→</span>
          <code>{activeNote.domNode}</code>
          <span className="apd-sdk__policy">{activeNote.policy}</span>
        </div>
        <p className="apd-sdk__explain">{activeNote.explanation}</p>
      </div>

      <figcaption className="apd-card__foot">
        Click any filter tab or node above to trace how native iOS/Android controls map to
        unified DOM privacy policies across Capture, Encrypt, and Do Not Capture.
      </figcaption>
    </figure>
  );
};

/* =============================================================================
   4. BEFORE & AFTER TRANSFORMATION SHOWCASE
   Separates Capture Governance and Events Setup into two crisp, unmistakable
   Before → After cards with Side-by-Side / Inspect Before / Inspect After
   controls, explicit problem-to-solution callouts, and click-to-zoom.
   ============================================================================= */
type CompareView = 'split' | 'before' | 'after';

interface ComparisonSide {
  src: string;
  alt: string;
  lightboxCaption: string;
  label: string;
  headline: string;
  points: string[];
}

interface BeforeAfterPair {
  id: string;
  eyebrow: string;
  title: string;
  before: ComparisonSide;
  after: ComparisonSide;
}

const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: 'capture-governance',
    eyebrow: 'Transformation 01 · Capture & Privacy Governance',
    title: 'From flat CSS/regex token dumps to structured, filterable privacy subrules',
    before: {
      src: '/images/case/admin-privacy/07-before-capture-settings.webp',
      alt: 'Before: Legacy Capture Settings page with flat Awaiting Approval rows and dense raw CSS Blocklist, Regex Input Blocklist, and Capture URL Blocklist fields.',
      lightboxCaption:
        'Before — Capture Settings: flat legacy form forcing engineers to manage raw CSS selectors, regex strings, and ungrouped approval rows.',
      label: 'Before · Legacy Capture Settings',
      headline: 'Flat engineering form with zero search or hierarchy',
      points: [
        'Ungrouped approval banners stacked directly above a long raw-input form.',
        'CSS selectors, regex strings, and URL patterns dumped into unstructured token fields.',
        'No search, quick filters, subrule hierarchy, or audit history to verify live changes.',
      ],
    },
    after: {
      src: '/images/case/admin-privacy/08-after-capture-settings.webp',
      alt: 'After: Redesigned Settings Web Capture with General and Changelog tabs, Search, Recommended/Favorites/Filled filters, collapsible Awaiting Approval, and structured Privacy Blocking & Text Encryption subrules.',
      lightboxCaption:
        'After — Web Capture: search, Recommended/Favorites/Filled quick filters, collapsible approval queue, and structured Privacy Blocking & Text Encryption subrules.',
      label: 'After · Redesigned Web Capture',
      headline: 'Structured Session & Replay governance built for self-service',
      points: [
        'Collapsible approval counter (“4 Awaiting Approval”) plus a dedicated Changelog tab.',
        'Instant Search with Recommended, Favorites, and Filled filters for enterprise scale.',
        'Clear Session & Replay sections with nested Default Subrules for Blocking & Encryption.',
      ],
    },
  },
  {
    id: 'events-setup',
    eyebrow: 'Transformation 02 · Event Creation & Selector Setup',
    title: 'From manual DOM inspection & raw JS to AI-guided vertical templates',
    before: {
      src: '/images/case/admin-privacy/09-before-events-table.webp',
      alt: 'Before: Legacy Settings Events table where engineers manually inspected DOM elements like div.settings-nav and edited raw JavaScript return false selectors.',
      lightboxCaption:
        'Before — Events Setup: engineers had to inspect live DOM elements manually and maintain raw JavaScript selector conditions inside a dense legacy table.',
      label: 'Before · Legacy Events Table',
      headline: 'Manual DevTools inspection & raw JavaScript rules',
      points: [
        'Dense legacy table exposing raw JavaScript (“return false;”) and regex “.*” rows.',
        'Required opening browser DevTools to inspect DOM elements like div.settings-nav by hand.',
        'Started from an empty technical table with zero industry templates or live validation.',
      ],
    },
    after: {
      src: '/images/case/admin-privacy/10-after-vertical-events.webp',
      alt: 'After: Set up Events guided by Felix Agent vertical starter templates for Retail, Travel, and Hospitality, paired with the guided New Event form and Felix AI suggesting selectors with Preview with Visible and Watch replay.',
      lightboxCaption:
        'After — AI-Guided Event Setup: Felix Agent starts from Retail, Travel, or Hospitality templates and suggests target CSS selectors with one-click Visible preview.',
      label: 'After · AI-Guided Events Setup',
      headline: 'Industry starter templates + Felix AI live selector suggestions',
      points: [
        'Felix Agent opens with ready-to-use Retail, Travel, and Hospitality event templates.',
        'Progressive accordion (Details → Web Triggers → Frequency) replaces raw code.',
        'Felix AI suggests verified CSS selectors with 1-click Preview with Visible & Watch replay.',
      ],
    },
  },
];

interface BeforeAfterShowcaseProps {
  onZoom: (src: string, alt: string, caption: string) => void;
}

export const BeforeAfterShowcase: React.FC<BeforeAfterShowcaseProps> = ({ onZoom }) => {
  const [views, setViews] = useState<Record<string, CompareView>>({
    'capture-governance': 'split',
    'events-setup': 'split',
  });

  const setView = (id: string, next: CompareView) => {
    setViews((prev) => ({ ...prev, [id]: next }));
  };

  return (
    <div className="apd-ba-stack">
      {BEFORE_AFTER_PAIRS.map((pair) => {
        const view = views[pair.id] ?? 'split';
        const showBefore = view === 'split' || view === 'before';
        const showAfter = view === 'split' || view === 'after';

        return (
          <div key={pair.id} className="apd-card apd-ba">
            <div className="apd-card__head apd-card__head--split">
              <div>
                <span className="apd-eyebrow">{pair.eyebrow}</span>
                <h4 className="apd-card__title">{pair.title}</h4>
              </div>

              <div className="fx-seg" role="tablist" aria-label={`Compare mode for ${pair.title}`}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'split'}
                  className={`fx-seg__btn${view === 'split' ? ' is-active' : ''}`}
                  onClick={() => setView(pair.id, 'split')}
                >
                  Side by side
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'before'}
                  className={`fx-seg__btn${view === 'before' ? ' is-active' : ''}`}
                  onClick={() => setView(pair.id, 'before')}
                >
                  Inspect Before
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'after'}
                  className={`fx-seg__btn${view === 'after' ? ' is-active' : ''}`}
                  onClick={() => setView(pair.id, 'after')}
                >
                  Inspect After
                </button>
              </div>
            </div>

            <div className={`apd-ba__grid${view !== 'split' ? ' is-single' : ''}`}>
              {showBefore && (
                <div className="apd-ba__pane apd-ba__pane--before">
                  <div className="apd-ba__pane-head">
                    <span className="apd-ba__badge apd-ba__badge--before">Before</span>
                    <span className="apd-ba__pane-label">{pair.before.label}</span>
                    <button
                      type="button"
                      className="apd-ba__zoom"
                      onClick={() =>
                        onZoom(pair.before.src, pair.before.alt, pair.before.lightboxCaption)
                      }
                    >
                      Zoom ↗
                    </button>
                  </div>

                  <button
                    type="button"
                    className="apd-ba__shot"
                    onClick={() =>
                      onZoom(pair.before.src, pair.before.alt, pair.before.lightboxCaption)
                    }
                    aria-label={`Zoom ${pair.before.label}`}
                  >
                    <img
                      src={pair.before.src}
                      alt={pair.before.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  <div className="apd-ba__notes">
                    <strong className="apd-ba__notes-title">{pair.before.headline}</strong>
                    <ul className="apd-ba__list">
                      {pair.before.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {showAfter && (
                <div className="apd-ba__pane apd-ba__pane--after">
                  <div className="apd-ba__pane-head">
                    <span className="apd-ba__badge apd-ba__badge--after">After</span>
                    <span className="apd-ba__pane-label">{pair.after.label}</span>
                    <button
                      type="button"
                      className="apd-ba__zoom"
                      onClick={() =>
                        onZoom(pair.after.src, pair.after.alt, pair.after.lightboxCaption)
                      }
                    >
                      Zoom ↗
                    </button>
                  </div>

                  <button
                    type="button"
                    className="apd-ba__shot"
                    onClick={() =>
                      onZoom(pair.after.src, pair.after.alt, pair.after.lightboxCaption)
                    }
                    aria-label={`Zoom ${pair.after.label}`}
                  >
                    <img
                      src={pair.after.src}
                      alt={pair.after.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  <div className="apd-ba__notes">
                    <strong className="apd-ba__notes-title">{pair.after.headline}</strong>
                    <ul className="apd-ba__list">
                      {pair.after.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

