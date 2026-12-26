import React, { useState } from 'react';

type WorkbenchTab = 'old-flow' | 'new-fix' | 'new-review' | 'diff-truth';
type ColumnVerb = 'Add' | 'Replace' | 'Clear' | 'Keep existing';
type TruthField = 'single' | 'multi' | 'comments' | 'required';
type TruthInput = 'new' | 'blank' | 'same' | 'clear';

const OLD_FLOW_STEPS = [
  {
    step: '01',
    title: 'Import menu: split entry point',
    screen: 'Before · 1 · Import menu',
    imgSrc: '/images/case/vividly/uploads/before-1-import-menu.png',
    imgAlt: 'Legacy Vividly Import dropdown showing only Upload New File and Update Existing.',
    uiSummary: 'Two rigid file-only choices: “Upload New File” or “Update Existing.” No way to bulk-edit promotions already in Vividly without exporting a spreadsheet first.',
    friction: 'Forced an Excel round-trip even for simple bulk edits across 20 promotions.',
  },
  {
    step: '02',
    title: 'Upload file: opaque drop zone',
    screen: 'Before · 2 · Upload file',
    imgSrc: '/images/case/vividly/uploads/before-2-upload-file.png',
    imgAlt: 'Legacy Step 1 Upload File wizard screen with bare dashed drop zone.',
    uiSummary: 'Step 1 of 3 wizard (“Upload File”). Accepts a file with no live header preview, no row progress, and no synonym recognition—slightly different column names fail downstream.',
    friction: 'Occasional quarterly users had to guess exact column headers or download a blank sample file.',
  },
  {
    step: '03',
    title: 'Map file + a toggle that lied',
    screen: 'Before · 3 · Map file + Add/Replace toggle',
    imgSrc: '/images/case/vividly/uploads/before-3-map-toggle.png',
    imgAlt: 'Legacy Step 2 Map File screen with global Add new values / Replace all values radio above manual No Match dropdowns.',
    uiSummary: 'One global radio (“Add new values” vs. “Replace all values”) above a long manual dropdown table defaulting to “No Match.”',
    friction: 'The Add/Replace toggle affected only four fields (Tags, Contacts, Products, Comments); every other field silently ignored it—and Replace mode wiped Comments on blank cells.',
  },
  {
    step: '04',
    title: 'Scary confirmation before seeing errors',
    screen: 'Before · 4 · Confirm, before seeing errors',
    imgSrc: '/images/case/vividly/uploads/before-4-confirm-modal.png',
    imgAlt: 'Legacy Promotion Upload Confirmation modal requiring users to type their full name before seeing any errors.',
    uiSummary: 'A blocking modal warned “Any actions done through this uploader cannot be undone! Type your full name to proceed”—before the user had seen a single validation error or diff.',
    friction: 'Users signed off blindly on high-stakes financial data with zero preview of what would change.',
  },
  {
    step: '05',
    title: 'Submit: errors listed, zero way to fix',
    screen: 'Before · 5 · Submit: errors listed, no fix',
    imgSrc: '/images/case/vividly/uploads/before-5-submit-errors.png',
    imgAlt: 'Legacy Step 3 Submit screen showing a read-only red error row, checkbox counts, and unactionable AI Insights prose.',
    uiSummary: 'A read-only red row (`2606-NMXVZ-0`), a checkbox list of error counts (“Line key not found (1 cell)”), and a legacy “AI Insights” panel printing generic multi-paragraph “Steps to Resolve” without letting users edit a single cell.',
    friction: 'Even with AI Insights open, no value could be edited in place. The only path was to skip rows, fix in Excel, re-upload, or escalate the file to Vividly support (~10 hrs/week).',
  },
];

const CUSTOMER_OPTIONS = [
  'Ahold',
  'Kroger',
  'Kroger Mid-Atlantic',
  'Albertsons',
  'Publix',
  'Target',
  'Wegmans',
];

const SAVE_STAGES = [
  'Validating 2,000 rows…',
  'Saving promotions…',
  'Saving promotion lines…',
  'Finishing…',
  '2,000 promotions updated cleanly',
];

const DIFF_TRUTH: Record<
  TruthField,
  Record<TruthInput, { oldBehavior: string; newRule: string; diffLabel: string }>
