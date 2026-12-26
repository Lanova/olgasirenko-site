import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CaseExecutiveSummary } from './CaseExecutiveSummary';
import { VividlyUploadsWorkbench } from './VividlyUploadsWorkbench';
import { VividlyUploadsPrototype, type ProtoFlowId } from './VividlyUploadsPrototype';

const BRIEF_ITEMS = [
  {
    label: 'Outcome',
    text: 'Redesigned how promotion data enters Vividly in bulk—turning a brittle pass/fail wizard into an inline editing and diff workspace supporting up to 20,000 rows per file across three entry points (Create from file, Update from file, Edit selected without a file). Aligned Product, Engineering, and CSMs on one model, signed off for phased rollout.',
  },
  {
    label: 'Stakes',
    text: 'Bulk uploads are how most promotion data enters Vividly, powering downstream spend, forecasts, budgets, and deductions. Support spent ~10 hours/week fixing failed uploads—the largest single driver of support-performed customer work—while silent data loss corrupted records and eroded trust.',
  },
  {
    label: 'Scope',
    text: 'End-to-end redesign (18 screens) plus the rules engineering needed underneath: synonym header mapping, per-cell error payloads, fund-type field applicability, per-column action verbs, and the update diff truth table—forming the prerequisite semantics for public REST and MCP endpoints.',
  },
  {
    label: 'My role',
    text: 'Lead Product Designer owning the end-to-end flow, validation and diff model, interactive prototypes, and engineering handoff. Partners: Product Management, Engineering, Customer Success (CSM), and Solutions Engineering.',
  },
  {
    label: 'Lever',
    text: 'Reframe an upload from a one-shot validation event into a live editing session with Vividly’s master data inside every cell—so users fix their own files in place and preview every diff before anything writes.',
  },
];

const TARGETS_TABLE = [
  { measure: 'Support hours per week on uploads', before: '~10 hours', target: 'Under 3 hours' },
  { measure: 'Uploads run by Vividly on a customer’s behalf', before: 'Baseline', target: 'Half' },
  { measure: 'Files re-uploaded within 24 hours', before: 'Baseline', target: 'Half' },
  { measure: 'Unknown errors at submit', before: 'Recurring', target: 'Zero' },
  { measure: 'Errors that name the value, field and fix', before: 'None', target: 'All' },
];

const FAILURE_CAUSES = [
  {
    lead: 'Rejected input the system could read.',
    body: '$0.50, 7,000, a trailing space on a fund type, or a slightly renamed column header all failed uploads that humans expected to succeed.',
  },
  {
    lead: 'Errors that couldn’t be acted on.',
    body: 'The legacy API returned lists of row numbers only, so no error could identify which value failed or how to fix it. The only in-app action was to skip the row, fix it in Excel, and start over.',
  },
  {
    lead: 'A toggle that lied.',
    body: 'The global “Add / Replace” radio affected only four fields; every other field silently ignored it.',
  },
  {
    lead: 'Silent data loss.',
    body: 'In Replace mode, a blank Comments cell deleted every comment on the promotion. In one incident, 20,000 rows uploaded with the wrong product groups landed blank, followed by an “Unknown error” ten minutes later.',
  },
];

interface UploadsLightboxPayload {
  src: string;
  alt: string;
  caption: string;
}

