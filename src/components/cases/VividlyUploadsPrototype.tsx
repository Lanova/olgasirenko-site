import React, { useEffect, useRef, useState } from 'react';

export type ProtoFlowId = 'create' | 'edit' | 'select';
type FileStage = 'entry' | 'empty' | 'reading' | 'headers' | 'grid' | 'saving' | 'done';
type SelectStage = 'pick' | 'grid' | 'saving' | 'done';
type GridTab = 'all' | 'fix' | 'changes';
type ColumnVerb = 'Add' | 'Replace' | 'Clear' | 'Keep existing';

interface HeaderCol {
  id: string;
  fileHeader: string;
  mappedField: string | null;
  status: 'matched' | 'synonym' | 'error' | 'skipped';
  pinned?: boolean;
  options?: string[];
}

interface PromoRow {
  id: string;
  promotionName: string;
  lines: number;
  month: string;
  monthState: 'exact' | 'suggested' | 'error' | 'fixed';
  year: string;
  customer: string;
  customerState: 'exact' | 'error' | 'fixed';
  firstReceiver: string;
  contactsExisting: string;
  contactsIncoming: string;
  tagsExisting: string;
  tagsIncoming: string;
  statusBefore: string;
  statusAfter: string;
  hasChange: boolean;
  skipped: boolean;
}

const VALID_CUSTOMERS = [
  'Ahold',
  'Kroger',
  'Kroger Mid-Atlantic',
  'Albertsons',
  'Publix',
  'Target',
  'Wegmans',
];

const VALID_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const VALID_STATUSES = ['Pending', 'Submitted', 'Approved', 'Running'];

const SAVE_PHASES = [
  'Validating…',
  'Saving promotions…',
  'Saving lines…',
  'Finishing…',
];

const BOARD_CARDS = [
  { col: 'PENDING', count: 8, items: [
    { name: 'Winter Wellness Kickoff', meta: 'Sprouts · Feb 10–Mar 31 · 3 lines' },
    { name: 'BTS Snack Bundle 2025', meta: 'KeHE Distributors · Jul 15–Sep 15 · 4 lines' },
  ]},
  { col: 'SUBMITTED', count: 10, items: [
    { name: 'Spring Wellness Push', meta: 'Whole Foods · Apr 15–May 31 · 4 lines' },
    { name: 'Big Game Bundle', meta: 'Target · Feb 1–Feb 18 · 3 lines' },
  ]},
  { col: 'APPROVED', count: 2, items: [
    { name: 'Q2 Pet Treat Push', meta: 'Petco · May 1–Jun 30 · 3 lines' },
    { name: 'Back-to-School Lunchbox', meta: 'KeHE Distributors · Aug 1–Sep 15 · 4 lines' },
  ]},
];

const SELECTABLE_PROMOS = [
  { id: 'sp-1', name: 'Spring Wellness Push', customer: 'Ahold', month: 'Jan', status: 'Pending', lines: 3, contacts: 'M. Reyes', newContact: 'J. Nakamura', tags: 'wellness', newTag: 'q1' },
  { id: 'sp-2', name: 'Big Game Bundle', customer: 'Kroger Mid-Atlantic', month: 'Feb', status: 'Submitted', lines: 3, contacts: 'D. Osei', newContact: 'A. Whitfield', tags: 'sports', newTag: 'bundle' },
  { id: 'sp-3', name: 'Summer Refresh — Sparkling Water', customer: 'Publix', month: 'Jun', status: 'Approved', lines: 3, contacts: 'L. Barnes', newContact: 'S. Patel', tags: 'summer', newTag: 'bts' },
  { id: 'sp-4', name: 'BTS Snack Bundle 2025', customer: 'Target', month: 'Aug', status: 'Pending', lines: 2, contacts: 'D. Osei', newContact: 'M. Reyes', tags: 'seasonal', newTag: 'back to school' },
  { id: 'sp-5', name: 'Winter Wellness Kickoff', customer: 'Target', month: 'Nov', status: 'Pending', lines: 2, contacts: 'D. Osei', newContact: 'L. Barnes', tags: 'winter', newTag: 'seasonal' },
  { id: 'sp-6', name: 'Endcap Push 0001', customer: 'Wegmans', month: 'Apr', status: 'Pending', lines: 2, contacts: 'S. Patel', newContact: 'A. Whitfield', tags: 'display', newTag: 'q2' },
];

function createInitialHeaders(mode: 'create' | 'edit'): HeaderCol[] {
  return [
    {
      id: 'h-key',
      fileHeader: 'Line Key',
      mappedField: 'Line Key',
      status: 'matched',
      pinned: mode === 'edit',
    },
    {
      id: 'h-unnamed',
      fileHeader: 'Unnamed: 1',
      mappedField: null,
      status: 'error',
      options: ['Promotion Name', 'Fund Type', 'Comments', 'Skip column'],
    },
    {
      id: 'h-promo-type',
      fileHeader: 'Promo_Type_Raw',
      mappedField: null,
      status: 'error',
      options: ['Promotion Type', 'Tags', 'Comments', 'Skip column'],
    },
    {
      id: 'h-retailer',
      fileHeader: 'Retailer',
      mappedField: 'Customer Name',
      status: 'synonym',
    },
    {
      id: 'h-contact',
      fileHeader: 'Contact Name',
      mappedField: 'Contacts',
      status: 'synonym',
    },
    {
      id: 'h-month',
      fileHeader: 'Month',
      mappedField: 'Month',
      status: 'matched',
    },
  ];
}

