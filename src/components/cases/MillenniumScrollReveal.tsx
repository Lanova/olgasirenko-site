import React, { useEffect, useRef, useState } from 'react';

interface Stage {
  id: string;
  num: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
  targetProgress: number;
}

const STAGES: Stage[] = [
  {
    id: 'sketch',
    num: '01',
    label: 'Whiteboard Sketch',
    caption: 'Early layout framing geography, KPI summary cards, and connected nodes on the first screen.',
    src: '/images/case/millenniumdb/sketch.webp',
    alt: 'Whiteboard marker sketch of the MillenniumDB map-first dashboard and universe overview showing KPI cards, data charts, table, and world map.',
    targetProgress: 0.04,
  },
  {
    id: 'low',
    num: '02',
    label: 'Low-Fi Wireframe',
    caption: 'Structural wireframe locking in map-first hierarchy, health cards, and subscription states.',
    src: '/images/case/millenniumdb/low.webp',
    alt: 'Grayscale low-fidelity wireframes of the MillenniumDB dashboard and universe overview establishing map placement, telemetry cards, and notification areas.',
    targetProgress: 0.5,
  },
  {
    id: 'high',
    num: '03',
    label: 'High-Fi Dashboard',
    caption: 'Map-first production console pairing global IBX nodes with data usage charts, health gauges, and notifications.',
    src: '/images/case/millenniumdb/high.webp',
    alt: 'High-fidelity MillenniumDB console dashboard and universe detail screens showing connected global IBX nodes on a map alongside data cards, health gauges, and subscription notifications.',
    targetProgress: 0.96,
  },
];

const HERO_ANNOTATIONS = [
  {
    num: '1',
    label: 'Data & telemetry cards',
    detail: 'Projects, current billing, storage utilization, and CPU/health gauges paired beside the map.',
    pinX: '18%',
    pinY: '21%',
  },
  {
    num: '2',
    label: 'Notifications & status',
    detail: 'Trial status, active readiness indicators, and cross-service prompts surfaced without menu hunting.',
    pinX: '93%',
    pinY: '31%',
  },
  {
    num: '3',
    label: 'Map-first IBX nodes',
    detail: 'Global data center locations and connected nodes establish where data lives at first glance.',
    pinX: '69%',
    pinY: '84%',
  },
];

const STICKY_TOP_OFFSET = 76;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export const MillenniumScrollReveal: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [manualStage, setManualStage] = useState(2);
  const [activePin, setActivePin] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track || !sticky) return;
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - sticky.offsetHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const p = clamp((STICKY_TOP_OFFSET - rect.top) / scrollable, 0, 1);
      setProgress(p);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  const lowReveal = reducedMotion
    ? manualStage >= 1
      ? 1
      : 0
    : clamp((progress - 0.08) / 0.36, 0, 1);

  const highReveal = reducedMotion
    ? manualStage >= 2
      ? 1
      : 0
    : clamp((progress - 0.52) / 0.38, 0, 1);

  const activeIndex = reducedMotion
    ? manualStage
    : highReveal > 0.5
      ? 2
      : lowReveal > 0.5
        ? 1
        : 0;

  const lowTopPct = (1 - lowReveal) * 100;
  const highTopPct = (1 - highReveal) * 100;

  const jumpToStage = (idx: number) => {
    if (reducedMotion) {
      setManualStage(idx);
      return;
    }
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return;
    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(0, track.offsetHeight - sticky.offsetHeight);
    const targetY = trackTop - STICKY_TOP_OFFSET + scrollable * STAGES[idx].targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section className="mdb-reveal" aria-label="Map-first dashboard evolution from sketch to high-fidelity UI">
      <div
        ref={trackRef}
        className={`mdb-reveal-track${reducedMotion ? ' mdb-reveal-track--static' : ''}`}
      >
        <div ref={stickyRef} className="mdb-reveal-sticky">
          <div className="mdb-reveal-top">
            <div className="mdb-reveal-toolbar" role="tablist" aria-label="Design fidelity stages">
              {STAGES.map((stage, idx) => (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  className={`mdb-reveal-tab${activeIndex === idx ? ' is-active' : ''}`}
                  onClick={() => jumpToStage(idx)}
                >
                  <span className="mdb-reveal-tab__num">{stage.num}</span>
                  <span>{stage.label}</span>
                </button>
              ))}
            </div>

            {!reducedMotion && (
              <span className="mdb-reveal-hint" aria-live="polite">
                {activeIndex < 2 ? 'Scroll to peel next layer ↓' : '03 · Map-first production console'}
              </span>
            )}
          </div>

          <div className="mdb-reveal-viewport">
            <img
              src={STAGES[0].src}
              alt={STAGES[0].alt}
              className="mdb-reveal-layer mdb-reveal-layer--base"
              referrerPolicy="no-referrer"
            />

            <div
              className="mdb-reveal-layer mdb-reveal-layer--overlay"
              style={{
                clipPath: `inset(${lowTopPct}% 0 0 0)`,
                WebkitClipPath: `inset(${lowTopPct}% 0 0 0)`,
              }}
              aria-hidden={lowReveal === 0}
            >
              <img
                src={STAGES[1].src}
                alt={STAGES[1].alt}
                className="mdb-reveal-img"
                referrerPolicy="no-referrer"
              />
            </div>

            {!reducedMotion && lowReveal > 0.01 && lowReveal < 0.99 && (
              <div
                className="mdb-reveal-seam"
                style={{ top: `${lowTopPct}%` }}
                aria-hidden="true"
              />
            )}

            <div
              className="mdb-reveal-layer mdb-reveal-layer--overlay"
              style={{
                clipPath: `inset(${highTopPct}% 0 0 0)`,
                WebkitClipPath: `inset(${highTopPct}% 0 0 0)`,
              }}
              aria-hidden={highReveal === 0}
            >
              <img
                src={STAGES[2].src}
                alt={STAGES[2].alt}
                className="mdb-reveal-img"
                referrerPolicy="no-referrer"
              />
            </div>

            {!reducedMotion && highReveal > 0.01 && highReveal < 0.99 && (
              <div
                className="mdb-reveal-seam mdb-reveal-seam--accent"
                style={{ top: `${highTopPct}%` }}
                aria-hidden="true"
              />
            )}

            {/* Correlated zone pins linked to 1–3 notes directly beneath */}
            <div className="mdb-reveal-pins" aria-hidden="true">
              {HERO_ANNOTATIONS.map((note) => (
                <button
                  key={note.num}
                  type="button"
                  tabIndex={-1}
                  className={`mdb-reveal-pin${activePin === note.num ? ' is-active' : ''}`}
                  style={{ left: note.pinX, top: note.pinY }}
                  onMouseEnter={() => setActivePin(note.num)}
                  onMouseLeave={() => setActivePin(null)}
                  onClick={() => setActivePin((prev) => (prev === note.num ? null : note.num))}
                >
                  {note.num}
                </button>
              ))}
            </div>
          </div>

          {/* 1–3 correlated callouts attached right under the dashboard */}
          <dl className="mdb-hero-notes">
            {HERO_ANNOTATIONS.map((note) => (
              <div
                key={note.num}
                className={`mdb-hero-note${activePin === note.num ? ' is-active' : ''}`}
                onMouseEnter={() => setActivePin(note.num)}
                onMouseLeave={() => setActivePin(null)}
              >
                <dt>
                  <span className="mdb-hero-note__num">{note.num}</span>
                  {note.label}
                </dt>
                <dd>{note.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