const BEFORE_AFTER_UPLOADS = [
  {
    id: 'errors',
    label: 'Fixing errors',
    summary:
      'Before: a read-only red row, a checkbox list of error counts, and a wall of generic “AI Insights” prose with zero way to edit the value—sending users back to Excel. After: failing cells flag red inline, explain themselves in plain language, and open a searchable portal picker with “Apply to N other rows” and “Skip line.”',
    before: {
      label: 'Before · Errors listed, fix in Excel',
      src: '/images/case/vividly/uploads/before-5-submit-errors.png',
      alt: 'Legacy Vividly Submit step showing a read-only red row (2606-NMXVZ-0), checkbox error counts, and a right-hand AI Insights prose panel listing generic Steps to Resolve with Continue disabled.',
      caption:
        'Legacy Submit screen: read-only error row, generic “AI Insights” prose, and disabled Continue—forcing an Excel round-trip or support ticket.',
    },
    after: {
      label: 'After · Fix inline or skip the line',
      src: '/assets/aistudio/07-skip-line_c76e36c2.png',
      alt: 'Redesigned Edit promotions in bulk grid (@2x) showing a 7 values to fix banner, All / Needs a fix / Changes switch, red KRG-MA cell, and an open Customer Name picker with Apply to 2 other KRG-MA rows checked and Skip line at the bottom.',
      caption:
        'Redesigned inline grid: unmatched cells like KRG-MA explain what failed and open a valid portal picker with “Apply to 2 other rows” on by default plus “Skip line.”',
    },
  },
  {
    id: 'headers',
    label: 'Header mapping',
    summary:
      'Before: every slightly renamed column landed as “No Match” inside a long manual dropdown form—forcing users to remap columns before discovering broken rows at the very end. After: headers validate before any rows load using Vividly synonyms (“Retailer” → Customer Name), isolating only unrecognized columns over skeleton rows.',
    before: {
      label: 'Before · Manual “No Match” dropdown table',
      src: '/images/case/vividly/uploads/before-3-map-toggle.png',
      alt: 'Legacy Step 2 Map File screen showing a long manual Vividly Field Name to Your Field dropdown table defaulting to No Match rows.',
      caption:
        'Legacy Map File screen: manual column-by-column dropdown mapping where common aliases defaulted to “No Match” with no header preview.',
    },
    after: {
      label: 'After · Pre-row header check & synonyms',
      src: '/assets/aistudio/04-header-issues_08538af5.png',
      alt: 'Redesigned pre-row header check showing 3 headers to fix with 1 of 3 navigator, Retailer auto-mapped to Customer Name, Contact Name auto-mapped to Contacts, Unnamed: 1 flagged Not recognized, and skeleton rows below.',
      caption:
        'Redesigned header check: synonyms auto-map immediately while rows stay as skeletons—so one bad header never spawns 2,000 broken cells.',
    },
  },
  {
    id: 'changes',
    label: 'Changing existing data',
    summary:
      'Before: one global “Add new values / Replace all values” radio that affected only four fields and could silently wipe Comments on blanks. After: fixing errors and inspecting changes happen on one screen via the All · Needs a fix · Changes switch—showing only the 29 edited rows in crisp blue text alongside per-column Add verbs.',
    before: {
      label: 'Before · One misleading Add/Replace toggle',
      src: '/images/case/vividly/uploads/before-3-map-toggle.png',
      alt: 'Legacy Step 2 Map File screen showing a single global Add new values / Replace all values radio above manual field dropdowns.',
      caption:
        'Legacy Map File toggle: one file-wide Add/Replace radio that silently ignored most fields and deleted Comments when cells were blank.',
    },
    after: {
      label: 'After · Single-screen Changes view',
      src: '/assets/aistudio/05-changes-view_4a187875.png',
      alt: 'Redesigned Edit promotions in bulk screen with Changes 29 selected in the All / Needs a fix / Changes switch, displaying only the 29 rows with real edits in crisp blue text plus Contacts Add and Tags Add column controls.',
      caption:
        'Redesigned Changes switch: no separate review wizard step—toggle directly to Changes (29) to audit every edited cell and column verb before updating.',
    },
  },
];

interface PrototypeStep {
  id: string;
  num: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  note: string;
}

interface PrototypeFlow {
  id: string;
  label: string;
  entry: string;
  summary: string;
  rules: string[];
  steps: PrototypeStep[];
}