> = {
  single: {
    new: {
      oldBehavior: 'Always overwritten regardless of Add/Replace radio.',
      newRule: 'Replaces existing value and highlights old → new strikethrough in Review changes.',
      diffLabel: 'Replaced (old → new)',
    },
    blank: {
      oldBehavior: 'Inconsistent across fields; occasionally nulled values.',
      newRule: 'Blank cell ALWAYS means “leave this alone.” Existing value is preserved untouched.',
      diffLabel: 'Unchanged (protected)',
    },
    same: {
      oldBehavior: 'Re-written silently as part of full payload.',
      newRule: 'Detected as no-op and excluded from changed count.',
      diffLabel: 'Unchanged',
    },
    clear: {
      oldBehavior: 'No explicit column-level clear action existed.',
      newRule: 'Allowed only via explicit “Clear” column action where field is optional; flagged clearly in footer cleared count.',
      diffLabel: 'Cleared (explicit)',
    },
  },
  multi: {
    new: {
      oldBehavior: 'Appended only in Add mode; wiped all existing items in Replace mode.',
      newRule: 'Follows per-column verb (Add, Replace, Remove, Keep existing) visible right in the column header.',
      diffLabel: 'Added (+item) or Replaced',
    },
    blank: {
      oldBehavior: 'In Replace mode, blank cell silently deleted all existing tags or contacts.',
      newRule: 'Blank cell ALWAYS means “leave this alone.” Never wipes existing lists.',
      diffLabel: 'Unchanged (protected)',
    },
    same: {
      oldBehavior: 'Duplicate risk or noisy rewrite.',
      newRule: 'Deduplicated automatically; marked unchanged.',
      diffLabel: 'Unchanged',
    },
    clear: {
      oldBehavior: 'Required switching the whole file into dangerous Replace mode.',
      newRule: 'Scoped solely to that column via “Clear” verb and counted explicitly in “cleared” footer metric.',
      diffLabel: 'Cleared (explicit)',
    },
  },
  comments: {
    new: {
      oldBehavior: 'Replace mode overwrote historical audit notes without warning.',
      newRule: 'Appends or replaces only when explicit column verb is selected and previewed in Review changes.',
      diffLabel: 'Previewed before write',
    },
    blank: {
      oldBehavior: 'Silent data loss: in Replace mode a blank Comments cell deleted every comment on the promotion.',
      newRule: 'Closed the data-loss path completely: blank cell never deletes comments.',
      diffLabel: 'Unchanged (data-loss path closed)',
    },
    same: {
      oldBehavior: 'Treated identically to an overwrite.',
      newRule: 'No-op; existing comment history preserved.',
      diffLabel: 'Unchanged',
    },
    clear: {
      oldBehavior: 'Happened accidentally via blank cells.',
      newRule: 'Requires deliberate column action and shows exact count of cleared comments before saving.',
      diffLabel: 'Cleared (explicit & audited)',
    },
  },
  required: {
    new: {
      oldBehavior: 'Accepted only exact portal spelling; `$0.50` or trailing spaces failed the whole upload.',
      newRule: 'Normalized automatically (`$0.50` → `0.50`, `January` → amber `Jan`); unmatched values open inline picker.',
      diffLabel: 'Replaced or amber Suggested',
    },
    blank: {
      oldBehavior: 'Failed late at Submit with row numbers only, or landed blank on 20,000 rows.',
      newRule: 'Update: leaves existing required value alone. Create: flags red “Data required” inline and blocks save until filled.',
      diffLabel: 'Update: Unchanged · Create: Blocking red cell',
    },
    same: {
      oldBehavior: 'Unnecessary write.',
      newRule: 'No-op; verified valid.',
      diffLabel: 'Unchanged',
    },
    clear: {
      oldBehavior: 'Could leave promotions corrupt or trigger “Unknown error” 10 minutes later.',
      newRule: '“Clear” verb is never offered on required columns—invalid states are impossible by construction.',
      diffLabel: 'Disallowed (verb hidden)',
    },
  },
};