function createInitialRows(mode: 'create' | 'edit'): PromoRow[] {
  return [
    {
      id: 'r-1',
      promotionName: 'Spring Wellness Push',
      lines: 3,
      month: 'Jan',
      monthState: 'suggested',
      year: '2026',
      customer: 'Ahold',
      customerState: 'exact',
      firstReceiver: 'UNFI',
      contactsExisting: 'M. Reyes',
      contactsIncoming: 'J. Nakamura',
      tagsExisting: 'wellness',
      tagsIncoming: 'q1',
      statusBefore: 'Pending',
      statusAfter: 'Pending',
      hasChange: true,
      skipped: false,
    },
    {
      id: 'r-2',
      promotionName: 'Big Game Bundle',
      lines: 3,
      month: mode === 'create' ? '' : '—',
      monthState: mode === 'create' ? 'error' : 'exact',
      year: '2026',
      customer: 'KRG-MA',
      customerState: 'error',
      firstReceiver: 'KeHE',
      contactsExisting: 'D. Osei',
      contactsIncoming: 'A. Whitfield',
      tagsExisting: 'sports',
      tagsIncoming: 'bundle',
      statusBefore: 'Submitted',
      statusAfter: 'Pending',
      hasChange: true,
      skipped: false,
    },
    {
      id: 'r-3',
      promotionName: 'Summer Refresh — Sparkling Water',
      lines: 3,
      month: 'Jun',
      monthState: 'suggested',
      year: '2026',
      customer: 'Publix',
      customerState: 'exact',
      firstReceiver: 'KeHE',
      contactsExisting: 'L. Barnes',
      contactsIncoming: 'J. Nakamura',
      tagsExisting: 'summer',
      tagsIncoming: 'bts',
      statusBefore: 'Approved',
      statusAfter: 'Submitted',
      hasChange: true,
      skipped: false,
    },
    {
      id: 'r-4',
      promotionName: 'BTS Snack Bundle 2025',
      lines: 2,
      month: 'Aug',
      monthState: 'exact',
      year: '2026',
      customer: 'Target',
      customerState: 'exact',
      firstReceiver: 'UNFI',
      contactsExisting: 'D. Osei',
      contactsIncoming: '',
      tagsExisting: 'seasonal',
      tagsIncoming: 'back to school',
      statusBefore: 'Submitted',
      statusAfter: 'Approved',
      hasChange: true,
      skipped: false,
    },
    {
      id: 'r-5',
      promotionName: 'Winter Wellness Kickoff',
      lines: 2,
      month: 'Nov',
      monthState: 'suggested',
      year: '2026',
      customer: 'Target',
      customerState: 'exact',
      firstReceiver: 'UNFI',
      contactsExisting: 'D. Osei',
      contactsIncoming: '',
      tagsExisting: 'seasonal',
      tagsIncoming: '',
      statusBefore: 'Pending',
      statusAfter: 'Pending',
      hasChange: false,
      skipped: false,
    },
  ];
}

interface Props {
  activeFlow: ProtoFlowId;
  onChangeFlow: (flow: ProtoFlowId) => void;
}