const PROTOTYPE_FLOWS: PrototypeFlow[] = [
  {
    id: 'create',
    label: 'Create new promotions',
    entry: 'Promotions → + Create ▾ → Upload new promotions',
    summary:
      'Turns a spreadsheet of up to 20,000 rows into new promotions on a single screen—with no step-by-step wizard. Headers validate before rows load so one bad column never produces thousands of cascading errors.',
    rules: [
      'Staged reading shows real progress (Checking headers → Loading rows → Matching values)',
      'Unrecognized headers fix in place with ‹ 1 of N › over skeleton rows',
      'Amber Suggested cells apply automatically—only red no-match or required cells block',
    ],
    steps: [
      {
        id: 'create-entry',
        num: '01',
        label: 'Entry menu',
        title: 'Launched directly from the Promotions board',
        caption:
          'Create ▾ opens Upload new promotions right beside Upload edits—keeping bulk creation and bulk updates clearly separated at the front door.',
        src: '/assets/aistudio/01-entry-create-menu_5ab67212.png',
        alt: 'Promotions Approvals board with + Create dropdown open showing Upload new promotions right beside Upload edits.',
        note: 'Clear intent split at entry prevents accidental creation when a user meant to update existing promotions.',
      },
      {
        id: 'create-reading',
        num: '02',
        label: 'Staged reading',
        title: 'Visible three-stage file parsing over skeleton rows',
        caption:
          'Dropping Promotions_Q1_2026_v2.xlsx immediately displays Checking headers → Loading rows → Matching values and row count progress instead of a silent spinner.',
        src: '/assets/aistudio/03-reading_69343d89.png',
        alt: 'Create promotions from a file reading state showing 1 Checking headers, 2 Loading rows, 3 Matching values, and 0 of 2,000 rows over skeleton rows.',
        note: 'Replaces the legacy opaque upload wait where 20,000-row files appeared frozen for minutes.',
      },
      {
        id: 'create-headers',
        num: '03',
        label: 'Header check',
        title: 'Fix 3 unrecognized headers before a single row loads',
        caption:
          'Synonyms map automatically (Retailer → Customer Name, Contact Name → Contacts). Only unrecognized columns like Unnamed: 1 show a red Choose a field dropdown and Not recognized note.',
        src: '/assets/aistudio/04-header-issues_08538af5.png',
        alt: 'Create promotions header check showing red banner 3 headers to fix with 1 of 3 navigator, Retailer mapped to Customer Name, Unnamed: 1 flagged Not recognized, and skeleton rows.',
        note: 'Header dropdowns keep primary text color; match state shows cleanly via border and helper note below.',
      },
      {
        id: 'create-picker',
        num: '04',
        label: 'Inline cell fix',
        title: 'Fix missing or unmatched cells once across every row',
        caption:
          'Clicking a red Data required cell explains what is missing, lists valid portal values, defaults Apply to 2 other empty rows on, and offers Skip line at the bottom.',
        src: '/assets/aistudio/08-cell-picker_423ec4f0.png',
        alt: 'Create promotions inline grid with Month cell picker open on Data required showing Apply to 2 other empty rows checked and Skip line at bottom.',
        note: 'Resolving by distinct mistake—not row by row—makes 20,000-row planning files manageable in minutes.',
      },
      {
        id: 'create-saving',
        num: '05',
        label: 'Phased save',
        title: 'All values fixed → honest server-phase toast',
        caption:
          'Once all blockers turn green (All values fixed, Needs a fix ✓), saving displays real server phase names (Validating…) with zero fake percentage bar.',
        src: '/assets/aistudio/10-saving_7a38b17f.png',
        alt: 'Create promotions grid with green All values fixed banner, green checkmarks on fixed cells, and dark Validating... phased progress toast at bottom right.',
        note: 'Because the backend reports phase names rather than percent complete, the toast avoids fabricated progress bars.',
      },
      {
        id: 'create-done',
        num: '06',
        label: 'Confirmation',
        title: 'Returned to Promotions with clear confirmation',
        caption:
          'Atomic save lands cleanly back on the Promotions board with a green toast confirming the exact number of promotions created.',
        src: '/assets/aistudio/11-done_66d9b835.png',
        alt: 'Promotions board showing green confirmation toast 2000 promotions successfully created at top center.',
        note: 'If anything fails server-side, edits stay intact in the grid so users never lose their inline fixes.',
      },
    ],
  },
  {
    id: 'edit',
    label: 'Edit promotions in bulk',
    entry: 'Promotions → Upload edits',
    summary:
      'Updates existing promotions from either a full export or a minimal file containing just Line Key plus the changed columns. Fixing errors and reviewing every diff happen on one screen—eliminating the extra review wizard step.',
    rules: [
      'Line Key is pinned as the only required column; omitted columns mean “no change,” never an error',
      'One consistent verb for exclusions: Skip column, Skip line, and Skipped',
      'Primary CTA counts real promotions changed (Update 21 promotions), not raw lines in the file',
    ],
    steps: [
      {
        id: 'edit-headers',
        num: '01',
        label: 'Pinned Line Key',
        title: 'Pre-row header check with Line Key locked in place',
        caption:
          'Line Key is pinned so users cannot accidentally unmap or skip the join key. Unrecognized headers can be mapped or excluded via Skip column.',
        src: '/assets/aistudio/02-header-issues_121cf9e5.png',
        alt: 'Edit promotions in bulk header check showing pinned Line Key column, 3 headers to fix banner, and Unnamed: 1 flagged Not recognized over skeleton rows.',
        note: 'Any Vividly field absent from the uploaded file is left untouched—permanently preventing silent overwrites.',
      },
      {
        id: 'edit-picker',
        num: '02',
        label: 'Fix or skip',
        title: 'Inline KRG-MA picker with bulk apply and Skip line',
        caption:
          'The unified All · Needs a fix (7) · Changes (29) switch keeps attention focused. Opening KRG-MA explains the miss, searches valid customers, and offers Skip line right in the popover.',
        src: '/assets/aistudio/07-skip-line_c76e36c2.png',
        alt: 'Edit promotions in bulk grid with Needs a fix 7 active and KRG-MA popover showing explanation, searchable customer list, Apply to 2 other KRG-MA rows, and Skip line.',
        note: 'Same inline resolution grammar as Create—zero separate conventions to relearn each quarter.',
      },
      {
        id: 'edit-skipped',
        num: '03',
        label: 'Line skipped',
        title: 'Skipping a line immediately updates counts and state',
        caption:
          'Clicking Skip line unchecks and greys the row, drops the blocker banner to 6 values to fix, and updates the selection bar to 1999 of 2000 rows selected · 1 skipped.',
        src: '/assets/aistudio/08-line-skipped_20a09c0b.png',
        alt: 'Edit promotions in bulk grid after clicking Skip line: Big Game Bundle first line unchecked and greyed, banner shows 6 values to fix, top bar reads 1999 of 2000 rows selected · 1 skipped.',
        note: 'A single verb—Skip—replaces scattered “Exclude / Ignore / Remove” wording across columns and rows.',
      },
      {
        id: 'edit-changes',
        num: '04',
        label: 'Changes view',
        title: 'Inspect all 29 edited rows on the exact same screen',
        caption:
          'Toggling to Changes (29) hides unchanged rows and styles modified values in crisp blue text (no noisy tinted fill), alongside explicit Contacts [Add ▾] and Tags [Add ▾] column verbs.',
        src: '/assets/aistudio/05-changes-view_4a187875.png',
        alt: 'Edit promotions in bulk grid with Changes 29 selected showing only the 29 edited rows, blue changed values, and Contacts Add / Tags Add column headers.',
        note: 'Keeping fixing and change review as one switch eliminates the extra wizard step and back-and-forth navigation.',
      },
      {
        id: 'edit-ready',
        num: '05',
        label: 'Ready to update',
        title: 'CTA counts real promotions changed, not file lines',
        caption:
          'Once all blockers resolve, the banner turns green (All values fixed. You’re ready to update.), Needs a fix shows a checkmark, and the footer summarizes 29 lines change across 21 promotions.',
        src: '/assets/aistudio/09-all-fixed__2__e28381e1.png',
        alt: 'Edit promotions in bulk ready state showing green All values fixed banner, footer reading All values fixed — 29 lines change across 21 promotions, and enabled Update 21 promotions CTA.',
        note: 'Showing “Update 21 promotions” instead of “2,000 rows” gives trade managers instant confidence in blast radius.',
      },
      {
        id: 'edit-done',
        num: '06',
        label: 'Updated',
        title: 'Atomic update completes cleanly on Promotions',
        caption:
          'After the phased Validating… toast finishes, Vividly returns to the Promotions board with 21 promotions successfully updated.',
        src: '/assets/aistudio/11-done__3__321cd21c.png',
        alt: 'Promotions board showing green success toast 21 promotions successfully updated.',
        note: 'All-or-nothing writes guarantee finance never inherits a half-updated promotion batch.',
      },
    ],
  },
  {
    id: 'select',
    label: 'Edit without a file',
    entry: 'Edit Promotions → Select promotions',
    summary:
      'Because an upload is reframed as a bulk editing session, trade managers don’t need to export and re-upload Excel just to update two or three promotions—they can pick promotions directly by name.',
    rules: [
      'Switches seamlessly between Upload file and Select promotions inside Edit Promotions',
      'Loads picked promotions straight into the shared inline bulk-edit grid',
      'Shows explicit per-column verbs, NEW markers, and strikethrough status diffs before saving',
    ],
    steps: [
      {
        id: 'select-pick',
        num: '01',
        label: 'Pick promotions',
        title: 'Search and select promotions directly—no spreadsheet required',
        caption:
          'Switching the entry control from Upload file to Select promotions lets users pick promotions like Spring Wellness Push and Big Game Bundle and launch straight into Edit 2 promotions.',
        src: '/assets/aistudio/12-select-promotions_291455a4.png',
        alt: 'Edit Promotions screen toggled to Select promotions with Spring Wellness Push and Big Game Bundle selected and Edit 2 promotions button enabled.',
        note: 'Eliminates the painful “export to Excel → edit 2 cells → re-upload” workaround for small adjustments.',
      },
      {
        id: 'select-grid',
        num: '02',
        label: 'Inline bulk grid',
        title: 'Shared editing grid with inline diffs and column verbs',
        caption:
          'Picked promotions open directly in the grid with explicit Add verbs on Contacts and Tags, strikethrough old → new status changes, NEW indicators, and an enabled Update 2 promotions CTA.',
        src: '/assets/aistudio/13-selected-edit_124bba76.png',
        alt: 'Edit the promotions you picked grid showing 2 promotions selected, Add verbs on Contacts and Tags, strikethrough status diffs, NEW markers, and Update 2 promotions CTA.',
        note: 'Shares the exact same validation, column-verb, and blank-cell semantics as file uploads.',
      },
    ],
  },
];

