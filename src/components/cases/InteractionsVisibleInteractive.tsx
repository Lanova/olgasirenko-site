import React, { useMemo, useState } from 'react';

type AnalysisMode = 'single' | 'compare';
type ZoneLimit = 3 | 5 | 7;
type PerfLevel = 'good' | 'watch' | 'poor';

interface HeatmapZone {
  id: string;
  name: string;
  area: 'header' | 'gallery' | 'buybox' | 'promo' | 'reviews' | 'crosssell' | 'footer';
  priority: number;
  clickShareA: number;
  convRateA: number;
  revenueA: string;
  perfA: PerfLevel;
  insightA: string;
  clickShareB: number;
  convRateB: number;
  revenueB: string;
  perfB: PerfLevel;
  insightB: string;
}

interface SavedCanvas {
  id: string;
  title: string;
  mode: AnalysisMode;
  zoneLimit: ZoneLimit;
  hiddenIds: string[];
  selectedZoneId: string;
  savedAt: string;
}

const PERF_LABEL: Record<PerfLevel, string> = {
  good: 'Strong conversion',
  watch: 'Needs attention',
  poor: 'Underperforming',
};

const ZONES: HeatmapZone[] = [
  {
    id: 'cta-add-bag',
    name: 'Primary Add to Bag CTA',
    area: 'buybox',
    priority: 1,
    clickShareA: 24.8,
    convRateA: 6.4,
    revenueA: '$142,800',
    perfA: 'good',
    insightA: 'Highest revenue-per-click element on page; 91% visibility above the fold.',
    clickShareB: 29.4,
    convRateB: 7.8,
    revenueB: '$176,400',
    perfB: 'good',
    insightB: 'Sticky mobile + higher-contrast CTA lifted click-to-cart rate by +1.4 pts.',
  },
  {
    id: 'size-guide',
    name: 'Size & Fit Selector',
    area: 'buybox',
    priority: 2,
    clickShareA: 18.2,
    convRateA: 1.9,
    revenueA: '$28,100',
    perfA: 'poor',
    insightA: 'High hesitation & 14% rage-click rate on out-of-stock sizes without inline labels.',
    clickShareB: 16.5,
    convRateB: 5.1,
    revenueB: '$64,200',
    perfB: 'good',
    insightB: 'Inline stock state & quick-fit guide cut rage clicks by 68% and boosted checkout entry.',
  },
  {
    id: 'promo-banner',
    name: 'Top Promo Strip',
    area: 'promo',
    priority: 3,
    clickShareA: 11.6,
    convRateA: 2.3,
    revenueA: '$19,400',
    perfA: 'watch',
    insightA: 'Draws 11.6% of clicks away from PDP without applying the coupon automatically.',
    clickShareB: 7.4,
    convRateB: 4.6,
    revenueB: '$31,900',
    perfB: 'good',
    insightB: 'Auto-applied promo drawer keeps shoppers on product page instead of bouncing.',
  },
  {
    id: 'hero-gallery',
    name: 'Product Image Carousel',
    area: 'gallery',
    priority: 4,
    clickShareA: 19.5,
    convRateA: 4.8,
    revenueA: '$88,600',
    perfA: 'good',
    insightA: 'Shoppers who inspect 3+ angles convert at 2.1× the page baseline.',
    clickShareB: 21.1,
    convRateB: 5.2,
    revenueB: '$96,100',
    perfB: 'good',
    insightB: 'Thumbnail strip increased multi-angle inspection across desktop & tablet.',
  },
  {
    id: 'reviews-anchor',
    name: 'Ratings & Reviews Anchor',
    area: 'reviews',
    priority: 5,
    clickShareA: 9.4,
    convRateA: 3.1,
    revenueA: '$41,200',
    perfA: 'watch',
    insightA: 'Only 54% of sessions scroll deep enough to reach customer fit reviews.',
    clickShareB: 11.8,
    convRateB: 4.9,
    revenueB: '$58,700',
    perfB: 'good',
    insightB: 'Summary fit meter near price increased review engagement without losing context.',
  },
  {
    id: 'nav-search',
    name: 'Global Nav & Search',
    area: 'header',
    priority: 6,
    clickShareA: 10.2,
    convRateA: 1.4,
    revenueA: '$12,500',
    perfA: 'poor',
    insightA: 'High exit clicks back to category search indicate unclear product specs.',
    clickShareB: 7.9,
    convRateB: 2.6,
    revenueB: '$18,300',
    perfB: 'watch',
    insightB: 'Fewer pogo-sticking exits once sizing and shipping timing surfaced above fold.',
  },
  {
    id: 'cross-sell',
    name: 'Complete the Look Grid',
    area: 'crosssell',
    priority: 7,
    clickShareA: 6.3,
    convRateA: 2.8,
    revenueA: '$22,900',
    perfA: 'watch',
    insightA: 'Located below 71% scroll depth; strong AOV lift for the 29% of users who see it.',
    clickShareB: 5.9,
    convRateB: 3.7,
    revenueB: '$29,400',
    perfB: 'good',
    insightB: 'Compact horizontal rail raised visibility from 29% to 44% of sessions.',
  },
];