export const VividlyUploadsPrototype: React.FC<Props> = ({ activeFlow, onChangeFlow }) => {
  // File-based flows state (Create & Edit)
  const [stage, setStage] = useState<FileStage>('entry');
  const [createMenuOpen, setCreateMenuOpen] = useState<boolean>(true);
  const [readingStep, setReadingStep] = useState<number>(0);
  const [headers, setHeaders] = useState<HeaderCol[]>(() => createInitialHeaders('create'));
  const [headersResolvedToast, setHeadersResolvedToast] = useState<boolean>(false);
  const [openHeaderId, setOpenHeaderId] = useState<string | null>('h-unnamed');

  // Grid state
  const [rows, setRows] = useState<PromoRow[]>(() => createInitialRows('create'));
  const [gridTab, setGridTab] = useState<GridTab>('fix');
  const [openCell, setOpenCell] = useState<{ rowId: string; field: 'customer' | 'month' } | null>({
    rowId: 'r-2',
    field: 'customer',
  });
  const [pickerSearch, setPickerSearch] = useState<string>('');
  const [applyToMatching, setApplyToMatching] = useState<boolean>(true);

  // Column verbs (Edit & Select)
  const [contactsVerb, setContactsVerb] = useState<ColumnVerb>('Add');
  const [tagsVerb, setTagsVerb] = useState<ColumnVerb>('Add');

  // Select-without-file state
  const [selectStage, setSelectStage] = useState<SelectStage>('pick');
  const [selectedIds, setSelectedIds] = useState<string[]>(['sp-1', 'sp-2']);
  const [selectQuery, setSelectQuery] = useState<string>('');
  const [selectStatusEdits, setSelectStatusEdits] = useState<Record<string, string>>({
    'sp-2': 'Pending',
  });
  const [selectMonthEdits, setSelectMonthEdits] = useState<Record<string, string>>({});

  // Saving & done state
  const [savePhaseIdx, setSavePhaseIdx] = useState<number>(0);
  const [doneBanner, setDoneBanner] = useState<string>('');
  const [sampleDownloaded, setSampleDownloaded] = useState<boolean>(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const resetForFlow = (flow: ProtoFlowId) => {
    clearTimers();
    setDoneBanner('');
    setSampleDownloaded(false);
    setPickerSearch('');
    setApplyToMatching(true);
    setHeadersResolvedToast(false);
    setContactsVerb('Add');
    setTagsVerb('Add');

    if (flow === 'create') {
      setStage('entry');
      setCreateMenuOpen(true);
      setHeaders(createInitialHeaders('create'));
      setOpenHeaderId('h-unnamed');
      setRows(createInitialRows('create'));
      setGridTab('fix');
      setOpenCell({ rowId: 'r-2', field: 'month' });
    } else if (flow === 'edit') {
      setStage('empty');
      setCreateMenuOpen(false);
      setHeaders(createInitialHeaders('edit'));
      setOpenHeaderId('h-unnamed');
      setRows(createInitialRows('edit'));
      setGridTab('fix');
      setOpenCell({ rowId: 'r-2', field: 'customer' });
    } else {
      setSelectStage('pick');
      setSelectedIds(['sp-1', 'sp-2']);
      setSelectQuery('');
      setSelectStatusEdits({ 'sp-2': 'Pending' });
      setSelectMonthEdits({});
    }
  };

  useEffect(() => {
    resetForFlow(activeFlow);
  }, [activeFlow]);

  const startFileReading = (mode: 'create' | 'edit') => {
    clearTimers();
    setHeaders(createInitialHeaders(mode));
    setOpenHeaderId('h-unnamed');
    setHeadersResolvedToast(false);
    setRows(createInitialRows(mode));
    setGridTab('fix');
    setOpenCell({ rowId: 'r-2', field: mode === 'create' ? 'month' : 'customer' });
    setStage('reading');
    setReadingStep(0);

    timersRef.current.push(
      window.setTimeout(() => setReadingStep(1), 420),
      window.setTimeout(() => setReadingStep(2), 840),
      window.setTimeout(() => setStage('headers'), 1280)
    );
  };

  const handleResolveHeader = (colId: string, choice: string) => {
    const next = headers.map((col) => {
      if (col.id !== colId) return col;
      if (choice === 'Skip column') {
        return { ...col, mappedField: 'Skipped', status: 'skipped' as const };
      }
      return { ...col, mappedField: choice, status: 'matched' as const };
    });
    setHeaders(next);
    const nextErr = next.find((c) => c.status === 'error');
    setOpenHeaderId(nextErr ? nextErr.id : null);

    if (!nextErr) {
      setHeadersResolvedToast(true);
      clearTimers();
      timersRef.current.push(
        window.setTimeout(() => {
          setHeadersResolvedToast(false);
          setStage('grid');
        }, 760)
      );
    }
  };

  const unresolvedHeaderCount = headers.filter((c) => c.status === 'error').length;

  const blockerCount = rows.reduce((acc, row) => {
    if (row.skipped) return acc;
    let c = 0;
    if (row.customerState === 'error') c += applyToMatching ? row.lines : 1;
    if (row.monthState === 'error') c += applyToMatching ? row.lines : 1;
    return acc + c;
  }, 0);

  const skippedRowsCount = rows.reduce((acc, row) => (row.skipped ? acc + row.lines : acc), 0);
  const selectedRowsCount = 2000 - skippedRowsCount;
  const changedPromosCount = rows.filter((r) => !r.skipped && r.hasChange).length;

  const handlePickCellValue = (rowId: string, field: 'customer' | 'month', value: string) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== rowId) return row;
        if (field === 'customer') {
          return { ...row, customer: value, customerState: 'fixed', hasChange: true };
        }
        return { ...row, month: value, monthState: 'fixed', hasChange: true };
      })
    );
    setOpenCell(null);
    setPickerSearch('');
  };

  const handleSkipLine = (rowId: string) => {
    setRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, skipped: true } : row))
    );
    setOpenCell(null);
    setPickerSearch('');
  };

  const handleToggleRowSkipped = (rowId: string) => {
    setRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, skipped: !row.skipped } : row))
    );
  };

  const triggerPhasedSave = (successMsg: string, isSelectFlow = false) => {
    clearTimers();
    setSavePhaseIdx(0);
    if (isSelectFlow) {
      setSelectStage('saving');
    } else {
      setStage('saving');
    }

    SAVE_PHASES.forEach((_, idx) => {
      if (idx === 0) return;
      timersRef.current.push(
        window.setTimeout(() => setSavePhaseIdx(idx), idx * 450)
      );
    });

    timersRef.current.push(
      window.setTimeout(() => {
        setDoneBanner(successMsg);
        if (isSelectFlow) {
          setSelectStage('done');
        } else {
          setStage('done');
        }
      }, SAVE_PHASES.length * 450 + 220)
    );
  };

  const visibleRows = rows.filter((row) => {
    if (gridTab === 'fix') {
      return (
        row.customerState !== 'exact' ||
        row.monthState !== 'exact' ||
        row.skipped
      );
    }
    if (gridTab === 'changes') {
      return row.hasChange && !row.skipped;
    }
    return true;
  });

  const filteredCustomers = VALID_CUSTOMERS.filter((c) =>
    c.toLowerCase().includes(pickerSearch.trim().toLowerCase())
  );

  // Select-without-file computed values
  const pickedPromos = SELECTABLE_PROMOS.filter((p) => selectedIds.includes(p.id));
  const filteredSelectChoices = SELECTABLE_PROMOS.filter(
    (p) =>
      !selectedIds.includes(p.id) &&
      p.name.toLowerCase().includes(selectQuery.trim().toLowerCase())
  );
  const selectChangedCount = pickedPromos.reduce((sum, p) => {
    let n = 0;
    if (contactsVerb !== 'Keep existing') n += p.lines;
    if (tagsVerb !== 'Keep existing') n += p.lines;
    if (selectStatusEdits[p.id] && selectStatusEdits[p.id] !== p.status) n += p.lines;
    if (selectMonthEdits[p.id] && selectMonthEdits[p.id] !== p.month) n += p.lines;
    return sum + n;
  }, 0);
  const selectClearedCount = pickedPromos.reduce((sum, p) => {
    let n = 0;
    if (contactsVerb === 'Clear') n += p.lines;
    if (tagsVerb === 'Clear') n += p.lines;
    return sum + n;
  }, 0);

  const fileStagePills: { id: FileStage; label: string }[] =
    activeFlow === 'create'
      ? [
          { id: 'entry', label: '01 Entry' },
          { id: 'empty', label: '02 Upload' },
          { id: 'headers', label: '03 Headers' },
          { id: 'grid', label: '04 Inline grid' },
          { id: 'done', label: '05 Done' },
        ]
      : [
          { id: 'empty', label: '01 Upload' },
          { id: 'headers', label: '02 Headers' },
          { id: 'grid', label: '03 Fix & Changes' },
          { id: 'done', label: '04 Done' },
        ];

  const selectStagePills: { id: SelectStage; label: string }[] = [
    { id: 'pick', label: '01 Pick promotions' },
    { id: 'grid', label: '02 Inline edit grid' },
    { id: 'done', label: '03 Done' },
  ];

  const jumpFileStage = (target: FileStage) => {
    clearTimers();
    setDoneBanner('');
    setHeadersResolvedToast(false);
    if (target === 'done') {
      setDoneBanner(
        activeFlow === 'create'
          ? '4 promotions (2,000 lines) successfully created'
          : '21 promotions successfully updated'
      );
    }
    if (target === 'grid') {
      setHeaders((prev) =>
        prev.map((h) =>
          h.status === 'error' ? { ...h, mappedField: 'Skipped', status: 'skipped' } : h
        )
      );
    }
    if (target === 'headers') {
      setHeaders(createInitialHeaders(activeFlow === 'create' ? 'create' : 'edit'));
      setOpenHeaderId('h-unnamed');
    }
    setStage(target);
  };

  const jumpSelectStage = (target: SelectStage) => {
    clearTimers();
    setDoneBanner('');
    if (target === 'done') {
      setDoneBanner(`${Math.max(1, selectedIds.length)} promotions successfully updated`);
    }
    setSelectStage(target);
  };

  const renderVerbCell = (existing: string, incoming: string, verb: ColumnVerb) => {
    if (!incoming && verb !== 'Clear') {
      return <span className="vup-muted">{existing || '—'}</span>;
    }
    if (verb === 'Add') {
      return (
        <span>
          <span className="vup-muted">{existing}</span>{' '}
          <span className="vup-diff-blue">+{incoming}</span>
        </span>
      );
    }
    if (verb === 'Replace') {
      return (
        <span>
          <del className="vup-diff-del">{existing}</del>{' '}
          <span className="vup-diff-blue">{incoming}</span>
        </span>
      );
    }
    if (verb === 'Clear') {
      return <del className="vup-diff-del">{existing} (cleared)</del>;
    }
    return <span className="vup-muted">{existing}</span>;
  };

  const renderPromotionsBoard = (showEntryMenu: boolean, toastText?: string) => (
    <div className="vup-board">
      {toastText && (
        <div className="vup-toast-success" role="status" aria-live="polite">
          <span aria-hidden="true">✓</span>
          <span>{toastText}</span>
        </div>
      )}

      <div className="vup-board__bar">
        <div className="vup-board__left">
          <strong className="vup-board__title">Promotions</strong>
          <span className="vup-board__meta">View: Columns · Status: 8 selected</span>
        </div>
        <div className="vup-board__actions">
          <div className="vup-menu-anchor">
            <button
              type="button"
              className="vup-btn vup-btn--primary"
              onClick={() => setCreateMenuOpen((o) => !o)}
              aria-expanded={showEntryMenu && createMenuOpen}
            >
              + Create ▾
            </button>
            {showEntryMenu && createMenuOpen && (
              <div className="vup-dropdown" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className="vup-dropdown__item vup-dropdown__item--highlight"
                  onClick={() => {
                    setCreateMenuOpen(false);
                    setStage('empty');
                  }}
                >
                  Upload new promotions
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="vup-dropdown__item"
                  onClick={() => {
                    setCreateMenuOpen(false);
                    onChangeFlow('select');
                  }}
                >
                  Create single promotion
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            className="vup-btn vup-btn--ghost"
            onClick={() => {
              if (activeFlow !== 'edit') {
                onChangeFlow('edit');
              } else {
                setStage('empty');
              }
            }}
          >
            ↑ Upload edits
          </button>
          {toastText && (
            <button
              type="button"
              className="vup-btn vup-btn--outline"
              onClick={() => resetForFlow(activeFlow)}
            >
              Replay flow
            </button>
          )}
        </div>
      </div>

      <div className="vup-board__cols">
        {BOARD_CARDS.map((col) => (
          <div key={col.col} className="vup-board__col">
            <div className="vup-board__col-head">
              <span>{col.col}</span>
              <span className="vh-tabular">{col.count}</span>
            </div>
            {col.items.map((card) => (
              <div key={card.name} className="vup-board__card">
                <strong>{card.name}</strong>
                <span>{card.meta}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const isFileFlow = activeFlow === 'create' || activeFlow === 'edit';
  const activeHeaderCol = headers.find((h) => h.id === openHeaderId) ?? null;

  return (
    <div className="vup-shell" aria-label="Interactive Vividly Uploads clickable prototype">
      {/* Portfolio Prototype Control Bar */}
      <div className="vup-controls">
        <div className="vup-controls__steps" role="group" aria-label="Jump to prototype step">
          {isFileFlow
            ? fileStagePills.map((p) => {
                const isCurrent =
                  stage === p.id ||
                  (stage === 'reading' && p.id === 'empty') ||
                  (stage === 'saving' && p.id === 'grid');
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`vup-step-btn${isCurrent ? ' is-active' : ''}`}
                    onClick={() => jumpFileStage(p.id)}
                  >
                    {p.label}
                  </button>
                );
              })
            : selectStagePills.map((p) => {
                const isCurrent =
                  selectStage === p.id || (selectStage === 'saving' && p.id === 'grid');
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`vup-step-btn${isCurrent ? ' is-active' : ''}`}
                    onClick={() => jumpSelectStage(p.id)}
                  >
                    {p.label}
                  </button>
                );
              })}
        </div>

        <button
          type="button"
          className="vup-reset-btn"
          onClick={() => resetForFlow(activeFlow)}
        >
          Reset prototype
        </button>
      </div>

      {/* Simulated Vividly App Frame (Crisp light product surface) */}
      <div className="vup-frame">
        {/* Authentic Vividly App Top Bar */}
        <div className="vup-topbar">
          <div className="vup-topbar__left">
            <span className="vup-brand-bars" aria-hidden="true">
              <i style={{ background: '#F59E0B' }} />
              <i style={{ background: '#EC4899' }} />
              <i style={{ background: '#8B5CF6' }} />
              <i style={{ background: '#06B6D4' }} />
            </span>
            <span className="vup-topbar__org">Solstice Foods — North America</span>
          </div>
          <span className="vup-topbar__hint">
            Interactive prototype · click buttons, headers &amp; red cells
          </span>
        </div>
        <div className="vup-accent-line" aria-hidden="true" />

        <div className="vup-canvas">
          {/* ===================== FILE FLOWS: CREATE & EDIT ===================== */}
          {isFileFlow && stage === 'entry' && renderPromotionsBoard(true)}
          {isFileFlow && stage === 'done' && renderPromotionsBoard(false, doneBanner)}

          {isFileFlow && stage !== 'entry' && stage !== 'done' && (
            <div className="vup-page">
              <button
                type="button"
                className="vup-exit-link"
                onClick={() => {
                  setStage('entry');
                  setCreateMenuOpen(true);
                }}
              >
                ‹ Exit
              </button>

              <div className="vup-page__head">
                <h4 className="vup-page__title">
                  {activeFlow === 'create'
                    ? 'Create promotions from a file'
                    : 'Edit promotions in bulk'}
                </h4>
                <p className="vup-page__sub">
                  {activeFlow === 'create'
                    ? 'Upload a file, fix what didn’t match, and check suggestions. Everything else already matched, so we hide it.'
                    : 'Fix what didn’t match and check suggestions. Everything else already matched. Use Changes to see what will be updated.'}
                </p>

                {activeFlow === 'edit' && stage === 'empty' && (
                  <div className="vup-entry-switch" role="group" aria-label="Edit source">
                    <button type="button" className="vup-entry-switch__btn is-active">
                      Upload file
                    </button>
                    <button
                      type="button"
                      className="vup-entry-switch__btn"
                      onClick={() => onChangeFlow('select')}
                    >
                      Select promotions
                    </button>
                  </div>
                )}

                {stage !== 'empty' && (
                  <div className="vup-file-row">
                    <span className="vup-file-name">Promotions_Q1_2026_v2.xlsx</span>
                    <button
                      type="button"
                      className="vup-link-btn"
                      onClick={() => setStage('empty')}
                    >
                      Replace file
                    </button>
                  </div>
                )}
              </div>

              {/* STAGE: EMPTY DROPZONE */}
              {stage === 'empty' && (
                <div className="vup-dropzone-wrap">
                  <button
                    type="button"
                    className="vup-dropzone"
                    onClick={() => startFileReading(activeFlow)}
                  >
                    <span className="vup-dropzone__icon" aria-hidden="true">↑</span>
                    <strong>Drop your .xlsx or .csv file here, or click to load demo file</strong>
                    <span className="vup-dropzone__meta">
                      Promotions_Q1_2026_v2.xlsx · 2,000 rows · supports up to 20,000 rows per file
                    </span>
                    <span className="vup-btn vup-btn--primary vup-dropzone__cta">
                      Load sample spreadsheet (2,000 rows)
                    </span>
                  </button>
                  <div className="vup-dropzone__foot">
                    <button
                      type="button"
                      className="vup-link-btn"
                      onClick={() => setSampleDownloaded(true)}
                    >
                      Download sample file
                    </button>
                    {sampleDownloaded && (
                      <span className="vup-sample-note">
                        Template preview ready — click the dropzone above to run the demo file.
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* STAGE: STAGED READING */}
              {stage === 'reading' && (
                <div className="vup-card">
                  <div className="vup-reading-bar">
                    <div className="vup-reading-steps">
                      {['1 Checking headers', '2 Loading rows', '3 Matching values'].map(
                        (lbl, idx) => (
                          <span
                            key={lbl}
                            className={`vup-reading-step${
                              idx === readingStep
                                ? ' is-current'
                                : idx < readingStep
                                  ? ' is-done'
                                  : ''
                            }`}
                          >
                            {idx < readingStep ? '✓ ' : ''}
                            {lbl}
                          </span>
                        )
                      )}
                    </div>
                    <span className="vup-muted vh-tabular">
                      {readingStep === 0
                        ? '0 of 2,000 rows'
                        : readingStep === 1
                          ? '1,240 of 2,000 rows'
                          : '2,000 of 2,000 rows'}
                    </span>
                  </div>
                  <div className="vup-skeleton-rows" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((r) => (
                      <div key={r} className="vup-skeleton-row">
                        <span /><span /><span /><span /><span />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STAGE: PRE-ROW HEADER CHECK */}
              {stage === 'headers' && (
                <>
                  {headersResolvedToast ? (
                    <div className="vup-banner vup-banner--ok" role="status">
                      <span>✓ Headers resolved. Loading your promotions… (2,000 rows)</span>
                    </div>
                  ) : (
                    <div className="vup-banner vup-banner--err" role="status">
                      <span>
                        <strong>{unresolvedHeaderCount} headers to fix.</strong> Resolve unrecognized headers or click <em>Skip column</em> before rows load.
                      </span>
                      <div className="vup-banner__nav vh-tabular">
                        <button
                          type="button"
                          className="vup-nav-arrow"
                          onClick={() => {
                            const errs = headers.filter((h) => h.status === 'error');
                            if (errs.length > 0) setOpenHeaderId(errs[0].id);
                          }}
                        >
                          ‹
                        </button>
                        <span>{unresolvedHeaderCount} left</span>
                        <button
                          type="button"
                          className="vup-nav-arrow"
                          onClick={() => {
                            const errs = headers.filter((h) => h.status === 'error');
                            if (errs.length > 0) setOpenHeaderId(errs[errs.length - 1].id);
                          }}
                        >
                          ›
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="vup-card">
                    <div className="vup-card__meta">
                      <span className="vh-tabular">2,000 rows · skeleton preview until headers resolve</span>
                      {activeFlow === 'edit' && (
                        <span className="vup-muted">
                          Line Key is pinned as the only required column; omitted columns mean no change.
                        </span>
                      )}
                    </div>

                    <div className="vup-header-grid">
                      {headers.map((col) => (
                        <div key={col.id} className="vup-hcol">
                          <span className="vup-hcol__file">
                            {col.fileHeader}
                            {col.pinned ? ' · Pinned' : ''}
                          </span>

                          {col.status === 'error' ? (
                            <div className="vup-hcol__picker-wrap">
                              <button
                                type="button"
                                className="vup-hcol__btn vup-hcol__btn--err"
                                onClick={() =>
                                  setOpenHeaderId(openHeaderId === col.id ? null : col.id)
                                }
                                aria-expanded={openHeaderId === col.id}
                              >
                                <span>Choose a field</span>
                                <span aria-hidden="true">▾</span>
                              </button>
                              <span className="vup-hcol__note vup-hcol__note--err">
                                ! Not recognized
                              </span>

                              {openHeaderId === col.id && col.options && (
                                <div className="vup-popover vup-popover--sm" role="menu">
                                  {col.options.map((opt) => (
                                    <button
                                      key={opt}
                                      type="button"
                                      role="menuitem"
                                      className={`vup-popover__opt${
                                        opt === 'Skip column' ? ' vup-popover__opt--skip' : ''
                                      }`}
                                      onClick={() => handleResolveHeader(col.id, opt)}
                                    >
                                      {opt}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <>
                              <div
                                className={`vup-hcol__field${
                                  col.status === 'skipped' ? ' is-skipped' : ''
                                }`}
                              >
                                {col.mappedField}
                              </div>
                              <span className="vup-hcol__note">
                                {col.pinned
                                  ? 'Required join key'
                                  : col.status === 'synonym'
                                    ? 'Auto-mapped synonym'
                                    : col.status === 'skipped'
                                      ? 'Skipped column'
                                      : 'Matched'}
                              </span>
                            </>
                          )}
                        </div>
                      ))}
                    </div>

                    {activeHeaderCol && (
                      <div className="vup-inline-hint">
                        Click a field (or <strong>Skip column</strong>) inside <code>{activeHeaderCol.fileHeader}</code> above to resolve headers and load the 2,000-row grid.
                      </div>
                    )}

                    <div className="vup-skeleton-rows" aria-hidden="true">
                      {[0, 1, 2, 3].map((r) => (
                        <div key={r} className="vup-skeleton-row">
                          <span /><span /><span /><span /><span />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* STAGE: INLINE GRID & SAVING */}
              {(stage === 'grid' || stage === 'saving') && (
                <>
                  {blockerCount === 0 ? (
                    <div className="vup-banner vup-banner--ok" role="status">
                      <span>
                        ✓ <strong>All values fixed.</strong>{' '}
                        {activeFlow === 'create'
                          ? 'Ready to create promotions.'
                          : 'You’re ready to update.'}
                      </span>
                    </div>
                  ) : (
                    <div className="vup-banner vup-banner--err" role="status">
                      <span>
                        <strong>{blockerCount} values to fix.</strong> Resolve cells with no match (red) or skip the line. Suggested ✦ values need no review.
                      </span>
                    </div>
                  )}

                  <div className="vup-card">
                    <div className="vup-toolbar">
                      <span className="vup-toolbar__count vh-tabular">
                        {selectedRowsCount.toLocaleString()} of 2,000 rows selected
                        {skippedRowsCount > 0 ? ` · ${skippedRowsCount} skipped` : ''}
                      </span>

                      <div className="vup-switch" role="tablist" aria-label="Grid view mode">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={gridTab === 'all'}
                          className={`vup-switch__btn${gridTab === 'all' ? ' is-active' : ''}`}
                          onClick={() => setGridTab('all')}
                        >
                          All
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={gridTab === 'fix'}
                          className={`vup-switch__btn${gridTab === 'fix' ? ' is-active' : ''}`}
                          onClick={() => setGridTab('fix')}
                        >
                          Needs a fix{' '}
                          {blockerCount === 0 ? (
                            <span className="vup-ok-check">✓</span>
                          ) : (
                            <span className="vup-err-count vh-tabular">{blockerCount}</span>
                          )}
                        </button>
                        {activeFlow === 'edit' && (
                          <button
                            type="button"
                            role="tab"
                            aria-selected={gridTab === 'changes'}
                            className={`vup-switch__btn${
                              gridTab === 'changes' ? ' is-active' : ''
                            }`}
                            onClick={() => setGridTab('changes')}
                          >
                            Changes <span className="vh-tabular">29</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="vup-table-wrap">
                      <table className="vup-table">
                        <thead>
                          <tr>
                            <th className="vup-th-check" aria-label="Include row" />
                            <th>Promotion Name</th>
                            <th>Month</th>
                            <th>Customer Name</th>
                            <th>
                              <div className="vup-th-verb">
                                <span>Contacts</span>
                                {activeFlow === 'edit' && (
                                  <select
                                    className="vup-verb-btn"
                                    value={contactsVerb}
                                    aria-label="Contacts column action"
                                    onChange={(e) =>
                                      setContactsVerb(e.target.value as ColumnVerb)
                                    }
                                  >
                                    {(['Add', 'Replace', 'Clear', 'Keep existing'] as const).map(
                                      (v) => (
                                        <option key={v} value={v}>
                                          {v}
                                        </option>
                                      )
                                    )}
                                  </select>
                                )}
                              </div>
                            </th>
                            <th>
                              <div className="vup-th-verb">
                                <span>Tags</span>
                                {activeFlow === 'edit' && (
                                  <select
                                    className="vup-verb-btn"
                                    value={tagsVerb}
                                    aria-label="Tags column action"
                                    onChange={(e) =>
                                      setTagsVerb(e.target.value as ColumnVerb)
                                    }
                                  >
                                    {(['Add', 'Replace', 'Clear', 'Keep existing'] as const).map(
                                      (v) => (
                                        <option key={v} value={v}>
                                          {v}
                                        </option>
                                      )
                                    )}
                                  </select>
                                )}
                              </div>
                            </th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {visibleRows.map((row) => (
                            <tr key={row.id} className={row.skipped ? 'is-skipped' : ''}>
                              <td className="vup-td-check">
                                <input
                                  type="checkbox"
                                  checked={!row.skipped}
                                  onChange={() => handleToggleRowSkipped(row.id)}
                                  aria-label={`Include ${row.promotionName}`}
                                />
                              </td>
                              <td>
                                <strong className="vup-row-name">{row.promotionName}</strong>
                                <span className="vup-row-lines vh-tabular">
                                  {row.lines} lines{row.skipped ? ' · Skipped' : ''}
                                </span>
                              </td>
                              <td>
                                {row.monthState === 'error' && !row.skipped ? (
                                  <button
                                    type="button"
                                    className="vup-cell vup-cell--err"
                                    onClick={() =>
                                      setOpenCell(
                                        openCell?.rowId === row.id && openCell.field === 'month'
                                          ? null
                                          : { rowId: row.id, field: 'month' }
                                      )
                                    }
                                  >
                                    ! Data required ▾
                                  </button>
                                ) : row.monthState === 'suggested' ? (
                                  <span className="vup-cell vup-cell--suggested">
                                    ✦ {row.month}
                                  </span>
                                ) : row.monthState === 'fixed' ? (
                                  <span className="vup-cell vup-cell--fixed">
                                    {row.month} ✓
                                  </span>
                                ) : (
                                  <span className="vup-muted">{row.month}</span>
                                )}
                              </td>
                              <td>
                                {row.customerState === 'error' && !row.skipped ? (
                                  <button
                                    type="button"
                                    className="vup-cell vup-cell--err"
                                    onClick={() => {
                                      setPickerSearch('');
                                      setOpenCell(
                                        openCell?.rowId === row.id &&
                                          openCell.field === 'customer'
                                          ? null
                                          : { rowId: row.id, field: 'customer' }
                                      );
                                    }}
                                  >
                                    ! {row.customer} ▾
                                  </button>
                                ) : row.customerState === 'fixed' ? (
                                  <button
                                    type="button"
                                    className="vup-cell vup-cell--fixed"
                                    onClick={() => {
                                      setPickerSearch('');
                                      setOpenCell({ rowId: row.id, field: 'customer' });
                                    }}
                                  >
                                    {row.customer} ✓
                                  </button>
                                ) : (
                                  <span>{row.customer}</span>
                                )}
                              </td>
                              <td>
                                {activeFlow === 'edit'
                                  ? renderVerbCell(
                                      row.contactsExisting,
                                      row.contactsIncoming,
                                      contactsVerb
                                    )
                                  : row.contactsIncoming || row.contactsExisting}
                              </td>
                              <td>
                                {activeFlow === 'edit'
                                  ? renderVerbCell(row.tagsExisting, row.tagsIncoming, tagsVerb)
                                  : row.tagsIncoming || row.tagsExisting}
                              </td>
                              <td>
                                {activeFlow === 'edit' &&
                                row.statusBefore !== row.statusAfter &&
                                !row.skipped ? (
                                  <span className="vup-diff-blue">{row.statusAfter}</span>
                                ) : (
                                  <span>{row.statusAfter}</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Anchored Cell Picker Drawer (Zero Clipping) */}
                    {openCell && stage === 'grid' && (
                      <div className="vup-cell-picker" role="region" aria-label="Cell value picker">
                        {openCell.field === 'customer' ? (
                          <>
                            <div className="vup-cell-picker__alert">
                              <strong>“KRG-MA” is not in your Customer Name list</strong> and nothing in the list is close to it. Pick an existing portal value, or have an admin add it in Settings.
                            </div>
                            <input
                              type="search"
                              className="vup-cell-picker__search"
                              placeholder="Search valid customers…"
                              value={pickerSearch}
                              onChange={(e) => setPickerSearch(e.target.value)}
                              aria-label="Search valid customer names"
                            />
                            <div className="vup-cell-picker__opts">
                              {filteredCustomers.map((cust) => (
                                <button
                                  key={cust}
                                  type="button"
                                  className="vup-cell-picker__opt"
                                  onClick={() =>
                                    handlePickCellValue(openCell.rowId, 'customer', cust)
                                  }
                                >
                                  {cust}
                                </button>
                              ))}
                            </div>
                            <div className="vup-cell-picker__foot">
                              <label className="vup-check-label">
                                <input
                                  type="checkbox"
                                  checked={applyToMatching}
                                  onChange={(e) => setApplyToMatching(e.target.checked)}
                                />
                                <span>Apply to 2 other “KRG-MA” rows</span>
                              </label>
                              <button
                                type="button"
                                className="vup-skip-btn"
                                onClick={() => handleSkipLine(openCell.rowId)}
                              >
                                Skip line
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="vup-cell-picker__alert">
                              <strong>Month is required</strong> to create a new promotion. Pick a valid month below or skip this line.
                            </div>
                            <div className="vup-cell-picker__opts vup-cell-picker__opts--months">
                              {VALID_MONTHS.slice(0, 6).map((m) => (
                                <button
                                  key={m}
                                  type="button"
                                  className="vup-cell-picker__opt"
                                  onClick={() => handlePickCellValue(openCell.rowId, 'month', m)}
                                >
                                  {m}
                                </button>
                              ))}
                            </div>
                            <div className="vup-cell-picker__foot">
                              <label className="vup-check-label">
                                <input
                                  type="checkbox"
                                  checked={applyToMatching}
                                  onChange={(e) => setApplyToMatching(e.target.checked)}
                                />
                                <span>Apply to 2 other empty rows</span>
                              </label>
                              <button
                                type="button"
                                className="vup-skip-btn"
                                onClick={() => handleSkipLine(openCell.rowId)}
                              >
                                Skip line
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    <div className="vup-legend">
                      <span className="vup-cell vup-cell--suggested">✦ Suggested</span>
                      <span className="vup-muted">
                        Blank cells always mean “leave this alone.”
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* STICKY-STYLE ACTION FOOTER */}
              <div className="vup-footer">
                <span className="vup-footer__status vh-tabular">
                  {stage === 'empty' && 'Upload a file to begin'}
                  {stage === 'reading' && 'Reading your file…'}
                  {stage === 'headers' &&
                    (headersResolvedToast
                      ? '✓ All headers matched'
                      : `${unresolvedHeaderCount} header issues to fix before rows load`)}
                  {(stage === 'grid' || stage === 'saving') &&
                    (blockerCount === 0
                      ? activeFlow === 'create'
                        ? '✓ All issues resolved — ready to create'
                        : `✓ All values fixed — 29 lines change across ${
                            changedPromosCount === 4 ? 21 : 20
                          } promotions`
                      : `${blockerCount} values need a fix before saving`)}
                </span>

                <button
                  type="button"
                  className="vup-btn vup-btn--primary"
                  disabled={stage !== 'grid' || blockerCount > 0}
                  onClick={() =>
                    triggerPhasedSave(
                      activeFlow === 'create'
                        ? '4 promotions (2,000 lines) successfully created'
                        : `${changedPromosCount === 4 ? 21 : 20} promotions successfully updated`
                    )
                  }
                >
                  {activeFlow === 'create'
                    ? 'Create promotions'
                    : `Update ${changedPromosCount === 4 ? 21 : 20} promotions`}
                </button>
              </div>

              {stage === 'saving' && (
                <div className="vup-toast-dark" role="status" aria-live="polite">
                  <span className="vup-spinner" aria-hidden="true" />
                  <span>{SAVE_PHASES[savePhaseIdx]}</span>
                </div>
              )}
            </div>
          )}

          {/* ===================== FLOW 3: EDIT WITHOUT A FILE ===================== */}
          {activeFlow === 'select' && selectStage === 'done' && renderPromotionsBoard(false, doneBanner)}

          {activeFlow === 'select' && selectStage !== 'done' && (
            <div className="vup-page">
              <button
                type="button"
                className="vup-exit-link"
                onClick={() => onChangeFlow('create')}
              >
                ‹ Exit
              </button>

              {selectStage === 'pick' ? (
                <>
                  <div className="vup-page__head">
                    <h4 className="vup-page__title">Edit Promotions</h4>
                    <p className="vup-page__sub">
                      Search the promotions you want to change, then edit them together—no spreadsheet export needed.
                    </p>
                    <div className="vup-entry-switch" role="group" aria-label="Edit source">
                      <button
                        type="button"
                        className="vup-entry-switch__btn"
                        onClick={() => onChangeFlow('edit')}
                      >
                        Upload file
                      </button>
                      <button type="button" className="vup-entry-switch__btn is-active">
                        Select promotions
                      </button>
                    </div>
                  </div>

                  <div className="vup-card vup-select-box">
                    <div className="vup-token-input">
                      {pickedPromos.map((p) => (
                        <span key={p.id} className="vup-token">
                          <span>{p.name}</span>
                          <button
                            type="button"
                            className="vup-token__rm"
                            onClick={() =>
                              setSelectedIds((prev) => prev.filter((id) => id !== p.id))
                            }
                            aria-label={`Remove ${p.name}`}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <input
                        type="search"
                        className="vup-token-input__field"
                        placeholder="Add another promotion…"
                        value={selectQuery}
                        onChange={(e) => setSelectQuery(e.target.value)}
                        aria-label="Search promotions to edit"
                      />
                    </div>

                    <div className="vup-select-list">
                      {filteredSelectChoices.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          className="vup-select-row"
                          onClick={() => setSelectedIds((prev) => [...prev, p.id])}
                        >
                          <span>+ {p.name}</span>
                          <span className="vup-muted vh-tabular">
                            {p.customer} · {p.month} 2026 · {p.lines} lines
                          </span>
                        </button>
                      ))}
                      {filteredSelectChoices.length === 0 && (
                        <span className="vup-muted">All matching promotions are selected.</span>
                      )}
                    </div>

                    <div className="vup-select-actions">
                      <button
                        type="button"
                        className="vup-btn vup-btn--primary"
                        disabled={selectedIds.length === 0}
                        onClick={() => setSelectStage('grid')}
                      >
                        Edit {selectedIds.length}{' '}
                        {selectedIds.length === 1 ? 'promotion' : 'promotions'}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="vup-page__head">
                    <h4 className="vup-page__title">Edit the promotions you picked</h4>
                    <p className="vup-page__sub">
                      Choose how each column applies. Blank cells keep existing data.
                    </p>
                    <div className="vup-file-row">
                      <span className="vup-file-name vh-tabular">
                        {pickedPromos.length}{' '}
                        {pickedPromos.length === 1 ? 'promotion' : 'promotions'}
                      </span>
                      <button
                        type="button"
                        className="vup-link-btn"
                        onClick={() => setSelectStage('pick')}
                      >
                        Change selection
                      </button>
                    </div>
                  </div>

                  <div className="vup-card">
                    <div className="vup-toolbar">
                      <span className="vup-toolbar__count vh-tabular">
                        {pickedPromos.reduce((s, p) => s + p.lines, 0)} lines selected across{' '}
                        {pickedPromos.length} promotions
                      </span>
                      <span className="vup-ok-check">✓ All values valid</span>
                    </div>

                    <div className="vup-table-wrap">
                      <table className="vup-table">
                        <thead>
                          <tr>
                            <th>Promotion Name</th>
                            <th>Month</th>
                            <th>Customer</th>
                            <th>
                              <div className="vup-th-verb">
                                <span>Contacts</span>
                                <select
                                  className="vup-verb-btn"
                                  value={contactsVerb}
                                  aria-label="Contacts column action"
                                  onChange={(e) =>
                                    setContactsVerb(e.target.value as ColumnVerb)
                                  }
                                >
                                  {(['Add', 'Replace', 'Clear', 'Keep existing'] as const).map(
                                    (v) => (
                                      <option key={v} value={v}>
                                        {v}
                                      </option>
                                    )
                                  )}
                                </select>
                              </div>
                            </th>
                            <th>
                              <div className="vup-th-verb">
                                <span>Tags</span>
                                <select
                                  className="vup-verb-btn"
                                  value={tagsVerb}
                                  aria-label="Tags column action"
                                  onChange={(e) =>
                                    setTagsVerb(e.target.value as ColumnVerb)
                                  }
                                >
                                  {(['Add', 'Replace', 'Clear', 'Keep existing'] as const).map(
                                    (v) => (
                                      <option key={v} value={v}>
                                        {v}
                                      </option>
                                    )
                                  )}
                                </select>
                              </div>
                            </th>
                            <th>Promotion Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {pickedPromos.map((p) => {
                            const nextStatus = selectStatusEdits[p.id] ?? p.status;
                            const nextMonth = selectMonthEdits[p.id] ?? p.month;
                            const statusChanged = nextStatus !== p.status;
                            return (
                              <tr key={p.id}>
                                <td>
                                  <strong className="vup-row-name">{p.name}</strong>
                                  <span className="vup-row-lines vh-tabular">
                                    {p.lines} lines
                                  </span>
                                </td>
                                <td>
                                  <select
                                    className="vup-inline-select"
                                    value={nextMonth}
                                    aria-label={`Month for ${p.name}`}
                                    onChange={(e) =>
                                      setSelectMonthEdits((prev) => ({
                                        ...prev,
                                        [p.id]: e.target.value,
                                      }))
                                    }
                                  >
                                    {VALID_MONTHS.map((m) => (
                                      <option key={m} value={m}>
                                        {m}
                                      </option>
                                    ))}
                                  </select>
                                </td>
                                <td>{p.customer}</td>
                                <td>{renderVerbCell(p.contacts, p.newContact, contactsVerb)}</td>
                                <td>{renderVerbCell(p.tags, p.newTag, tagsVerb)}</td>
                                <td>
                                  <div className="vup-status-cell">
                                    {statusChanged && (
                                      <del className="vup-diff-del">{p.status}</del>
                                    )}
                                    <select
                                      className={`vup-inline-select${
                                        statusChanged ? ' is-changed' : ''
                                      }`}
                                      value={nextStatus}
                                      aria-label={`Status for ${p.name}`}
                                      onChange={(e) =>
                                        setSelectStatusEdits((prev) => ({
                                          ...prev,
                                          [p.id]: e.target.value,
                                        }))
                                      }
                                    >
                                      {VALID_STATUSES.map((st) => (
                                        <option key={st} value={st}>
                                          {st}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="vup-footer">
                    <span className="vup-footer__status vh-tabular">
                      <strong>{selectChangedCount} changed</strong> · {selectClearedCount} cleared ·{' '}
                      {Math.max(0, pickedPromos.length * 10 - selectChangedCount)} unchanged
                    </span>
                    <button
                      type="button"
                      className="vup-btn vup-btn--primary"
                      disabled={selectStage === 'saving' || pickedPromos.length === 0}
                      onClick={() =>
                        triggerPhasedSave(
                          `${pickedPromos.length} ${
                            pickedPromos.length === 1 ? 'promotion' : 'promotions'
                          } successfully updated`,
                          true
                        )
                      }
                    >
                      Update {pickedPromos.length}{' '}
                      {pickedPromos.length === 1 ? 'promotion' : 'promotions'}
                    </button>
                  </div>

                  {selectStage === 'saving' && (
                    <div className="vup-toast-dark" role="status" aria-live="polite">
                      <span className="vup-spinner" aria-hidden="true" />
                      <span>{SAVE_PHASES[savePhaseIdx]}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