export const VividlyUploadsWorkbench: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('old-flow');
  const [oldStepIdx, setOldStepIdx] = useState<number>(3);

  // Interactive New Flow: Fix Values Grid
  const [gridFilter, setGridFilter] = useState<'fix' | 'all'>('fix');
  const [pickerOpen, setPickerOpen] = useState<boolean>(true);
  const [applyToOthers, setApplyToOthers] = useState<boolean>(true);
  const [resolvedCustomer, setResolvedCustomer] = useState<string | null>(null);
  const [resolvedMonth, setResolvedMonth] = useState<string | null>(null);

  // Interactive New Flow: Review Changes Diff
  const [contactsVerb, setContactsVerb] = useState<ColumnVerb>('Add');
  const [tagsVerb, setTagsVerb] = useState<ColumnVerb>('Add');
  const [saveStageIdx, setSaveStageIdx] = useState<number | null>(null);

  // Interactive Diff Truth Table
  const [truthField, setTruthField] = useState<TruthField>('comments');
  const [truthInput, setTruthInput] = useState<TruthInput>('blank');

  const remainingFixes =
    (resolvedCustomer ? 0 : applyToOthers ? 3 : 1) + (resolvedMonth ? 0 : 1);
  const activeOldStep = OLD_FLOW_STEPS[oldStepIdx] ?? OLD_FLOW_STEPS[0];
  const activeTruth = DIFF_TRUTH[truthField][truthInput];

  const handleSelectCustomer = (name: string) => {
    setResolvedCustomer(name);
    setPickerOpen(false);
  };

  const handleTriggerSave = () => {
    setSaveStageIdx(0);
    SAVE_STAGES.forEach((_, idx) => {
      if (idx === 0) return;
      window.setTimeout(() => {
        setSaveStageIdx(idx);
      }, idx * 550);
    });
  };

  const changedCount =
    15005 -
    (contactsVerb === 'Keep existing' ? 2000 : 0) -
    (tagsVerb === 'Keep existing' ? 2000 : 0);
  const clearedCount =
    (contactsVerb === 'Clear' ? 2000 : 0) + (tagsVerb === 'Clear' ? 2000 : 0);

  return (
    <div className="vu-workbench" aria-label="Uploads and bulk edits interactive explorer">
      <div className="vu-tabs" role="tablist" aria-label="Uploads workflow views">
        {(
          [
            { id: 'old-flow', meta: 'Before · 5 screens', label: 'Old wizard failure flow' },
            { id: 'new-fix', meta: 'After · Fix inline', label: 'Inline cell & bulk fix' },
            { id: 'new-review', meta: 'After · Diff & save', label: 'Review changes & verbs' },
            { id: 'diff-truth', meta: 'Engineering spec', label: 'Update diff truth table' },
          ] as const
        ).map((tab) => {
          const isSelected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`vu-tab${isSelected ? ' is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="vu-tab__meta">{tab.meta}</span>
              <span className="vu-tab__label">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="vu-panel" role="tabpanel">
        {/* TAB 1: OLD 5-SCREEN FAILURE FLOW */}
        {activeTab === 'old-flow' && (
          <div className="vu-section">
            <div className="vu-head">
              <div>
                <h3 className="vu-title">The old wizard, end to end (5 screens)</h3>
                <p className="vu-lead">
                  A pass/fail gate that forced users to map columns manually, toggle a misleading global radio, and type their full name into a destructive warning—only to list non-editable errors at the very end.
                </p>
              </div>
              <div className="mdb-segmented" role="group" aria-label="Old flow steps">
                {OLD_FLOW_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    className={`mdb-segmented__btn${idx === oldStepIdx ? ' is-active' : ''}`}
                    onClick={() => setOldStepIdx(idx)}
                  >
                    Step {s.step}
                  </button>
                ))}
              </div>
            </div>

            <div className="vu-old-stage">
              <div className="vu-old-card">
                <span className="vh-craft__subhead">{activeOldStep.screen}</span>
                <strong className="vu-old-card__title">{activeOldStep.title}</strong>
                <p className="vu-old-card__body">{activeOldStep.uiSummary}</p>

                <div className="vu-old-shot">
                  <img
                    src={activeOldStep.imgSrc}
                    alt={activeOldStep.imgAlt}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="vu-old-impact">
                <span className="vh-craft__subhead">Why this drove ~10 support hours/week</span>
                <p className="vu-old-impact__text">{activeOldStep.friction}</p>
                <div className="vu-old-steps-mini">
                  {OLD_FLOW_STEPS.map((s, idx) => (
                    <button
                      key={s.step}
                      type="button"
                      className={`vu-old-step-row${idx === oldStepIdx ? ' is-active' : ''}`}
                      onClick={() => setOldStepIdx(idx)}
                    >
                      <span className="vh-tabular">{s.step}</span>
                      <span>{s.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: NEW FLOW — FIX VALUES INLINE */}
        {activeTab === 'new-fix' && (
          <div className="vu-section">
            <div className="vu-head">
              <div>
                <h3 className="vu-title">Create or update from file: fix values right in the cell</h3>
                <p className="vu-lead">
                  Default view (“Needs a fix”) hides already-matched rows so users focus on blockers. Amber suggestions (e.g. <code>January → Jan</code>) apply without blocking; red “no match” cells open a valid portal picker with <strong>Apply to matching rows</strong> on by default. Try fixing <code>KRG-MA</code> and the missing Month below:
                </p>
              </div>
              <div className="mdb-segmented" role="group" aria-label="Grid row filter">
                <button
                  type="button"
                  className={`mdb-segmented__btn${gridFilter === 'fix' ? ' is-active' : ''}`}
                  onClick={() => setGridFilter('fix')}
                >
                  Needs a fix ({remainingFixes})
                </button>
                <button
                  type="button"
                  className={`mdb-segmented__btn${gridFilter === 'all' ? ' is-active' : ''}`}
                  onClick={() => setGridFilter('all')}
                >
                  All (2,000)
                </button>
              </div>
            </div>

            <div className="vu-grid-shell">
              <div className="vu-grid-meta">
                <span className="vh-tabular">Promotions_Q1_2026_v2.xlsx · 2,000 of 2,000 rows selected</span>
                <span className={`vu-grid-status vh-tabular${remainingFixes === 0 ? ' is-ready' : ''}`}>
                  {remainingFixes === 0
                    ? 'All blocking values resolved · Ready for Review changes'
                    : `${remainingFixes} blocking values need a fix`}
                </span>
              </div>

              <div className="vu-grid-table-wrap">
                <table className="vu-grid-table">
                  <thead>
                    <tr>
                      <th>Promotion Name</th>
                      <th>Month</th>
                      <th>Year</th>
                      <th>Customer Name</th>
                      <th>First Receiver</th>
                      <th>Tags</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gridFilter === 'all' && (
                      <tr>
                        <td className="vu-td-strong">Spring Wellness Push</td>
                        <td>
                          <span className="vu-cell-suggested">Suggested · Jan</span>
                        </td>
                        <td className="vh-tabular">2026</td>
                        <td>Ahold</td>
                        <td>UNFI</td>
                        <td>wellness; q1</td>
                      </tr>
                    )}

                    <tr>
                      <td className="vu-td-strong">Big Game Bundle (3 lines)</td>
                      <td>
                        {resolvedMonth ? (
                          <span className="vu-cell-fixed">{resolvedMonth}</span>
                        ) : (
                          <button
                            type="button"
                            className="vu-cell-btn vu-cell-btn--err"
                            onClick={() => setResolvedMonth('Feb')}
                          >
                            Data required · Set Feb
                          </button>
                        )}
                      </td>
                      <td className="vh-tabular">2026</td>
                      <td className="vu-td-rel">
                        {resolvedCustomer ? (
                          <button
                            type="button"
                            className="vu-cell-btn vu-cell-btn--fixed"
                            onClick={() => {
                              setResolvedCustomer(null);
                              setPickerOpen(true);
                            }}
                          >
                            {resolvedCustomer} (applied to {applyToOthers ? '3' : '1'} rows)
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="vu-cell-btn vu-cell-btn--err"
                            onClick={() => setPickerOpen((prev) => !prev)}
                            aria-expanded={pickerOpen}
                          >
                            ! KRG-MA ▾
                          </button>
                        )}
                      </td>
                      <td>KeHE</td>
                      <td>sports; bundle</td>
                    </tr>

                    {gridFilter === 'all' && (
                      <tr>
                        <td className="vu-td-strong">Summer Refresh — Sparkling Water</td>
                        <td>
                          <span className="vu-cell-suggested">Suggested · Jun</span>
                        </td>
                        <td className="vh-tabular">2026</td>
                        <td>Publix</td>
                        <td>KeHE</td>
                        <td>summer; bts; holiday</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {pickerOpen && !resolvedCustomer && (
                <div className="vu-picker" role="region" aria-label="Valid Customer Name picker">
                  <div className="vu-picker__err">
                    <strong>“KRG-MA” is not in your Customer Name list</strong> and nothing in the list is close to it. Pick an existing portal value, or have an admin add it in Settings.
                  </div>
                  <div className="vu-picker__options">
                    {CUSTOMER_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className="vu-picker__opt"
                        onClick={() => handleSelectCustomer(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  <label className="vu-picker__bulk">
                    <input
                      type="checkbox"
                      checked={applyToOthers}
                      onChange={(e) => setApplyToOthers(e.target.checked)}
                    />
                    <span>Apply to 2 other “KRG-MA” rows (fixes 3 rows in one click)</span>
                  </label>
                </div>
              )}

              <div className="vu-grid-foot">
                <span className="vh-craft__note">
                  Skipped non-matching extra columns (`fld_0092`, `Instore_Dt`, `Internal Notes`) are listed transparently above the grid so nothing is dropped silently.
                </span>
                {(resolvedCustomer || resolvedMonth) && (
                  <button
                    type="button"
                    className="vh-override-banner__btn"
                    onClick={() => {
                      setResolvedCustomer(null);
                      setResolvedMonth(null);
                      setPickerOpen(true);
                    }}
                  >
                    Reset demo
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: NEW FLOW — REVIEW CHANGES DIFF & PHASED SAVE */}
        {activeTab === 'new-review' && (
          <div className="vu-section">
            <div className="vu-head">
              <div>
                <h3 className="vu-title">Review changes before anything writes</h3>
                <p className="vu-lead">
                  Replaces the broken whole-file Add/Replace toggle with explicit <strong>per-column verbs</strong> (`Add`, `Replace`, `Clear`, `Keep existing`) and a live row-by-row diff showing every added, replaced, and removed value before saving.
                </p>
              </div>
            </div>

            <div className="vu-review-controls">
              <div className="vh-filter-bar__group">
                <span className="vh-filter-bar__label">Contacts column verb</span>
                <div className="mdb-segmented" role="group" aria-label="Contacts column verb">
                  {(['Add', 'Replace', 'Clear', 'Keep existing'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={`mdb-segmented__btn${contactsVerb === v ? ' is-active' : ''}`}
                      onClick={() => {
                        setContactsVerb(v);
                        setSaveStageIdx(null);
                      }}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="vh-filter-bar__group">
                <span className="vh-filter-bar__label">Tags column verb</span>
                <div className="mdb-segmented" role="group" aria-label="Tags column verb">
                  {(['Add', 'Replace', 'Clear', 'Keep existing'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={`mdb-segmented__btn${tagsVerb === v ? ' is-active' : ''}`}
                      onClick={() => {
                        setTagsVerb(v);
                        setSaveStageIdx(null);
                      }}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="vu-grid-table-wrap">
              <table className="vu-grid-table">
                <thead>
                  <tr>
                    <th>Promotion Name</th>
                    <th>Customer</th>
                    <th>Contacts ({contactsVerb})</th>
                    <th>Tags ({tagsVerb})</th>
                    <th>Promotion Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="vu-td-strong">Spring Wellness Push</td>
                    <td>Ahold</td>
                    <td>
                      {contactsVerb === 'Add' && (
                        <>
                          M. Reyes <span className="vu-diff-add">+J. Nakamura +1</span>
                        </>
                      )}
                      {contactsVerb === 'Replace' && (
                        <>
                          <del className="vu-diff-del">M. Reyes</del>{' '}
                          <span className="vu-diff-add">J. Nakamura</span>
                        </>
                      )}
                      {contactsVerb === 'Clear' && (
                        <del className="vu-diff-del">M. Reyes (cleared)</del>
                      )}
                      {contactsVerb === 'Keep existing' && (
                        <span className="vu-diff-same">M. Reyes (unchanged)</span>
                      )}
                    </td>
                    <td>
                      {tagsVerb === 'Add' && (
                        <>
                          wellness <span className="vu-diff-add">+q1</span>
                        </>
                      )}
                      {tagsVerb === 'Replace' && (
                        <>
                          <del className="vu-diff-del">wellness</del>{' '}
                          <span className="vu-diff-add">q1</span>
                        </>
                      )}
                      {tagsVerb === 'Clear' && (
                        <del className="vu-diff-del">wellness (cleared)</del>
                      )}
                      {tagsVerb === 'Keep existing' && (
                        <span className="vu-diff-same">wellness (unchanged)</span>
                      )}
                    </td>
                    <td>Pending</td>
                  </tr>

                  <tr>
                    <td className="vu-td-strong">Big Game Bundle</td>
                    <td>Kroger Mid-Atlantic</td>
                    <td>
                      {contactsVerb === 'Add' && (
                        <>
                          D. Osei <span className="vu-diff-add">+A. Whitfield</span>
                        </>
                      )}
                      {contactsVerb === 'Replace' && (
                        <>
                          <del className="vu-diff-del">D. Osei</del>{' '}
                          <span className="vu-diff-add">A. Whitfield</span>
                        </>
                      )}
                      {contactsVerb === 'Clear' && (
                        <del className="vu-diff-del">D. Osei (cleared)</del>
                      )}
                      {contactsVerb === 'Keep existing' && (
                        <span className="vu-diff-same">D. Osei (unchanged)</span>
                      )}
                    </td>
                    <td>
                      {tagsVerb === 'Add' && (
                        <>
                          sports <span className="vu-diff-add">+bundle</span>
                        </>
                      )}
                      {tagsVerb === 'Replace' && (
                        <>
                          <del className="vu-diff-del">sports</del>{' '}
                          <span className="vu-diff-add">bundle</span>
                        </>
                      )}
                      {tagsVerb === 'Clear' && (
                        <del className="vu-diff-del">sports (cleared)</del>
                      )}
                      {tagsVerb === 'Keep existing' && (
                        <span className="vu-diff-same">sports (unchanged)</span>
                      )}
                    </td>
                    <td>
                      <del className="vu-diff-del">Submitted</del>{' '}
                      <span className="vu-diff-add">Pending</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="vu-review-foot">
              <div className="vu-review-counts vh-tabular">
                <strong>{changedCount.toLocaleString()} changed</strong>
                <span>·</span>
                <span className={clearedCount > 0 ? 'vu-diff-warn' : ''}>
                  {clearedCount.toLocaleString()} cleared
                </span>
                <span>·</span>
                <span>19,004 unchanged</span>
              </div>

              <button
                type="button"
                className="vh-chat__action-btn vh-chat__action-btn--primary"
                onClick={handleTriggerSave}
              >
                Update 2,000 promotions
              </button>
            </div>

            {saveStageIdx !== null && (
              <div className="vu-save-toast" role="status" aria-live="polite">
                <span className="vh-craft__subhead">
                  All-or-nothing atomic save · stage {saveStageIdx + 1} of {SAVE_STAGES.length}
                </span>
                <strong>{SAVE_STAGES[saveStageIdx]}</strong>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: INTERACTIVE UPDATE DIFF TRUTH TABLE */}
        {activeTab === 'diff-truth' && (
          <div className="vu-section">
            <div className="vu-head">
              <div>
                <h3 className="vu-title">The Update Diff Truth Table (UI &amp; API contract)</h3>
                <p className="vu-lead">
                  The single most valuable artifact of the project wasn’t a screen—it was the truth table specifying exactly what happens when existing promotion data meets a file cell. Test any combination below:
                </p>
              </div>
            </div>

            <div className="vu-review-controls">
              <div className="vh-filter-bar__group">
                <span className="vh-filter-bar__label">1. Existing field type</span>
                <div className="mdb-segmented" role="group" aria-label="Field type">
                  {(
                    [
                      { id: 'comments', label: 'Comments / Notes' },
                      { id: 'multi', label: 'Multi-value (Tags / Contacts)' },
                      { id: 'single', label: 'Single-value' },
                      { id: 'required', label: 'Required field' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`mdb-segmented__btn${truthField === f.id ? ' is-active' : ''}`}
                      onClick={() => setTruthField(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="vh-filter-bar__group">
                <span className="vh-filter-bar__label">2. Incoming file value</span>
                <div className="mdb-segmented" role="group" aria-label="Incoming cell value">
                  {(
                    [
                      { id: 'blank', label: 'Blank cell' },
                      { id: 'new', label: 'New valid value' },
                      { id: 'same', label: 'Same as existing' },
                      { id: 'clear', label: 'Explicit Clear verb' },
                    ] as const
                  ).map((inp) => (
                    <button
                      key={inp.id}
                      type="button"
                      className={`mdb-segmented__btn${truthInput === inp.id ? ' is-active' : ''}`}
                      onClick={() => setTruthInput(inp.id)}
                    >
                      {inp.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="vu-truth-compare">
              <div className="vu-truth-card">
                <span className="vu-truth-card__k">Old uploader behavior</span>
                <p className="vu-truth-card__body">{activeTruth.oldBehavior}</p>
              </div>
              <div className="vu-truth-card vu-truth-card--new">
                <span className="vu-truth-card__k vu-truth-card__k--new">
                  New governed rule · {activeTruth.diffLabel}
                </span>
                <p className="vu-truth-card__body">{activeTruth.newRule}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
