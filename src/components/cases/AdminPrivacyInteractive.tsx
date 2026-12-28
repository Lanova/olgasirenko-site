import React, { useMemo, useState } from 'react';

type IndustryId = 'retail' | 'travel' | 'banking';
type PlatformFilter = 'all' | 'Web' | 'iOS' | 'Android';
type CapturePolicy = 'capture' | 'encrypt' | 'block';
type ViewScope = 'review' | 'all';

interface PrivacyRule {
  id: string;
  field: string;
  selector: string;
  platform: 'Web' | 'iOS' | 'Android';
  category: string;
  defaultPolicy: CapturePolicy;
  needsHumanReview: boolean;
  reason: string;
}

interface IndustryConfig {
  id: IndustryId;
  label: string;
  estimatedMinutes: number;
  summary: string;
  rules: PrivacyRule[];
}

interface AuditEntry {
  id: string;
  time: string;
  actor: string;
  field: string;
  platform: string;
  change: string;
}

const POLICY_LABELS: Record<CapturePolicy, string> = {
  capture: 'Capture',
  encrypt: 'Encrypt',
  block: 'Do not capture',
};

const INDUSTRIES: Record<IndustryId, IndustryConfig> = {
  retail: {
    id: 'retail',
    label: 'Retail',
    estimatedMinutes: 14,
    summary:
      'Pre-configured for checkout funnels, loyalty IDs, gift card balances, and omnichannel mobile carts across Web, iOS, and Android.',
    rules: [
      {
        id: 'ret-card',
        field: 'Payment card number & CVV',
        selector: 'input[autocomplete="cc-number"], #cvv-field',
        platform: 'Web',
        category: 'Payment PCI',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Auto-blocked by PCI default across all retail checkout templates.',
      },
      {
        id: 'ret-pwd',
        field: 'Account password & reset token',
        selector: 'input[type="password"], .auth-reset-code',
        platform: 'Web',
        category: 'Authentication',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Never captured at point of capture; enforced automatically.',
      },
      {
        id: 'ret-loyalty',
        field: 'Loyalty member number',
        selector: 'QMTextField.loyaltyId · /checkout/rewards',
        platform: 'iOS',
        category: 'Customer ID',
        defaultPolicy: 'encrypt',
        needsHumanReview: true,
        reason: 'Needs human choice: encrypt for cohort joins or exclude from replay.',
      },
      {
        id: 'ret-promo',
        field: 'Employee discount code',
        selector: 'input[name="promo_code"]',
        platform: 'Web',
        category: 'Checkout custom field',
        defaultPolicy: 'capture',
        needsHumanReview: true,
        reason: 'Custom field detected on checkout; confirm whether internal IDs can appear.',
      },
      {
        id: 'ret-gift',
        field: 'Gift card PIN & lookup balance',
        selector: 'android:id/giftcard_pin_input',
        platform: 'Android',
        category: 'Stored value',
        defaultPolicy: 'block',
        needsHumanReview: true,
        reason: 'Unlabeled numeric input on gift-card screen; verify block policy.',
      },
      {
        id: 'ret-email',
        field: 'Customer email address',
        selector: 'input[type="email"], QMTextField.email',
        platform: 'iOS',
        category: 'Personal data',
        defaultPolicy: 'encrypt',
        needsHumanReview: false,
        reason: 'Auto-encrypted at capture to support hashed session lookup without raw PII.',
      },
      {
        id: 'ret-addr',
        field: 'Shipping street address & phone',
        selector: '[data-checkout="shipping-address"]',
        platform: 'Android',
        category: 'Personal data',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Auto-blocked by retail PII pattern library.',
      },
      {
        id: 'ret-cart',
        field: 'Cart value & SKU interaction events',
        selector: 'auto-event://cart_update · checkout_step',
        platform: 'Web',
        category: 'Commerce telemetry',
        defaultPolicy: 'capture',
        needsHumanReview: false,
        reason: 'Non-PII behavioral signal required for revenue-impact quantification.',
      },
    ],
  },
  travel: {
    id: 'travel',
    label: 'Travel',
    estimatedMinutes: 15,
    summary:
      'Pre-configured for passenger manifests, passport & KTN inputs, frequent-flyer accounts, and mobile boarding flows.',
    rules: [
      {
        id: 'trv-passport',
        field: 'Passport & government ID number',
        selector: 'input[name="passport_number"], #gov-id',
        platform: 'Web',
        category: 'Travel document',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Auto-blocked by travel compliance defaults before payload leaves device.',
      },
      {
        id: 'trv-ktn',
        field: 'Known Traveler Number (KTN / TSA)',
        selector: 'QMTextField.ktnInput · /checkin/passenger',
        platform: 'iOS',
        category: 'Passenger compliance',
        defaultPolicy: 'block',
        needsHumanReview: true,
        reason: 'Detected custom passenger field; confirm strict block vs. encrypted lookup.',
      },
      {
        id: 'trv-pnr',
        field: 'Booking confirmation code (PNR)',
        selector: 'android:id/pnr_lookup_code',
        platform: 'Android',
        category: 'Reservation lookup',
        defaultPolicy: 'encrypt',
        needsHumanReview: true,
        reason: 'Needed for support triage? Encrypt preserves matching without exposing PNR.',
      },
      {
        id: 'trv-meal',
        field: 'Special assistance & dietary notes',
        selector: 'textarea[name="accessibility_notes"]',
        platform: 'Web',
        category: 'Sensitive free-text',
        defaultPolicy: 'block',
        needsHumanReview: true,
        reason: 'Free-text field may contain health details; confirm Do not capture.',
      },
      {
        id: 'trv-card',
        field: 'Payment card & billing security code',
        selector: 'input[autocomplete="cc-number"]',
        platform: 'Web',
        category: 'Payment PCI',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Auto-blocked by PCI default across booking and seat-upgrade steps.',
      },
      {
        id: 'trv-ff',
        field: 'Frequent-flyer tier & status',
        selector: 'auto-event://loyalty_tier_loaded',
        platform: 'iOS',
        category: 'Segment attribute',
        defaultPolicy: 'capture',
        needsHumanReview: false,
        reason: 'Non-identifying tier attribute safe for conversion segmentation.',
      },
      {
        id: 'trv-dob',
        field: 'Passenger date of birth',
        selector: 'android:id/passenger_dob_picker',
        platform: 'Android',
        category: 'Personal data',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Auto-blocked across Web, iOS, and Android passenger forms.',
      },
    ],
  },
  banking: {
    id: 'banking',
    label: 'Banking',
    estimatedMinutes: 16,
    summary:
      'Strict zero-trust financial defaults covering account & routing numbers, SSN/TIN fields, MFA tokens, and native mobile transfers.',
    rules: [
      {
        id: 'bnk-ssn',
        field: 'SSN / Tax ID & government identifier',
        selector: 'input[name="tin_ssn"], #identity-number',
        platform: 'Web',
        category: 'Regulated PII',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Auto-blocked by banking regulatory template at SDK capture layer.',
      },
      {
        id: 'bnk-mfa',
        field: 'One-time passcode & biometric prompt',
        selector: 'QMTextField.otpCode · /auth/verify',
        platform: 'iOS',
        category: 'Authentication',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Auto-blocked; authentication inputs never leave client session.',
      },
      {
        id: 'bnk-acct',
        field: 'Masked account suffix (last 4 digits)',
        selector: 'android:id/account_suffix_label',
        platform: 'Android',
        category: 'Account display',
        defaultPolicy: 'encrypt',
        needsHumanReview: true,
        reason: 'Confirm whether internal policy permits encrypted last-4 or requires block.',
      },
      {
        id: 'bnk-memo',
        field: 'Wire & Zelle transfer memo field',
        selector: 'input[name="transfer_memo"]',
        platform: 'Web',
        category: 'Free-text input',
        defaultPolicy: 'block',
        needsHumanReview: true,
        reason: 'Customer-typed memos often include names or invoice PII; confirm policy.',
      },
      {
        id: 'bnk-balance',
        field: 'Account balance readout on overview',
        selector: 'QMLabel.checkingBalance · /accounts',
        platform: 'iOS',
        category: 'Financial data',
        defaultPolicy: 'block',
        needsHumanReview: true,
        reason: 'Masked by default for banking; confirm exception only if synthetic test env.',
      },
      {
        id: 'bnk-routing',
        field: 'Full routing & IBAN input',
        selector: 'android:id/iban_routing_field',
        platform: 'Android',
        category: 'Regulated PII',
        defaultPolicy: 'block',
        needsHumanReview: false,
        reason: 'Auto-blocked across domestic and international transfer screens.',
      },
      {
        id: 'bnk-flow',
        field: 'Transfer step error & latency events',
        selector: 'auto-event://transfer_api_error',
        platform: 'Web',
        category: 'Reliability telemetry',
        defaultPolicy: 'capture',
        needsHumanReview: false,
        reason: 'Captures error codes without payload values for outage diagnostics.',
      },
    ],
  },
};

