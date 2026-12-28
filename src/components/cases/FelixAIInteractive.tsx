import React, { useState } from 'react';

type PlatformContext = 'dashboard' | 'replay' | 'heatmaps' | 'journeys';
type LoopStep = 'what' | 'why' | 'how';
type UserDepth = 'business' | 'analyst';
type BranchAction = 'none' | 'saved' | 'monitored';

interface ContextConfig {
  id: PlatformContext;
  label: string;
  surfaceName: string;
  signalBadge: string;
  activeMetric: string;
  activeDelta: string;
  contextSummary: string;
  whatHappened: string;
  highlights: { label: string; value: string }[];
  whySummary: string;
  connectedEvidence: { source: string; finding: string }[];
  toolTrace: { fn: string; params: string; result: string }[];
  howSummary: string;
  fixActions: { label: string; detail: string }[];
  proactivePrompts: string[];
}

const CONTEXTS: Record<PlatformContext, ContextConfig> = {
  dashboard: {
    id: 'dashboard',
    label: 'Dashboards',
    surfaceName: 'Executive Checkout KPIs',
    signalBadge: 'Revenue anomaly · iOS Safari',
    activeMetric: '$324,248',
    activeDelta: '−34% vs. yesterday',
    contextSummary: 'Watching Executive Checkout KPIs · Last 6 hours',
    whatHappened:
      'Checkout revenue dropped 34% starting at 09:12 UTC, impacting 3,450 sessions on iOS Safari 18. Desktop and Android conversion remain steady.',
    highlights: [
      { label: 'Estimated revenue at risk', value: '$324,248' },
      { label: 'Impacted sessions', value: '3,450' },
      { label: 'Primary segment', value: 'iOS Safari · Payment step' },
    ],
    whySummary:
      'Cross-feature analysis links the revenue drop to an Apple Pay tokenization timeout introduced in release v4.18.2. Affected shoppers tap “Pay Now” repeatedly and abandon before order confirmation.',
    connectedEvidence: [
      {
        source: 'Session Replay',
        finding: '78% of affected sessions show 3+ rage clicks on #pay-submit followed by immediate exit.',
      },
      {
        source: 'Heatmaps (Visible)',
        finding: 'Dead-click density on the primary payment CTA jumped 4.6× after 09:12 UTC.',
      },
      {
        source: 'Journeys',
        finding: 'Drop-off concentrates strictly between Payment Method → Order Review (+41 pts).',
      },
    ],
    toolTrace: [
      {
        fn: 'detect_metric_anomaly',
        params: 'metric="checkout_revenue", window="6h", baseline="prev_7d_same_hour"',
        result: 'z_score=-4.8, delta=-34.2%, start_utc="09:12:00Z"',
      },
      {
        fn: 'correlate_technical_events',
        params: 'segment="ios_safari_18", step="payment"',
        result: 'POST /api/v2/apple-pay/token → HTTP 504 (42.8% failure rate, p95=12.4s)',
      },
      {
        fn: 'link_behavioral_signals',
        params: 'sources=["replay","heatmaps","journeys"]',
        result: '3,450 matched sessions · 2,691 rage-click clusters · release=v4.18.2',
      },
    ],
    howSummary:
      'Roll back the Apple Pay token pre-fetch flag in v4.18.2 or enable the automatic card-entry fallback after a 3-second gateway timeout.',
    fixActions: [
      {
        label: 'Share engineering handoff',
        detail: 'Copies root cause, 540ms→12.4s latency delta, and 5 representative replay links.',
      },
      {
        label: 'Alert on-call checkout squad',
        detail: 'Sends structured incident summary with affected iOS segment and release tag.',
      },
    ],
    proactivePrompts: [
      'Why did iOS checkout revenue drop at 09:12?',
      'Which release or API error correlates with this dip?',
      'Compare iOS Safari vs. Chrome conversion today',
    ],
  },
  replay: {
    id: 'replay',
    label: 'Session Replay',
    surfaceName: 'Session #QM-904812 · Checkout Exit',
    signalBadge: 'Rage click + API 504',
    activeMetric: '4 rage clicks',
    activeDelta: '12.4s blocked CTA',
    contextSummary: 'Inspecting Session #QM-904812 · Linked to 3,450 similar sessions',
    whatHappened:
      'This shopper completed cart and shipping in 48 seconds, then tapped “Pay Now” four times while the Apple Pay token request hung for 12.4 seconds before timing out with HTTP 504.',
    highlights: [
      { label: 'Friction pattern', value: 'API 504 → Rage click → Exit' },
      { label: 'Matching sessions today', value: '3,450 (29% of iOS checkout)' },
      { label: 'Cart value abandoned', value: '$142.00' },
    ],
    whySummary:
      'This is not an isolated user issue. The same 504 timeout appears across 3,450 iOS Safari sessions since 09:12 UTC and accounts for 91% of today’s checkout revenue dip on the Executive Dashboard.',
    connectedEvidence: [
      {
        source: 'Dashboards',
        finding: 'Quantified total impact at $324,248 in lost revenue across the last 6 hours.',
      },
      {
        source: 'Heatmaps (Visible)',
        finding: 'Confirms the button stays visually enabled during the pending call with no loading spinner.',
      },
      {
        source: 'Journeys',
        finding: 'Only 9% of shoppers who hit this timeout retry with a standard credit card.',
      },
    ],
    toolTrace: [
      {
        fn: 'summarize_session_timeline',
        params: 'session_id="QM-904812", focus="frustration_events"',
        result: '00:48 POST /apple-pay/token (504) · 00:51–00:59 4× click #pay-submit',
      },
      {
        fn: 'find_similar_sessions',
        params: 'signature="http_504_apple_pay + rage_click_pay_submit"',
        result: 'count=3,450, share_of_segment=29.1%, est_impact=$324,248',
      },
    ],
    howSummary:
      'Disable button re-submission while the token request is in flight, add a 3-second client timeout, and automatically reveal the credit card form on gateway error.',
    fixActions: [
      {
        label: 'Export replay bundle to Jira',
        detail: 'Attaches DOM timeline, failed network HAR excerpt, and segment size.',
      },
      {
        label: 'Track recovery after hotfix',
        detail: 'Monitors 504 rate and rage-click drop on #pay-submit every 15 minutes.',
      },
    ],
    proactivePrompts: [
      'Is this session part of a larger revenue issue?',
      'Summarize the exact network errors before exit',
      'Show how many shoppers retried with another card',
    ],
  },
  heatmaps: {
    id: 'heatmaps',
    label: 'Heatmaps',
    surfaceName: 'Visible Overlay · /checkout/payment',
    signalBadge: 'Dead clicks +4.6×',
    activeMetric: '61.4% dead clicks',
    activeDelta: 'on “Pay Now” CTA',
    contextSummary: 'Analyzing /checkout/payment overlay · Mobile Safari filter',
    whatHappened:
      'The “Pay Now” button is absorbing 61.4% of all dead clicks on the payment page—up 4.6× from baseline—because users see no feedback while the payment token stalls.',
    highlights: [
      { label: 'Dead-click rate on CTA', value: '61.4% (+4.6× baseline)' },
      { label: 'Scroll abandonment', value: 'No change (below-fold stable)' },
      { label: 'Device isolation', value: 'iOS Safari only' },
    ],
    whySummary:
      'Heatmap clicks alone look like a broken button, but connecting Session Replay and network telemetry shows the root cause is a 504 backend timeout on Apple Pay tokenization rather than a layout overlap.',
    connectedEvidence: [
      {
        source: 'Session Replay',
        finding: 'Button receives touch events cleanly; handler waits indefinitely on unresolved promise.',
      },
      {
        source: 'Dashboards',
        finding: 'Ties this click cluster directly to the −34% revenue drop since 09:12 UTC.',
      },
      {
        source: 'Journeys',
        finding: 'Users never scroll back up to switch payment options once the CTA freezes.',
      },
    ],
    toolTrace: [
      {
        fn: 'analyze_zone_anomalies',
        params: 'page="/checkout/payment", metric="dead_clicks", device="ios"',
        result: 'selector="#pay-submit", rate=61.4%, baseline=13.2%',
      },
      {
        fn: 'cross_check_network_errors',
        params: 'selector="#pay-submit", window="6h"',
        result: '94% of dead-click sessions contain pending or 504 /apple-pay/token call',
      },
    ],
    howSummary:
      'Add an inline loading state on tap, cap gateway wait at 3 seconds, and surface an inline error prompt offering one-tap fallback to card entry.',
    fixActions: [
      {
        label: 'Attach annotated zone snapshot',
        detail: 'Packages heatmap click density alongside the correlated 504 network error.',
      },
      {
        label: 'Compare against Chrome mobile',
        detail: 'Opens side-by-side overlay verifying Chrome stays at 11% normal click density.',
      },
    ],
    proactivePrompts: [
      'Is this dead-click spike a UI bug or an API error?',
      'Which element lost engagement after release v4.18.2?',
      'Quantify revenue tied to this button cluster',
    ],
  },
  journeys: {
    id: 'journeys',
    label: 'Journeys',
    surfaceName: 'Purchase Funnel · Cart → Order Confirmation',
    signalBadge: 'Step 3 drop-off +41 pts',
    activeMetric: '38.2% completion',
    activeDelta: 'vs. 79.4% baseline',
    contextSummary: 'Tracing Cart → Confirmation funnel · Last 6 hours',
    whatHappened:
      'Funnel completion between Payment Method and Order Confirmation collapsed from 79.4% to 38.2% on iOS Safari, while Cart → Shipping stayed completely healthy.',
    highlights: [
      { label: 'Step-3 completion', value: '38.2% (−41.2 pts)' },
      { label: 'Recovery via alternate method', value: '9% (low fallback visibility)' },
      { label: 'Estimated daily run-rate risk', value: '$1.2M if unresolved' },
    ],
    whySummary:
      'Connecting Journey drop-off to Session Replay and Dashboards isolates the break to Apple Pay tokenization timeouts introduced in v4.18.2—not shipping cost or promo-code friction.',
    connectedEvidence: [
      {
        source: 'Dashboards',
        finding: 'Confirms $324,248 impact in the first 6 hours since deployment.',
      },
      {
        source: 'Session Replay',
        finding: 'Shows shoppers hitting repeated 504 timeouts with no clear fallback path.',
      },
      {
        source: 'Heatmaps (Visible)',
        finding: 'Alternate card selector sits collapsed above the fold and receives <4% of clicks.',
      },
    ],
    toolTrace: [
      {
        fn: 'diff_funnel_conversion',
        params: 'funnel="checkout_v3", split_by="browser_os"',
        result: 'step="payment_to_confirm", ios_safari=-41.2pts, chrome=+0.4pts',
      },
      {
        fn: 'attribute_dropoff_causes',
        params: 'step="payment_to_confirm", top_k=3',
        result: '1. apple_pay_504 (84%) · 2. validation_error (9%) · 3. price_exit (7%)',
      },
    ],
    howSummary:
      'Roll back v4.18.2 immediately to restore the 79% step conversion, and auto-expand the credit card option whenever Apple Pay fails to respond within 3 seconds.',
    fixActions: [
      {
        label: 'Save funnel investigation',
        detail: 'Stores linked Journey, Replay, and Dashboard evidence for post-mortem.',
      },
      {
        label: 'Monitor step-3 conversion',
        detail: 'Sends Slack alert when Payment → Confirmation returns above 75%.',
      },
    ],
    proactivePrompts: [
      'What caused the Step 3 drop-off after 09:00?',
      'How many dropped users came back on desktop?',
      'Estimate full-day revenue impact if unpatched',
    ],
  },
};