const INITIAL_SAVED: SavedCanvas[] = [
  {
    id: 'saved-1',
    title: 'PDP Sizing Friction · Top 3 Zones',
    mode: 'single',
    zoneLimit: 3,
    hiddenIds: [],
    selectedZoneId: 'size-guide',
    savedAt: 'Saved · 10:15',
  },
];

export const InteractionsVisibleInteractive: React.FC = () => {
  const [captured, setCaptured] = useState(true);
  const [mode, setMode] = useState<AnalysisMode>('single');
  const [zoneLimit, setZoneLimit] = useState<ZoneLimit>(5);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [selectedZoneId, setSelectedZoneId] = useState<string>('size-guide');
  const [savedCanvases, setSavedCanvases] = useState<SavedCanvas[]>(INITIAL_SAVED);
  const [shareNote, setShareNote] = useState<string>('');

  const activeZones = useMemo(
    () =>
      ZONES.filter((z) => z.priority <= zoneLimit && !hiddenIds.includes(z.id)),
    [zoneLimit, hiddenIds]
  );

  const selectedZone = useMemo(
    () =>
      activeZones.find((z) => z.id === selectedZoneId) ??
      activeZones[0] ??
      ZONES[0],
    [activeZones, selectedZoneId]
  );

  const handleHideZone = (id: string) => {
    setHiddenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleRestoreHidden = () => {
    setHiddenIds([]);
  };

  const handleSaveCanvas = () => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const label =
      mode === 'compare'
        ? `A/B Compare · ${selectedZone.name}`
        : `${selectedZone.name} · Top ${zoneLimit}`;
    const next: SavedCanvas = {
      id: `saved-${Date.now()}`,
      title: label,
      mode,
      zoneLimit,
      hiddenIds: [...hiddenIds],
      selectedZoneId: selectedZone.id,
      savedAt: `Saved · ${hhmm}`,
    };
    setSavedCanvases((prev) => [next, ...prev.slice(0, 3)]);
    setShareNote(`Saved "${label}" to project.`);
  };

  const handleLoadCanvas = (canvas: SavedCanvas) => {
    setCaptured(true);
    setMode(canvas.mode);
    setZoneLimit(canvas.zoneLimit);
    setHiddenIds(canvas.hiddenIds);
    setSelectedZoneId(canvas.selectedZoneId);
    setShareNote(`Loaded saved canvas: ${canvas.title}`);
  };

  const handleCopyShare = () => {
    setShareNote(
      `Project link ready to share (${savedCanvases.length} saved ${
        savedCanvases.length === 1 ? 'canvas' : 'canvases'
      }).`
    );
  };

  const renderZoneOverlay = (variant: 'A' | 'B') => {
    const isB = variant === 'B';
    return (
      <div className="iv-canvas-card">
        <div className="iv-canvas-card__bar">
          <span className="iv-canvas-card__url">
            {isB
              ? 'Variant B · Redesigned Buy Box (104.2K sessions)'
              : mode === 'compare'
              ? 'Variant A · Control PDP (104.5K sessions)'
              : 'Live Page · /product/merino-knit (104.5K sessions)'}
          </span>
          <span className="iv-canvas-card__scroll fx-tabular">
            Avg scroll: {isB ? '74%' : '62%'}
          </span>
        </div>

        <div className="iv-wireframe">
          {activeZones.map((zone) => {
            const perf = isB ? zone.perfB : zone.perfA;
            const clicks = isB ? zone.clickShareB : zone.clickShareA;
            const conv = isB ? zone.convRateB : zone.convRateA;
            const isSelected = selectedZone.id === zone.id;

            return (
              <button
                key={`${variant}-${zone.id}`}
                type="button"
                className={`iv-zone iv-zone--${perf}${
                  isSelected ? ' is-selected' : ''
                }`}
                onClick={() => setSelectedZoneId(zone.id)}
                aria-pressed={isSelected}
              >
                <div className="iv-zone__top">
                  <span className="iv-zone__name">{zone.name}</span>
                  <span className="iv-zone__status">{PERF_LABEL[perf]}</span>
                </div>
                <div className="iv-zone__metrics fx-tabular">
                  <span>{clicks.toFixed(1)}% clicks</span>
                  <span aria-hidden="true">·</span>
                  <span>{conv.toFixed(1)}% conv</span>
                  <span aria-hidden="true">·</span>
                  <span>{isB ? zone.revenueB : zone.revenueA}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      className="iv-studio"
      role="region"
      aria-label="Interactive Interactions and Visible heatmap analysis explorer"
    >
      {/* Top Toolbar: 1-Click Capture + View Mode + Progressive Zone Density */}
      <div className="ap-studio__toolbar">
        <div className="fx-explorer__group">
          <span className="fx-explorer__label">1. Session</span>
          <button
            type="button"
            className="fx-btn-primary"
            onClick={() => {
              setCaptured((prev) => !prev);
              setShareNote('');
            }}
          >
            {captured ? 'Reset to empty start' : 'Find or capture session (1 click)'}
          </button>
        </div>

        <div className="fx-explorer__group">
          <span className="fx-explorer__label">2. View</span>
          <div className="fx-seg" role="tablist" aria-label="Analysis view mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'single'}
              className={`fx-seg__btn${mode === 'single' ? ' is-active' : ''}`}
              onClick={() => {
                setCaptured(true);
                setMode('single');
              }}
            >
              Single page
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'compare'}
              className={`fx-seg__btn${mode === 'compare' ? ' is-active' : ''}`}
              onClick={() => {
                setCaptured(true);
                setMode('compare');
              }}
            >
              A/B compare
            </button>
          </div>
        </div>

        <div className="fx-explorer__group">
          <span className="fx-explorer__label">3. AI-suggested zones</span>
          <div className="fx-seg" role="group" aria-label="Number of suggested zones">
            {([3, 5, 7] as ZoneLimit[]).map((limit) => (
              <button
                key={limit}
                type="button"
                aria-pressed={zoneLimit === limit}
                className={`fx-seg__btn${zoneLimit === limit ? ' is-active' : ''}`}
                onClick={() => {
                  setCaptured(true);
                  setZoneLimit(limit);
                }}
              >
                Top {limit}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!captured ? (
        <div className="iv-empty">
          <h4 className="iv-empty__title">Start from one click—not a blank setup screen</h4>
          <p className="iv-empty__body">
            Previously, users had to hunt across entry points and manually configure page
            states before seeing a single metric. Click below to capture a session and
            automatically overlay AI-suggested zones.
          </p>
          <button
            type="button"
            className="fx-btn-primary"
            onClick={() => setCaptured(true)}
          >
            Find or capture session →
          </button>
        </div>
      ) : (
        <>
          {/* Color Scale Legend & Hidden Zone Control */}
          <div className="iv-legend">
            <div className="iv-legend__scale" aria-label="Performance color scale">
              <span className="iv-scale-item iv-scale-item--good">
                Green · Strong conversion
              </span>
              <span className="iv-scale-item iv-scale-item--watch">
                Yellow · Needs attention
              </span>
              <span className="iv-scale-item iv-scale-item--poor">
                Red · Underperforming
              </span>
            </div>
            <div className="iv-legend__actions">
              {hiddenIds.length > 0 && (
                <button
                  type="button"
                  className="ap-reset-link"
                  onClick={handleRestoreHidden}
                >
                  Restore {hiddenIds.length} hidden{' '}
                  {hiddenIds.length === 1 ? 'zone' : 'zones'}
                </button>
              )}
              <button type="button" className="fx-btn-ghost" onClick={handleSaveCanvas}>
                Save canvas to project
              </button>
              <button type="button" className="fx-btn-primary" onClick={handleCopyShare}>
                Share project
              </button>
            </div>
          </div>

          {/* Main Workspace: Live Page / A/B Canvases + Detail-on-Demand Inspector */}
          <div className="iv-stage">
            <div
              className={`iv-canvases${
                mode === 'compare' ? ' iv-canvases--compare' : ''
              }`}
            >
              {renderZoneOverlay('A')}
              {mode === 'compare' && renderZoneOverlay('B')}
            </div>

            <aside className="iv-inspector" aria-label="Zone detail on demand">
              <div className="iv-inspector__head">
                <span className="iv-inspector__eyebrow">Detail on demand</span>
                <h4 className="iv-inspector__title">{selectedZone.name}</h4>
                <button
                  type="button"
                  className="ap-confirm-btn"
                  onClick={() => handleHideZone(selectedZone.id)}
                  disabled={activeZones.length <= 1}
                >
                  Hide this zone from view
                </button>
              </div>

              <dl className="fx-highlights">
                <div className="fx-highlights__row">
                  <dt>{mode === 'compare' ? 'Variant A clicks' : 'Click share'}</dt>
                  <dd className="fx-tabular">{selectedZone.clickShareA.toFixed(1)}%</dd>
                </div>
                <div className="fx-highlights__row">
                  <dt>{mode === 'compare' ? 'Variant A conversion' : 'Conversion rate'}</dt>
                  <dd className="fx-tabular">{selectedZone.convRateA.toFixed(1)}%</dd>
                </div>
                <div className="fx-highlights__row">
                  <dt>{mode === 'compare' ? 'Variant A revenue' : 'Revenue tied to zone'}</dt>
                  <dd className="fx-tabular">{selectedZone.revenueA}</dd>
                </div>
                {mode === 'compare' && (
                  <>
                    <div className="fx-highlights__row">
                      <dt>Variant B conversion</dt>
                      <dd className="fx-tabular">
                        {selectedZone.convRateB.toFixed(1)}% (
                        {selectedZone.convRateB - selectedZone.convRateA >= 0 ? '+' : ''}
                        {(selectedZone.convRateB - selectedZone.convRateA).toFixed(1)} pts)
                      </dd>
                    </div>
                    <div className="fx-highlights__row">
                      <dt>Variant B revenue</dt>
                      <dd className="fx-tabular">{selectedZone.revenueB}</dd>
                    </div>
                  </>
                )}
              </dl>

              <p className="iv-inspector__insight">
                <strong>{mode === 'compare' ? 'Variant A:' : 'Insight:'}</strong>{' '}
                {selectedZone.insightA}
              </p>

              {mode === 'compare' && (
                <p className="iv-inspector__insight">
                  <strong>Variant B:</strong> {selectedZone.insightB}
                </p>
              )}

              {/* Saved Project Canvases */}
              <div className="iv-saved">
                <span className="iv-inspector__eyebrow">
                  Saved project canvases ({savedCanvases.length})
                </span>
                {shareNote && (
                  <p className="iv-saved__note" role="status">
                    {shareNote}
                  </p>
                )}
                <div className="iv-saved__list">
                  {savedCanvases.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="iv-saved-item"
                      onClick={() => handleLoadCanvas(c)}
                    >
                      <strong>{c.title}</strong>
                      <span>{c.savedAt} · Click to restore</span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
};