const INITIAL_AUDIT: AuditEntry[] = [
  {
    id: 'init-1',
    time: '09:12',
    actor: 'AI Auto-Config',
    field: 'Industry baseline applied',
    platform: 'Web · iOS · Android',
    change: 'Preset PCI, password, and PII capture policies before customer review',
  },
  {
    id: 'init-2',
    time: '09:14',
    actor: 'M. Patel (Customer Admin)',
    field: 'Customer email address',
    platform: 'iOS',
    change: 'Verified Encrypt at point of capture',
  },
];

export const AdminPrivacyInteractive: React.FC = () => {
  const [industry, setIndustry] = useState<IndustryId>('retail');
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all');
  const [scope, setScope] = useState<ViewScope>('review');
  const [query, setQuery] = useState('');
  const [overrides, setOverrides] = useState<Record<string, CapturePolicy>>({});
  const [reviewedIds, setReviewedIds] = useState<Record<string, boolean>>({});
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(INITIAL_AUDIT);

  const currentIndustry = INDUSTRIES[industry];

  const getPolicy = (rule: PrivacyRule): CapturePolicy =>
    overrides[rule.id] ?? rule.defaultPolicy;

  const visibleRules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return currentIndustry.rules.filter((rule) => {
      if (scope === 'review' && !rule.needsHumanReview) return false;
      if (platformFilter !== 'all' && rule.platform !== platformFilter) return false;
      if (
        q &&
        !rule.field.toLowerCase().includes(q) &&
        !rule.selector.toLowerCase().includes(q) &&
        !rule.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [currentIndustry, scope, platformFilter, query]);

  const counts = useMemo(() => {
    const all = currentIndustry.rules;
    const reviewTotal = all.filter((r) => r.needsHumanReview).length;
    const reviewDone = all.filter(
      (r) => r.needsHumanReview && reviewedIds[r.id]
    ).length;
    const automated = all.length - reviewTotal;
    return { total: all.length, reviewTotal, reviewDone, automated };
  }, [currentIndustry, reviewedIds]);

  const handlePolicyChange = (rule: PrivacyRule, nextPolicy: CapturePolicy) => {
    const prevPolicy = getPolicy(rule);
    setOverrides((prev) => ({ ...prev, [rule.id]: nextPolicy }));
    setReviewedIds((prev) => ({ ...prev, [rule.id]: true }));

    if (prevPolicy !== nextPolicy) {
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      setAuditLog((prev) => [
        {
          id: `${rule.id}-${Date.now()}`,
          time,
          actor: 'Customer Admin (You)',
          field: rule.field,
          platform: rule.platform,
          change: `${POLICY_LABELS[prevPolicy]} → ${POLICY_LABELS[nextPolicy]}`,
        },
        ...prev.slice(0, 5),
      ]);
    }
  };

  const handleConfirmRule = (rule: PrivacyRule) => {
    if (reviewedIds[rule.id]) return;
    setReviewedIds((prev) => ({ ...prev, [rule.id]: true }));
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    setAuditLog((prev) => [
      {
        id: `confirm-${rule.id}-${Date.now()}`,
        time,
        actor: 'Customer Admin (You)',
        field: rule.field,
        platform: rule.platform,
        change: `Confirmed ${POLICY_LABELS[getPolicy(rule)]}`,
      },
      ...prev.slice(0, 5),
    ]);
  };

  const handleIndustrySwitch = (nextIndustry: IndustryId) => {
    setIndustry(nextIndustry);
    setPlatformFilter('all');
    setQuery('');
  };

  const handleReset = () => {
    setOverrides({});
    setReviewedIds({});
    setQuery('');
    setPlatformFilter('all');
    setAuditLog(INITIAL_AUDIT);
  };

  return (
    <div
      className="ap-studio"
      role="region"
      aria-label="Interactive AI Privacy and Data Capture Setup walkthrough"
    >
      {/* Top Toolbar: Industry Selector + Progressive Disclosure Scope */}
      <div className="ap-studio__toolbar">
        <div className="fx-explorer__group">
          <span className="fx-explorer__label">1. Customer industry</span>
          <div className="fx-seg" role="tablist" aria-label="Customer industry">
            {(['retail', 'travel', 'banking'] as IndustryId[]).map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={industry === id}
                className={`fx-seg__btn${industry === id ? ' is-active' : ''}`}
                onClick={() => handleIndustrySwitch(id)}
              >
                {INDUSTRIES[id].label}
              </button>
            ))}
          </div>
        </div>

        <div className="fx-explorer__group">
          <span className="fx-explorer__label">2. Progressive disclosure</span>
          <div className="fx-seg" role="tablist" aria-label="Progressive disclosure view">
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'review'}
              className={`fx-seg__btn${scope === 'review' ? ' is-active' : ''}`}
              onClick={() => setScope('review')}
            >
              Needs review ({counts.reviewTotal})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'all'}
              className={`fx-seg__btn${scope === 'all' ? ' is-active' : ''}`}
              onClick={() => setScope('all')}
            >
              All settings ({counts.total})
            </button>
          </div>
        </div>
      </div>

      {/* Industry Summary Bar */}
      <div className="ap-studio__summary">
        <div className="ap-studio__summary-copy">
          <strong className="ap-studio__summary-title">
            {currentIndustry.label} AI baseline · Est. {currentIndustry.estimatedMinutes} min
            setup
          </strong>
          <p className="ap-studio__summary-text">{currentIndustry.summary}</p>
        </div>
        <div className="ap-studio__summary-stats fx-tabular">
          <span>
            <strong>{counts.automated}</strong> auto-configured
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong>
              {counts.reviewDone}/{counts.reviewTotal}
            </strong>{' '}
            decisions confirmed
          </span>
          <button type="button" className="ap-reset-link" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      {/* Filter Bar for Volume (Platform + Search) */}
      <div className="ap-studio__filters">
        <div className="ap-platform-tabs" role="group" aria-label="Filter by SDK platform">
          {(['all', 'Web', 'iOS', 'Android'] as PlatformFilter[]).map((plat) => (
            <button
              key={plat}
              type="button"
              aria-pressed={platformFilter === plat}
              className={`ap-filter-btn${platformFilter === plat ? ' is-active' : ''}`}
              onClick={() => setPlatformFilter(plat)}
            >
              {plat === 'all' ? 'All platforms' : plat}
            </button>
          ))}
        </div>

        <label className="ap-search">
          <span className="ap-sr-only">Filter privacy rules by field, selector, or category</span>
          <input
            type="search"
            className="ap-search__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by field, selector, or category…"
          />
        </label>
      </div>

      {/* Main Two-Column Stage: Rule Configuration List + Live Audit Trail */}
      <div className="ap-studio__stage">
        <div className="ap-rules">
          {visibleRules.length === 0 ? (
            <div className="ap-empty">
              <p>No settings match this filter.</p>
              <button
                type="button"
                className="fx-btn-ghost"
                onClick={() => {
                  setPlatformFilter('all');
                  setQuery('');
                  setScope('all');
                }}
              >
                Show all {currentIndustry.label} settings
              </button>
            </div>
          ) : (
            visibleRules.map((rule) => {
              const policy = getPolicy(rule);
              const isConfirmed = Boolean(reviewedIds[rule.id]);
              return (
                <div
                  key={rule.id}
                  className={`ap-rule-row${
                    rule.needsHumanReview && !isConfirmed ? ' is-attention' : ''
                  }`}
                >
                  <div className="ap-rule-row__info">
                    <div className="ap-rule-row__head">
                      <h4 className="ap-rule-row__title">{rule.field}</h4>
                      <span className="ap-rule-row__meta">
                        {rule.platform} · {rule.category}
                        {rule.needsHumanReview
                          ? isConfirmed
                            ? ' · Confirmed'
                            : ' · Needs decision'
                          : ' · Preset by AI'}
                      </span>
                    </div>
                    <code className="ap-rule-row__selector">{rule.selector}</code>
                    <p className="ap-rule-row__reason">{rule.reason}</p>
                  </div>

                  <div className="ap-rule-row__controls">
                    <div
                      className="ap-policy-seg"
                      role="group"
                      aria-label={`Point-of-capture policy for ${rule.field}`}
                    >
                      {(['capture', 'encrypt', 'block'] as CapturePolicy[]).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={policy === opt}
                          className={`ap-policy-btn ap-policy-btn--${opt}${
                            policy === opt ? ' is-selected' : ''
                          }`}
                          onClick={() => handlePolicyChange(rule, opt)}
                        >
                          {POLICY_LABELS[opt]}
                        </button>
                      ))}
                    </div>

                    {rule.needsHumanReview && !isConfirmed && (
                      <button
                        type="button"
                        className="ap-confirm-btn"
                        onClick={() => handleConfirmRule(rule)}
                      >
                        Keep recommended
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Configuration Change Audit Trail */}
        <aside className="ap-audit" aria-label="Configuration change log">
          <div className="ap-audit__head">
            <h4 className="ap-audit__title">Configuration change log</h4>
            <p className="ap-audit__sub">
              Every policy choice is tracked over time for compliance and audit review.
            </p>
          </div>
          <ol className="ap-audit__list">
            {auditLog.map((entry) => (
              <li key={entry.id} className="ap-audit__item">
                <div className="ap-audit__meta fx-tabular">
                  <span>{entry.time}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.actor}</span>
                </div>
                <strong className="ap-audit__field">
                  {entry.field} ({entry.platform})
                </strong>
                <span className="ap-audit__change">{entry.change}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
};
