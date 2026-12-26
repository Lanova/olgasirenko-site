import React, { useState } from 'react';

type ScenarioId = 'scoped-qa' | 'clarify' | 'edit-preview' | 'recovery' | 'boundaries';
type PreviewStatus = 'preview' | 'updated' | 'added' | 'undone';
type ClarifyChoice = 'actual' | 'planned' | 'deductions';

const SCENARIOS: { id: ScenarioId; phase: string; label: string; prompt: string }[] = [
  {
    id: 'scoped-qa',
    phase: 'Phase 3A · Scoped Q&A',
    label: 'Ask a tile “why?”',
    prompt: 'Why is Trade spend vs plan at 91%?',
  },
  {
    id: 'clarify',
    phase: 'Phase 3A · Guardrail',
    label: 'Clarify ambiguity',
    prompt: 'What is our spend right now?',
  },
  {
    id: 'edit-preview',
    phase: 'Phase 3B · Preview & Undo',
    label: 'Edit a tile via chat',
    prompt: 'Compare Active Promotions to last year',
  },
  {
    id: 'recovery',
    phase: 'North Star · Decision-first',
    label: '$340K dispute recovery',
    prompt: 'What needs my attention today?',
  },
  {
    id: 'boundaries',
    phase: 'Phase 3A · Trust states',
    label: 'Read-only & retry',
    prompt: 'Add a new ROI tile to my tab',
  },
];

const CLARIFY_OPTIONS: Record<
  ClarifyChoice,
  { title: string; dataset: string; answer: string; figure: string }
> = {
  actual: {
    title: 'Actual trade spend (paid)',
    dataset: 'Spend (actual vs. plan vs. budget) · YTD 2026',
    figure: '$3.05M',
    answer:
      'Realized trade spend paid across all customers year to date—tracking 9% ($300K) under the $3.35M plan.',
  },
  planned: {
    title: 'Planned promotion spend',
    dataset: 'Promotion lines (non-cancelled) · YTD 2026',
    figure: '$3.35M',
    answer:
      'Expected trade spend committed across 24 planned promotions in 2026 before shipment actuals settle.',
  },
  deductions: {
    title: 'Open deduction balance',
    dataset: 'Deduction lines · All-time vs. YTD 2026',
    figure: '$1.24M open',
    answer:
      'Still-unresolved deduction dollars. Because all-time balance differs materially from YTD, the Agent confirms the timeframe before running.',
  },
};