const DECISIONS_TABLE = [
  {
    decision: 'What blocks upload',
    choice: 'Only “no match” values and missing required data',
    tradeoff: 'Gave up strict blocking on minor formatting. Amber suggested values (e.g. January → Jan) apply as-is so the uploader stops recreating the rejection problem.',
  },
  {
    decision: 'Where errors get fixed',
    choice: 'In the cell, with a portal picker, “apply to N other rows” on by default, and “Skip line”',
    tradeoff: 'Gave up a simpler read-only error list. One fix per distinct mistake—not per row—is what makes 20,000 rows workable.',
  },
  {
    decision: 'What a blank cell means',
    choice: '“Leave this alone,” always',
    tradeoff: 'Retired the old Comments-clearing shortcut. Clearing became an explicit column action, permanently closing the silent data-loss path.',
  },
  {
    decision: 'Add vs. Replace',
    choice: 'One action per column (Set to, Find and replace, Add, Remove, Clear, Keep existing), offered only where supported',
    tradeoff: 'Gave up noisy per-cell overrides. Column-level verbs match how CPG teams think in Excel and keep the model explainable.',
  },
  {
    decision: 'Reviewing changes',
    choice: 'A single-screen All · Needs a fix · Changes switch (no separate review wizard step) with a promotion-level CTA count',
    tradeoff: 'Removed an extra navigation step while keeping every edit visible in crisp blue text—and reporting “Update 21 promotions” rather than 2,000 raw rows.',
  },
  {
    decision: 'Exclusion language',
    choice: 'One unified verb: Skip column, Skip line, Skipped (with Line Key pinned in Edit)',
    tradeoff: 'Eliminated competing “Ignore / Exclude / Remove” labels while ensuring users can never accidentally unmap the required Line Key join column.',
  },
  {
    decision: 'Header problems',
    choice: 'Resolved before any rows load, with a ‹ 1 of N › navigator and synonym matching (“Retailer” → Customer Name)',
    tradeoff: 'Gave up dumping every error at once. Fixing a column mapping once is far cheaper than fixing every cell it breaks.',
  },
  {
    decision: 'Saving',
    choice: 'All-or-nothing atomic save with real server phase names (no fake percentage bar) and edits preserved on failure',
    tradeoff: 'Gave up partial saves and synthetic progress percentages. A half-written promotion set is worse for financial trust than a clean retry.',
  },
  {
    decision: 'MVP scope',
    choice: 'Rules, not new capabilities: no new status transitions, line adds, or fuzzy matching in MVP',
    tradeoff: 'Deferred requested features to named follow-ons. Making today’s behavior predictable first de-risked launch and the 2027 planning season.',
  },
];