const PREDEFINED_AGENTS = [
  {
    id: 'conversion-drop',
    name: 'Conversion Drop Investigator',
    scope: 'Dashboards + Replay + Journeys',
    defaultRule: 'Triggers when step conversion falls >10% vs. 7-day hour baseline',
  },
  {
    id: 'api-friction',
    name: 'API & Checkout Friction Triage',
    scope: 'Network Telemetry + Heatmaps',
    defaultRule: 'Links 4xx/5xx spikes directly to rage clicks and dead-click zones',
  },
  {
    id: 'release-watch',
    name: 'Release Health Watchdog',
    scope: 'All platform modules (Safe defaults)',
    defaultRule: 'Compares post-deploy 6h window across web, iOS, and Android',
  },
];

export const FelixAIInteractive: React.FC = () => {
  const [contextId, setContextId] = useState<PlatformContext>('dashboard');
  const [step, setStep] = useState<LoopStep>('what');
  const [depth, setDepth] = useState<UserDepth>('business');
  const [agentHidden, setAgentHidden] = useState(false);
  const [branchState, setBranchState] = useState<BranchAction>('none');
  const [selectedAgent, setSelectedAgent] = useState<string>('conversion-drop');
  const [builderOpen, setBuilderOpen] = useState(false);
  const [customAgentName, setCustomAgentName] = useState('iOS Payment Timeout Watch');
  const [customSaved, setCustomSaved] = useState(false);

  const ctx = CONTEXTS[contextId];

  const handleContextChange = (next: PlatformContext) => {
    setContextId(next);
    setBranchState('none');
    setAgentHidden(false);
  };

  return (
    <div className="fx-explorer" aria-label="Interactive Felix AI Digital Analyst workspace">
      {/* Top Bar: Platform Context Switcher + Adaptive Depth Toggle */}
      <div className="fx-explorer__toolbar">
        <div className="fx-explorer__group">
          <span className="fx-explorer__label">Platform context</span>
          <div className="fx-seg" role="tablist" aria-label="Switch Quantum Metric feature context">
            {(Object.keys(CONTEXTS) as PlatformContext[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={contextId === key}
                className={`fx-seg__btn${contextId === key ? ' is-active' : ''}`}
                onClick={() => handleContextChange(key)}
              >
                {CONTEXTS[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="fx-explorer__group">
          <span className="fx-explorer__label">Adaptive depth</span>
          <div className="fx-seg" role="tablist" aria-label="Switch between Business Manager and Technical Analyst mode">
            <button
              type="button"
              role="tab"
              aria-selected={depth === 'business'}
              className={`fx-seg__btn${depth === 'business' ? ' is-active' : ''}`}
              onClick={() => {
                setDepth('business');
                setBuilderOpen(false);
              }}
            >
              Business Manager
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={depth === 'analyst'}
              className={`fx-seg__btn${depth === 'analyst' ? ' is-active' : ''}`}
              onClick={() => setDepth('analyst')}
            >
              Technical Analyst
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Stage: Host Platform Canvas + Traveling Felix AI Drawer */}
      <div className={`fx-stage${agentHidden ? ' is-agent-hidden' : ''}`}>
        {/* Left: Host Quantum Metric Surface */}
        <div className="fx-host">
          <div className="fx-host__bar">
            <div className="fx-host__crumb">
              <span className="fx-host__brand">Quantum Metric</span>
              <span aria-hidden="true">/</span>
              <span>{ctx.label}</span>
              <span aria-hidden="true">/</span>
              <strong>{ctx.surfaceName}</strong>
            </div>

            {agentHidden && (
              <button
                type="button"
                className="fx-reopen-btn"
                onClick={() => setAgentHidden(false)}
              >
                Open Felix AI
              </button>
            )}
          </div>

          <div className="fx-host__canvas">
            <div className="fx-host__kpi-strip">
              <div className="fx-host__kpi">
                <span className="fx-host__kpi-label">Active signal</span>
                <strong className="fx-host__kpi-val fx-tabular">{ctx.activeMetric}</strong>
                <span className="fx-host__kpi-delta">{ctx.activeDelta}</span>
              </div>
              <div className="fx-host__kpi">
                <span className="fx-host__kpi-label">Detection scope</span>
                <strong className="fx-host__kpi-sub">{ctx.signalBadge}</strong>
                <span className="fx-host__kpi-note">
                  Linked across Replay, Dashboards, Heatmaps &amp; Journeys
                </span>
              </div>
            </div>

            {/* Minimalist Contextual Visualization representing the active QM feature */}
            <div className="fx-host__viz" aria-hidden="true">
              <div className="fx-host__viz-head">
                <span>
                  {contextId === 'dashboard' && 'Checkout revenue · hourly trend (UTC)'}
                  {contextId === 'replay' && 'Session #QM-904812 · DOM & network timeline'}
                  {contextId === 'heatmaps' && '/checkout/payment · click zone density'}
                  {contextId === 'journeys' && 'Checkout funnel · step conversion rate'}
                </span>
                <span className="fx-tabular">09:12 UTC inflection</span>
              </div>
              <div className="fx-host__bars">
                {[82, 86, 84, 88, 79, 85, 52, 46, 44, 48, 43, 45].map((h, i) => (
                  <span
                    key={i}
                    className={`fx-host__bar-col${i >= 6 ? ' is-anomaly' : ''}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="fx-host__viz-foot">
                <span>Baseline window</span>
                <span>Release v4.18.2 deployed → anomaly detected</span>
              </div>
            </div>

            {/* Proactive suggestions directly from the active surface */}
            <div className="fx-prompts">
              <span className="fx-prompts__label">
                Proactive suggestions — never start from a blank prompt
              </span>
              <div className="fx-prompts__list">
                {ctx.proactivePrompts.map((prompt, idx) => (
                  <button
                    key={prompt}
                    type="button"
                    className="fx-prompt-btn"
                    onClick={() => {
                      setAgentHidden(false);
                      setStep(idx === 0 ? 'what' : idx === 1 ? 'why' : 'how');
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Traveling Felix AI Agent Panel */}
        {!agentHidden && (
          <aside className="fx-agent" aria-label="Felix AI traveling agent panel">
            <div className="fx-agent__head">
              <div>
                <div className="fx-agent__title-row">
                  <span className="fx-agent__mark" aria-hidden="true">
                    F
                  </span>
                  <h3 className="fx-agent__title">Felix AI</h3>
                  <span className="fx-agent__mode">
                    {depth === 'business' ? 'Plain-language mode' : 'Analyst inspection mode'}
                  </span>
                </div>
                <p className="fx-agent__context">{ctx.contextSummary}</p>
              </div>
              <button
                type="button"
                className="fx-agent__hide"
                onClick={() => setAgentHidden(true)}
                aria-label="Hide Felix AI when the job is done"
                title="Hide when the job is done"
              >
                Hide
              </button>
            </div>

            {/* Technical Analyst Extra: Predefined Agent Picker / Custom Builder */}
            {depth === 'analyst' && (
              <div className="fx-analyst-bar">
                <div className="fx-analyst-bar__top">
                  <span className="fx-analyst-bar__label">Active agent</span>
                  <button
                    type="button"
                    className="fx-analyst-bar__toggle"
                    onClick={() => setBuilderOpen((prev) => !prev)}
                  >
                    {builderOpen ? 'Close builder' : '+ Create custom agent'}
                  </button>
                </div>

                {!builderOpen ? (
                  <div className="fx-agent-picker" role="radiogroup" aria-label="Choose predefined agent">
                    {PREDEFINED_AGENTS.map((ag) => (
                      <button
                        key={ag.id}
                        type="button"
                        role="radio"
                        aria-checked={selectedAgent === ag.id}
                        className={`fx-agent-opt${selectedAgent === ag.id ? ' is-selected' : ''}`}
                        onClick={() => setSelectedAgent(ag.id)}
                      >
                        <strong>{ag.name}</strong>
                        <span>{ag.scope}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="fx-builder">
                    <label className="fx-builder__field">
                      <span>Agent name</span>
                      <input
                        type="text"
                        value={customAgentName}
                        onChange={(e) => {
                          setCustomAgentName(e.target.value);
                          setCustomSaved(false);
                        }}
                      />
                    </label>
                    <p className="fx-builder__safe">
                      <strong>Safe defaults enabled:</strong> read-only query scope, 7-day hour-matched baseline, mandatory evidence citation per claim.
                    </p>
                    <div className="fx-builder__actions">
                      <button
                        type="button"
                        className="fx-btn-primary"
                        onClick={() => setCustomSaved(true)}
                      >
                        {customSaved ? 'Saved to workspace' : 'Save custom agent'}
                      </button>
                      <button
                        type="button"
                        className="fx-btn-ghost"
                        onClick={() => setBuilderOpen(false)}
                      >
                        Back to answer
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* One Simple Loop: What happened → Why → How to fix */}
            <div className="fx-loop-tabs" role="tablist" aria-label="Felix AI three-step loop">
              <button
                type="button"
                role="tab"
                aria-selected={step === 'what'}
                className={`fx-loop-tab${step === 'what' ? ' is-active' : ''}`}
                onClick={() => setStep('what')}
              >
                <span className="fx-loop-tab__num">1</span>
                <span>What happened</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={step === 'why'}
                className={`fx-loop-tab${step === 'why' ? ' is-active' : ''}`}
                onClick={() => setStep('why')}
              >
                <span className="fx-loop-tab__num">2</span>
                <span>Why</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={step === 'how'}
                className={`fx-loop-tab${step === 'how' ? ' is-active' : ''}`}
                onClick={() => setStep('how')}
              >
                <span className="fx-loop-tab__num">3</span>
                <span>How to fix</span>
              </button>
            </div>

            {/* Loop Step Content */}
            <div className="fx-agent__body" role="tabpanel">
              {step === 'what' && (
                <div className="fx-step-panel">
                  <p className="fx-step-panel__lead">{ctx.whatHappened}</p>
                  <dl className="fx-highlights">
                    {ctx.highlights.map((item) => (
                      <div key={item.label} className="fx-highlights__row">
                        <dt>{item.label}</dt>
                        <dd className="fx-tabular">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    type="button"
                    className="fx-inline-next"
                    onClick={() => setStep('why')}
                  >
                    Inspect why this happened →
                  </button>
                </div>
              )}

              {step === 'why' && (
                <div className="fx-step-panel">
                  <p className="fx-step-panel__lead">{ctx.whySummary}</p>

                  <div className="fx-evidence">
                    <span className="fx-evidence__head">
                      Connected cross-platform findings
                    </span>
                    <ul className="fx-evidence__list">
                      {ctx.connectedEvidence.map((ev) => (
                        <li key={ev.source}>
                          <strong>{ev.source}:</strong> {ev.finding}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {depth === 'analyst' && (
                    <div className="fx-trace">
                      <span className="fx-evidence__head">
                        Transparent function-call execution trace
                      </span>
                      <ol className="fx-trace__list">
                        {ctx.toolTrace.map((call) => (
                          <li key={call.fn}>
                            <code className="fx-trace__fn">{call.fn}({call.params})</code>
                            <span className="fx-trace__res">{call.result}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  <button
                    type="button"
                    className="fx-inline-next"
                    onClick={() => setStep('how')}
                  >
                    See recommended fixes →
                  </button>
                </div>
              )}

              {step === 'how' && (
                <div className="fx-step-panel">
                  <p className="fx-step-panel__lead">{ctx.howSummary}</p>
                  <div className="fx-fixes">
                    {ctx.fixActions.map((fix) => (
                      <div key={fix.label} className="fx-fix-card">
                        <strong>{fix.label}</strong>
                        <p>{fix.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Optional Scalable Branches: Why · Save · Monitor */}
            <div className="fx-agent__foot">
              <span className="fx-agent__foot-label">Branches</span>
              <div className="fx-branches">
                <button
                  type="button"
                  className={`fx-branch-btn${step === 'why' ? ' is-active' : ''}`}
                  onClick={() => setStep('why')}
                >
                  Why
                </button>
                <button
                  type="button"
                  className={`fx-branch-btn${branchState === 'saved' ? ' is-active' : ''}`}
                  onClick={() =>
                    setBranchState((prev) => (prev === 'saved' ? 'none' : 'saved'))
                  }
                >
                  {branchState === 'saved' ? 'Saved ✓' : 'Save'}
                </button>
                <button
                  type="button"
                  className={`fx-branch-btn${branchState === 'monitored' ? ' is-active' : ''}`}
                  onClick={() =>
                    setBranchState((prev) => (prev === 'monitored' ? 'none' : 'monitored'))
                  }
                >
                  {branchState === 'monitored' ? 'Monitoring ✓' : 'Monitor'}
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