export const VividlyAIChatShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<ScenarioId>('scoped-qa');
  const [clarifyChoice, setClarifyChoice] = useState<ClarifyChoice>('actual');
  const [previewStatus, setPreviewStatus] = useState<PreviewStatus>('preview');
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const [disputeApproved, setDisputeApproved] = useState<boolean>(false);
  const [retried, setRetried] = useState<boolean>(false);

  const active = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];
  const selectedClarify = CLARIFY_OPTIONS[clarifyChoice];

  return (
    <div className="vh-chat" aria-label="Interactive Vividly AI Agent chat examples">
      <div className="vh-chat__tabs" role="tablist" aria-label="AI Agent conversation examples">
        {SCENARIOS.map((sc) => {
          const isSelected = sc.id === active.id;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`vh-chat__tab${isSelected ? ' is-active' : ''}`}
              onClick={() => setActiveId(sc.id)}
            >
              <span className="vh-chat__tab-phase">{sc.phase}</span>
              <span className="vh-chat__tab-label">{sc.label}</span>
            </button>
          );
        })}
      </div>

      <div className="vh-chat__stage" role="tabpanel">
        {/* Left: Anchored Hub Surface Context */}
        <div className="vh-chat__canvas">
          <div className="vh-chat__canvas-bar">
            <span className="vh-chat__canvas-context">
              {activeId === 'scoped-qa' && 'Hub tile in scope · Trade spend vs plan'}
              {activeId === 'clarify' && 'Global prompt bar · Finance & Sales · YTD 2026'}
              {activeId === 'edit-preview' && 'Hub tile in scope · Active Promotions'}
              {activeId === 'recovery' && 'North Star · Morning decision summary'}
              {activeId === 'boundaries' && 'Phase 3A · Read-only guardrail & worker retry'}
            </span>
            <span className="vh-chat__canvas-mode">
              {activeId === 'edit-preview' && previewStatus === 'updated'
                ? 'AI edited · Aug 24'
                : 'Push panel · 480px'}
            </span>
          </div>

          {activeId === 'scoped-qa' && (
            <div className="vh-specimen-tile vh-specimen-tile--focused">
              <div className="vh-specimen-tile__top">
                <span className="vh-specimen-tile__title">Trade spend vs plan →</span>
                <span className="vh-chat__scope-note">In Agent scope</span>
              </div>
              <div className="vh-specimen-tile__metric">
                <span className="vh-specimen-tile__value vh-tabular">91%</span>
                <span className="vh-specimen-tile__sub vh-tabular">
                  $3.05M actual of $3.35M plan · −$300K variance
                </span>
              </div>
              <div className="vh-bullet__track" aria-hidden="true">
                <div className="vh-bullet__fill vh-bullet__fill--ok" style={{ width: '75.8%' }} />
                <div className="vh-bullet__plan-mark" style={{ left: '83.3%' }} />
              </div>
              <p className="vh-craft__note">
                Clicking the sparkle icon on any tile opens the push-style panel scoped strictly to that metric, preserving active global filters (Customer: All · YTD 2026).
              </p>
            </div>
          )}

          {activeId === 'clarify' && (
            <div className="vh-chat__prompt-card">
              <span className="vh-craft__subhead">Why clarification beats guessing</span>
              <p className="vh-chat__prompt-body">
                In CPG trade promotion management, “spend” can mean paid actuals, planned promotion commitments, or open deduction liability—and all-time balances differ sharply from YTD. Rather than guessing and eroding trust, the Agent surfaces each governed catalog definition and waits for one click.
              </p>
              <div className="vh-chat__clarify-result">
                <span className="vh-chat__clarify-ds">{selectedClarify.dataset}</span>
                <strong className="vh-chat__clarify-num vh-tabular">{selectedClarify.figure}</strong>
                <p className="vh-chat__clarify-desc">{selectedClarify.answer}</p>
              </div>
            </div>
          )}

          {activeId === 'edit-preview' && (
            <div className="vh-chat__edit-wrap">
              <div
                className={`vh-specimen-tile${
                  previewStatus === 'preview' ? ' vh-specimen-tile--focused' : ''
                }`}
              >
                <div className="vh-specimen-tile__top">
                  <span className="vh-specimen-tile__title">
                    Active Promotions {previewStatus === 'updated' ? '· vs. 2025' : ''} →
                  </span>
                  <span className="vh-chat__scope-note">
                    {previewStatus === 'updated'
                      ? 'AI edited · Aug 24'
                      : previewStatus === 'added'
                        ? 'Original kept'
                        : 'Previewing edit'}
                  </span>
                </div>
                <div className="vh-specimen-tile__metric">
                  <span className="vh-specimen-tile__value vh-tabular">24</span>
                  <span className="vh-specimen-tile__sub vh-tabular">
                    {previewStatus === 'updated'
                      ? '2026 YTD vs. 19 in 2025 (+26.3% YoY) · $3.35M expected'
                      : 'Planned promotions · 11 completed promos still open'}
                  </span>
                </div>
                {previewStatus === 'updated' && (
                  <p className="vh-craft__note">
                    Provenance contract: once edited by the Agent, a single grey <strong>AI edited</strong> trigger replaces (i) and sparkle—showing calculation, filters, and “Edited with Vividly Agent · Aug 24” on hover.
                  </p>
                )}
              </div>

              {previewStatus === 'added' && (
                <div className="vh-specimen-tile">
                  <div className="vh-specimen-tile__top">
                    <span className="vh-specimen-tile__title">Active Promotions · YoY Copy →</span>
                    <span className="vh-chat__scope-note">New tile · AI edited</span>
                  </div>
                  <div className="vh-specimen-tile__metric">
                    <span className="vh-specimen-tile__value vh-tabular">24 vs 19</span>
                    <span className="vh-specimen-tile__sub vh-tabular">
                      +26.3% vs. 2025 · placed beside original tile
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeId === 'recovery' && (
            <div className="vh-chat__prompt-card">
              <span className="vh-craft__subhead">Good morning, Dana</span>
              <strong className="vh-chat__morning-head vh-tabular">
                Three things need a decision · $530K recoverable
              </strong>
              <ul className="vh-chat__morning-list">
                <li>
                  <span>Walmart Q3 trade spend</span>
                  <strong className="vh-tabular">+28% over plan</strong>
                </li>
                <li>
                  <span>Kroger deduction dispute window</span>
                  <strong className="vh-tabular">$340K · closes in 4 days</strong>
                </li>
                <li>
                  <span>Target BOGO promo ROI</span>
                  <strong className="vh-tabular">0.7× realized ROI</strong>
                </li>
              </ul>
              <p className="vh-chat__quiet-win">
                <strong>Quiet auto-reconciliation:</strong> $182K in deductions matched cleanly to 3 promotions — analyzed, nothing to decide.
              </p>
            </div>
          )}

          {activeId === 'boundaries' && (
            <div className="vh-chat__prompt-card">
              <span className="vh-craft__subhead">Why Phase 3A ships read-only first</span>
              <p className="vh-chat__prompt-body">
                Shipping read-only Q&amp;A in Phase 3A let teams validate answer accuracy and dataset grounding in production before enabling write/edit permissions in Phase 3B. Every failure mode—unsupported requests, ambiguous terms, and worker timeouts—was designed explicitly in Claude Design so the chat never hallucinates capabilities.
              </p>
            </div>
          )}
        </div>

        {/* Right: Vividly Agent Push Side Panel */}
        <div className="vh-chat__panel" aria-label="Vividly Agent conversation transcript">
          <div className="vh-chat__panel-head">
            <span className="vh-chat__panel-title">Vividly Agent</span>
            <span className="vh-chat__panel-meta">{active.phase}</span>
          </div>

          <div className="vh-chat__user-msg">
            <span className="vh-chat__role">You</span>
            <p>{active.prompt}</p>
          </div>

          <div className="vh-chat__agent-msg">
            <span className="vh-chat__role">Vividly Agent</span>

            {activeId === 'scoped-qa' && (
              <>
                <span className="vh-chat__progress">
                  Checked Spend (actual vs. plan) · YTD 2026 · All customers
                </span>
                <p>
                  Portfolio trade spend is <strong>91% of plan ($3.05M of $3.35M)</strong>. Under-spend at Albertsons (−$60K) and Wegmans (−$35K) offsets overspend at Kroger and Publix (+$40K each).
                </p>
                <table className="vh-chat__mini-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Actual</th>
                      <th>Variance</th>
                    </tr>
                  </thead>
                  <tbody className="vh-tabular">
                    <tr>
                      <td>Kroger</td>
                      <td>$820K</td>
                      <td className="is-over">+$40K</td>
                    </tr>
                    <tr>
                      <td>Publix</td>
                      <td>$510K</td>
                      <td className="is-over">+$40K</td>
                    </tr>
                    <tr>
                      <td>Albertsons</td>
                      <td>$640K</td>
                      <td className="is-under">−$60K</td>
                    </tr>
                  </tbody>
                </table>
                <div className="vh-chat__msg-foot">
                  <span className="vh-chat__cite">Source: Spend vs. plan · YTD 2026</span>
                  <div className="vh-chat__fb">
                    <button
                      type="button"
                      className={`vh-chat__fb-btn${feedback === 'up' ? ' is-active' : ''}`}
                      onClick={() => setFeedback('up')}
                      aria-pressed={feedback === 'up'}
                    >
                      Helpful
                    </button>
                    <button
                      type="button"
                      className={`vh-chat__fb-btn${feedback === 'down' ? ' is-active' : ''}`}
                      onClick={() => setFeedback('down')}
                      aria-pressed={feedback === 'down'}
                    >
                      Flag issue
                    </button>
                  </div>
                </div>
              </>
            )}

            {activeId === 'clarify' && (
              <>
                <p>
                  “Spend” matches three governed metrics in Vividly. Pick the one you want me to compute—I won’t guess:
                </p>
                <div className="vh-chat__choice-list">
                  {(
                    [
                      { id: 'actual', label: 'Actual trade spend (paid · YTD 2026)' },
                      { id: 'planned', label: 'Planned promotion spend (expected)' },
                      { id: 'deductions', label: 'Open deduction balance (choose all-time or YTD)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`vh-chat__choice-btn${clarifyChoice === opt.id ? ' is-active' : ''}`}
                      onClick={() => setClarifyChoice(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeId === 'edit-preview' && (
              <>
                <p>
                  {previewStatus === 'preview' &&
                    'Preview ready: adding 2025 YoY comparison to Active Promotions (24 vs. 19, +26.3%). Nothing has been changed yet—choose how to apply:'}
                  {previewStatus === 'updated' &&
                    'Card updated: Active Promotions now shows 2025 vs. 2026 comparison with provenance tag “AI edited · Aug 24.”'}
                  {previewStatus === 'added' &&
                    'Added as new tile beside Active Promotions so your original baseline stays untouched.'}
                  {previewStatus === 'undone' &&
                    'Change reverted cleanly. Active Promotions restored to its previous configuration.'}
                </p>

                <div className="vh-chat__action-row">
                  <button
                    type="button"
                    className={`vh-chat__action-btn vh-chat__action-btn--primary${
                      previewStatus === 'updated' ? ' is-done' : ''
                    }`}
                    onClick={() => setPreviewStatus('updated')}
                  >
                    Update tile
                  </button>
                  <button
                    type="button"
                    className="vh-chat__action-btn"
                    onClick={() => setPreviewStatus('added')}
                  >
                    Add as new tile
                  </button>
                  {(previewStatus === 'updated' || previewStatus === 'added') && (
                    <button
                      type="button"
                      className="vh-chat__action-btn vh-chat__action-btn--ghost"
                      onClick={() => setPreviewStatus('undone')}
                    >
                      Undo
                    </button>
                  )}
                  {previewStatus === 'undone' && (
                    <button
                      type="button"
                      className="vh-chat__action-btn vh-chat__action-btn--ghost"
                      onClick={() => setPreviewStatus('preview')}
                    >
                      Preview again
                    </button>
                  )}
                </div>
              </>
            )}

            {activeId === 'recovery' && (
              <>
                <span className="vh-chat__progress">
                  Recommended — you decide · Kroger deduction #44821
                </span>
                <p>
                  Kroger deducted <strong>$340K</strong> against a Q3 display promotion that already cleared under invoice #9910. Backup proof is attached and the dispute window closes in <strong>4 days</strong>.
                </p>
                <div className="vh-chat__action-row">
                  <button
                    type="button"
                    className="vh-chat__action-btn vh-chat__action-btn--primary"
                    onClick={() => setDisputeApproved((prev) => !prev)}
                  >
                    {disputeApproved
                      ? 'Dispute queued · Undo'
                      : 'Confirm $340K dispute draft'}
                  </button>
                </div>
                <span className="vh-chat__cite">
                  {disputeApproved
                    ? 'Human-confirmed: draft sent to Finance review with full deduction audit trail.'
                    : 'Agent drafts the dispute packet; nothing submits to the retailer without explicit human sign-off.'}
                </span>
              </>
            )}

            {activeId === 'boundaries' && (
              <>
                <p>
                  <strong>Read-only boundary (Phase 3A):</strong> I can’t add or edit tiles yet—tile creation unlocks in Phase 3B. Here’s what I can answer right now: <em>“Which promotion had the lowest ROI?”</em> or <em>“Compare Q3 spend to last year.”</em>
                </p>
                <div className="vh-chat__error-box">
                  <span>
                    {retried
                      ? 'Query recovered: 24 active promotions loaded in 1.1s from Spend vs. plan.'
                      : 'Worker timeout: couldn’t reach the promotion ledger. Your conversation is intact.'}
                  </span>
                  <button
                    type="button"
                    className="vh-chat__action-btn"
                    onClick={() => setRetried((prev) => !prev)}
                  >
                    {retried ? 'Simulate timeout' : 'Retry'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