const SOLUTION_STAGES = [
  {
    lead: '1. Upload.',
    body: 'Drop an .xlsx or .csv of up to 20,000 rows. The file parses in visible stages—Checking headers → Loading rows → Matching values—over skeleton rows so users never stare at a silent spinner.',
  },
  {
    lead: '2. Header check.',
    body: 'Columns map before any rows load using Vividly-defined synonyms (“Retailer” → Customer Name), with Line Key pinned in Edit. Unknown, duplicate, or missing headers resolve one by one with ‹ 1 of N › or Skip column; rows stream in automatically at zero.',
  },
  {
    lead: '3. Fix values.',
    body: 'The grid opens directly on Needs a fix, grouped by promotion with promotion-level fields set once on the first line. Cells are exact, suggested (amber), or no match (red); clicking a red cell opens an anchored portal picker with bulk “Apply to N other rows” and “Skip line.”',
  },
  {
    lead: '4. Audit Changes (same screen).',
    body: 'In Edit, flipping the All · Needs a fix · Changes switch filters to only the rows with real edits—highlighting modified values in crisp blue text alongside per-column verbs and a footer summarizing exact lines changed across real promotions.',
  },
  {
    lead: '5. Save.',
    body: 'An atomic, phased progress toast (Validating → Saving promotions → Saving lines → Finishing—no fake percentage bar) keeps edits intact on failure and lands on a green confirmation toast back on Promotions.',
  },
];

const OUTCOMES = [
  {
    lead: 'Self-serve fixes.',
    body: 'Every blocking error names the failing value, field, and next action, and is fixed directly in place—targeting the root cause of ~10 support hours a week.',
  },
  {
    lead: 'No silent data loss.',
    body: 'Blank cells never clear data, and every destructive change is surfaced explicitly in Review changes before anything writes.',
  },
  {
    lead: 'Fewer rejected files.',
    body: 'Automatic normalization and synonyms accept $0.50, 7,000, trailing spaces, and familiar column names that previously broke uploads.',
  },
  {
    lead: 'One set of rules.',
    body: 'Create, update, and manual promotion editing now share validation rules, so a promotion behaves consistently however it is touched.',
  },
  {
    lead: 'A platform to build on.',
    body: 'Clean create, update, and per-cell validation semantics establish the prerequisite contract for a public REST endpoint and, later, an MCP for promotions.',
  },
];

const LEADERSHIP_POINTS = [
  {
    lead: 'From bug list to coherent model.',
    body: 'Support tickets read like a dozen unrelated bugs. I traced them to three root behaviors—rejecting readable input, unactionable errors, and inconsistent blank/Add/Replace semantics—and designed against those.',
  },
  {
    lead: 'Designing the rules, not just screens.',
    body: 'Specified the update diff truth table, per-column action verbs, and fund-type field applicability so UI and API agree by construction.',
  },
  {
    lead: 'Pushing the API, not just the UI.',
    body: 'Actionable inline fixes required a per-cell error payload; the old API only returned row numbers. Surfacing that backend dependency early ensured it was scoped rather than discovered mid-sprint.',
  },
  {
    lead: 'Holding the line on scope.',
    body: 'Kept MVP focused on “correct and predictable” and sequenced bulk status changes, line additions, alternate-name mapping (“WAL-123” → Walmart), and fuzzy matching as clean follow-ons.',
  },
  {
    lead: 'Designing for the occasional user.',
    body: 'Built for trade managers who upload a few times a quarter and relearn the tool each cycle: plain-language errors, a “Needs a fix” default view, and zero steps that rely on memorizing quirks.',
  },
];

const STACK_TOOLS = [
  {
    id: 'claude-mui',
    name: 'Claude Design & Prism (MUI v6)',
    role: '18-screen engineering handoff, grid specs & truth tables',
    detail:
      'Authored interactive high-scale grid prototypes, column-verb specs, and the update diff truth table on Prism (MUI v6 / Material 3).',
    logos: [
      { src: '/images/case/vividly/tools/claude.svg', alt: 'Claude logo' },
      { src: '/images/case/vividly/tools/mui.svg', alt: 'MUI logo' },
    ],
  },
  {
    id: 'gong-csm',
    name: 'Gong & CSM Support Audits',
    role: 'Ticket triage, root-cause clustering & sign-off',
    detail:
      'Audited recurring customer upload failures across six accounts, support-run spreadsheets, and CSM workflow reviews leading to MVP sign-off.',
    logos: [
      { src: '/images/case/vividly/tools/gong.svg', alt: 'Gong logo' },
    ],
  },
  {
    id: 'stonly',
    name: 'Stonly',
    role: 'Phased rollout guidance & in-app change notes',
    detail:
      'Supports phased customer rollout (PES accounts first, then general availability after 2027 planning) with contextual guidance.',
    logos: [
      { src: '/images/case/vividly/tools/stonly.svg', alt: 'Stonly logo' },
    ],
  },
  {
    id: 'mixpanel-fullstory',
    name: 'Mixpanel & FullStory',
    role: 'Upload funnel telemetry, re-upload rates & session replays',
    detail:
      'Tracks self-serve completion, 24-hour re-upload frequency, unknown-error elimination, and inline fix adoption across rollout cohorts.',
    logos: [
      { src: '/images/case/vividly/tools/mixpanel.svg', alt: 'Mixpanel logo' },
      { src: '/images/case/vividly/tools/fullstory.svg', alt: 'FullStory logo' },
    ],
  },
];

export const VividlyUploadsCase: React.FC = () => {
  const [compareId, setCompareId] = useState<string>(BEFORE_AFTER_UPLOADS[0].id);
  const [flowId, setFlowId] = useState<ProtoFlowId>('create');
  const [flowViewMode, setFlowViewMode] = useState<'prototype' | 'captures'>('prototype');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [lightbox, setLightbox] = useState<UploadsLightboxPayload | null>(null);

  const activeCompare =
    BEFORE_AFTER_UPLOADS.find((scene) => scene.id === compareId) ?? BEFORE_AFTER_UPLOADS[0];
  const activeFlow =
    PROTOTYPE_FLOWS.find((flow) => flow.id === flowId) ?? PROTOTYPE_FLOWS[0];
  const activeStep = activeFlow.steps[stepIdx] ?? activeFlow.steps[0];

  const handleSelectFlow = (nextFlowId: ProtoFlowId) => {
    setFlowId(nextFlowId);
    setStepIdx(0);
  };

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
          Vividly · Data Extract: Uploads &amp; Bulk Edits, Enterprise Trade Promotion Platform · Confidential
        </span>
        <h1 id="case-page-title" className="mdb-title">
          From pass/fail gate to inline editing grid
        </h1>
        <p className="case-page__dek">
          I redesigned how promotion data gets into Vividly in bulk—turning a brittle pass/fail wizard into an inline editing and diff workspace where CPG teams fix up to 20,000 rows in place instead of escalating files to support.
        </p>

        <CaseExecutiveSummary
          outcome="Turned a pass/fail uploader driving ~10 support hours/week into an inline editing & diff workspace (Create, Update, and Edit without a file) scaling to 20,000 rows, signed off by Product, Engineering, and CSMs."
          role="Lead Product Designer owning the end-to-end flow, per-cell validation model, update diff truth table & 18-screen engineering handoff."
          scope="Synonym header check, inline bulk-fix grid, column verbs, atomic save & shared REST/MCP validation semantics."
          lever="Treat an upload as an editing session with Vividly’s master data inside every cell—not a pass/fail validation event."
          fullBrief={BRIEF_ITEMS}
        />
      </header>

      {/* Hero Visual: Real @2x Redesigned Inline Editing Grid */}
      <figure className="pt-hero">
        <button
          type="button"
          className="pt-media-btn pt-media-btn--hero"
          onClick={() =>
            setLightbox({
              src: '/assets/aistudio/07-skip-line_c76e36c2.png',
              alt: 'Edit promotions in bulk workspace (@2x): inline spreadsheet grid for 2,000 selected rows showing a 7 values to fix banner, unified All / Needs a fix / Changes switch, amber suggested cells, and an open Customer Name picker resolving KRG-MA with Apply to 2 other rows checked and Skip line at the bottom.',
              caption:
                'Edit promotions in bulk: single-screen fixing and change review, amber auto-suggestions, bulk apply across matching rows, and Skip line.',
            })
          }
          aria-label="Inspect full-resolution Vividly bulk editing grid"
        >
          <img
            src="/assets/aistudio/07-skip-line_c76e36c2.png"
            alt="Edit promotions in bulk workspace (@2x): inline spreadsheet grid for 2,000 selected rows showing a 7 values to fix banner, unified All / Needs a fix / Changes switch, amber suggested cells, and an open Customer Name picker resolving KRG-MA with Apply to 2 other rows checked and Skip line at the bottom."
            className="pt-media-img"
            referrerPolicy="no-referrer"
          />
        </button>
        <figcaption className="mdb-caption">
          <strong>Edit promotions in bulk.</strong> Fixing errors and inspecting changes happen on one screen via the <code>All · Needs a fix · Changes</code> switch. Unmatched cells like <code>KRG-MA</code> explain themselves in plain language, open a searchable portal picker with <em>“Apply to 2 other rows”</em> checked by default, and let users <em>Skip line</em> in one click (click to inspect full @2x resolution).
        </figcaption>
      </figure>

      {/* Targets & Context */}
      <section className="mdb-section" aria-labelledby="vu-context-heading">
        <h2 id="vu-context-heading" className="mdb-section-title">
          Context &amp; target outcomes
        </h2>
        <div className="mdb-prose">
          <p>
            Uploading a spreadsheet is how most promotion data enters Vividly. CPG trade and sales teams plan in Excel and bring hundreds or thousands of lines at once—up to <strong>20,000 rows per file</strong>. Everything downstream depends on what lands cleanly: trade spend, forecasts, budgets, and the retailer deductions matched back to those promotions.
          </p>
          <p>
            The primary users are not power users: they touch the uploader a handful of times a quarter during planning cycles and relearn it every time. The second heaviest user was <strong>Vividly support</strong>, because the usual workaround for a failed upload was an agent running the file on the customer’s behalf.
          </p>
        </div>

        <div className="vh-table-wrap">
          <table className="vh-table">
            <thead>
              <tr>
                <th>Measure</th>
                <th>Before</th>
                <th>Target</th>
              </tr>
            </thead>
            <tbody>
              {TARGETS_TABLE.map((row) => (
                <tr key={row.measure}>
                  <td className="vh-table__key">{row.measure}</td>
                  <td className="vh-table__muted vh-tabular">{row.before}</td>
                  <td className="vh-table__strong vh-tabular">{row.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* The Problem */}
      <section className="mdb-section" aria-labelledby="vu-problem-heading">
        <h2 id="vu-problem-heading" className="mdb-section-title">
          The problem: four root causes behind ~10 support hours/week
        </h2>
        <div className="mdb-prose">
          <p>
            Uploads were the largest single driver of support-performed customer work. Six accounts hit upload failures inside a single review window; one user summed up the frustration plainly: <em>“I just wish I could get it correct myself.”</em> Underneath, create, update, and manual editing each enforced separate rules—so the same promotion behaved differently depending on how it was touched.
          </p>
          <ul className="mdb-list">
            {FAILURE_CAUSES.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before and After: Real Legacy Ugly UI vs Redesigned Workspace */}
      <section className="mdb-section" aria-labelledby="vu-compare-heading">
        <div className="vh-section-head">
          <h2 id="vu-compare-heading" className="mdb-section-title">
            Before and after: legacy UI vs. new workspace
          </h2>
          <div className="mdb-segmented" role="group" aria-label="Before and after upload comparison">
            {BEFORE_AFTER_UPLOADS.map((scene) => (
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
      </section>

      {/* Interactive Old vs New Workbench + Truth Table */}
      <section className="mdb-section" aria-labelledby="vu-workbench-heading">
        <h2 id="vu-workbench-heading" className="mdb-section-title">
          Try the workflow &amp; diff rules interactively
        </h2>
        <div className="mdb-prose">
          <p>
            Step through the legacy 5-screen failure flow, fix blocking errors inline with bulk apply, toggle per-column update verbs to watch the live Review changes diff update, and test the Update Diff Truth Table below:
          </p>
        </div>

        <VividlyUploadsWorkbench />
      </section>

      {/* The Reframe & Key Trade-Offs */}
      <section className="mdb-section" aria-labelledby="vu-reframe-heading">
        <h2 id="vu-reframe-heading" className="mdb-section-title">
          The reframe &amp; key trade-offs
        </h2>
        <div className="mdb-prose">
          <p>
            <strong>An upload is an editing session, not a validation event.</strong> The old uploader treated a spreadsheet as something to accept or reject. I reframed it as a spreadsheet the user is still finishing—with Vividly’s master data available inside every cell.
          </p>
          <ul className="mdb-list">
            <li>
              <strong>From “is this file valid?”</strong> to <em>“which single value blocks this, and what are the valid portal options?”</em>
            </li>
            <li>
              <strong>From “add or replace?”</strong> to <em>“show me exactly what will change, per column, before you write.”</em>
            </li>
            <li>
              <strong>From “upload is its own system”</strong> to <em>“upload follows the exact same rules as editing a promotion by hand.”</em>
            </li>
          </ul>
          <p>
            That mental model also widened the product cleanly: if an upload is simply a bulk editing session, users should be able to start one without a spreadsheet at all—making <strong>Edit selected promotions without a file</strong> a seamless third entry point.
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

      {/* The Solution + Interactive @2x End-to-End Flow Walkthrough */}
      <section className="mdb-section" aria-labelledby="vu-solution-heading">
        <h2 id="vu-solution-heading" className="mdb-section-title">
          The solution: one full-screen flow, three entry points
        </h2>
        <div className="mdb-prose">
          <p>
            Launched directly from the Promotions board across three entry points—<strong>Create new promotions</strong>, <strong>Edit promotions in bulk</strong>, and <strong>Edit without a file</strong>—every upload runs on a single screen without a multi-step wizard. The engineering handoff spanned the full screen system plus fund-type field applicability, column verbs per field, the update diff truth table, and the per-cell API error contract.
          </p>
          <ul className="mdb-list">
            {SOLUTION_STAGES.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Clickable Prototype + @2x Screen Captures */}
        <div className="vh-subblock vu-flow-gallery">
          <div className="vh-section-head">
            <h3 className="vh-sub-title">
              Try the redesigned flows: clickable prototype
            </h3>
            <div className="mdb-segmented" role="group" aria-label="Prototype display mode">
              <button
                type="button"
                className={`mdb-segmented__btn${flowViewMode === 'prototype' ? ' is-active' : ''}`}
                onClick={() => setFlowViewMode('prototype')}
              >
                Clickable prototype
              </button>
              <button
                type="button"
                className={`mdb-segmented__btn${flowViewMode === 'captures' ? ' is-active' : ''}`}
                onClick={() => setFlowViewMode('captures')}
              >
                @2x captures
              </button>
            </div>
          </div>

          <div className="vup-flow-bar">
            <div className="mdb-segmented" role="tablist" aria-label="Redesigned upload flows">
              {PROTOTYPE_FLOWS.map((flow) => (
                <button
                  key={flow.id}
                  type="button"
                  role="tab"
                  aria-selected={flow.id === activeFlow.id}
                  className={`mdb-segmented__btn${flow.id === activeFlow.id ? ' is-active' : ''}`}
                  onClick={() => handleSelectFlow(flow.id as ProtoFlowId)}
                >
                  {flow.label}
                </button>
              ))}
            </div>
            <span className="vup-flow-bar__entry">{activeFlow.entry}</span>
          </div>

          {flowViewMode === 'prototype' ? (
            <VividlyUploadsPrototype
              activeFlow={flowId}
              onChangeFlow={handleSelectFlow}
            />
          ) : (
            <>
              <div
                className={`vh-phase-tabs vu-flow-tabs${
                  activeFlow.steps.length <= 2 ? ' vu-flow-tabs--two' : ''
                }`}
                role="tablist"
                aria-label={`${activeFlow.label} states`}
              >
                {activeFlow.steps.map((step, index) => (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={index === stepIdx}
                    className={`vh-phase-tab${index === stepIdx ? ' is-active' : ''}`}
                    onClick={() => setStepIdx(index)}
                  >
                    <span className="vh-phase-tab__num">{step.num}</span>
                    <span className="vh-phase-tab__label">{step.label}</span>
                  </button>
                ))}
              </div>

              <div className="vh-phase-panel">
                <div className="vh-phase-head">
                  <div className="vh-phase-head__copy">
                    <div className="vh-phase-meta">
                      <span>{activeFlow.label}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Step {activeStep.num} of {String(activeFlow.steps.length).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeFlow.entry}</span>
                    </div>
                    <h4 className="vh-phase-title">{activeStep.title}</h4>
                    <p className="vh-phase-goal">{activeStep.caption}</p>
                  </div>
                </div>

                <figure className="vh-stage">
                  <div className="vh-stage__bar">
                    <span className="vh-stage__label">
                      {activeFlow.label} · {activeStep.label} · 1440×900 @2x
                    </span>
                    <button
                      type="button"
                      className="vh-stage__expand"
                      onClick={() =>
                        setLightbox({
                          src: activeStep.src,
                          alt: activeStep.alt,
                          caption: `${activeFlow.label} · ${activeStep.num} ${activeStep.label} — ${activeStep.caption}`,
                        })
                      }
                    >
                      Expand full resolution ↗
                    </button>
                  </div>
                  <button
                    type="button"
                    className="vh-stage__proto-btn"
                    onClick={() =>
                      setLightbox({
                        src: activeStep.src,
                        alt: activeStep.alt,
                        caption: `${activeFlow.label} · ${activeStep.num} ${activeStep.label} — ${activeStep.caption}`,
                      })
                    }
                    aria-label={`Inspect full-resolution ${activeFlow.label}: ${activeStep.title}`}
                  >
                    <img
                      src={activeStep.src}
                      alt={activeStep.alt}
                      className="vh-stage__img"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                </figure>

                <div className="vh-phase-details">
                  <div className="vh-phase-handoff">
                    <span className="vh-phase-handoff__k">Design rule in this state</span>
                    <p className="vh-phase-handoff__v">{activeStep.note}</p>
                  </div>

                  <div className="vu-flow-rules">
                    <span className="vu-flow-rules__k">Flow invariants</span>
                    <ul className="mdb-list vh-phase-list">
                      {activeFlow.rules.map((rule) => (
                        <li key={rule}>{rule}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="vh-phase-foot">
                  <button
                    type="button"
                    className="vh-phase-step-btn"
                    disabled={stepIdx === 0}
                    onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  >
                    ← Previous state
                  </button>
                  <span className="vu-flow-counter vh-tabular">
                    {stepIdx + 1} / {activeFlow.steps.length}
                  </span>
                  <button
                    type="button"
                    className="vh-phase-step-btn"
                    disabled={stepIdx >= activeFlow.steps.length - 1}
                    onClick={() =>
                      setStepIdx((i) => Math.min(activeFlow.steps.length - 1, i + 1))
                    }
                  >
                    Next state →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Outcomes & Leadership */}
      <section className="mdb-section" aria-labelledby="vu-outcomes-heading">
        <h2 id="vu-outcomes-heading" className="mdb-section-title">
          Outcomes &amp; leadership
        </h2>
        <div className="mdb-prose">
          <p>
            The redesign aligned Product, Engineering, and CSMs on one governed model for bulk promotion data, with CSMs signing off on the MVP for phased rollout (PES accounts first, followed by general availability after 2027 planning).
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
      <section className="mdb-section" aria-labelledby="vu-reflection-heading">
        <h2 id="vu-reflection-heading" className="mdb-section-title">
          Reflection
        </h2>
        <div className="mdb-prose">
          <p>
            <strong>What worked best:</strong> the most valuable artifact was not a screen—it was the <strong>update diff truth table</strong>: one shared specification stating exactly what happens when existing data meets a file value. Next time I would write that table first, before sketching a single screen, because most cross-functional debate centered on those edge cases.
          </p>
          <p>
            <strong>What this unlocks next:</strong> the clean validation and diff model now makes high-value follow-ons safe—bulk status changes with approval permissions, alternate-name mapping (so <code>WAL-123</code> resolves automatically to Walmart), fuzzy matching, and adding lines directly through the update flow.
          </p>
        </div>
      </section>

      {/* Stack with Original Brand Logos */}
      <section className="mdb-section mdb-section--tools" aria-labelledby="vu-stack-heading">
        <h2 id="vu-stack-heading" className="mdb-section-title">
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
