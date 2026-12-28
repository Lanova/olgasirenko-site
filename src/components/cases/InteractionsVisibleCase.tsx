import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CaseStudyEntry } from '../../data/work';
import { InteractionsVisibleInteractive } from './InteractionsVisibleInteractive';

interface InteractionsVisibleCaseProps {
  entry: CaseStudyEntry;
}

interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
}

const USER_QUOTES = [
  {
    quote:
      '“Getting the right page in the right state for my analysis takes a lot of work or expertise.”',
    theme: 'High setup barrier',
  },
  {
    quote: '“Where to start? Too many entry points, so much to set up.”',
    theme: 'Entry-point confusion',
  },
  {
    quote: '“It’s a powerful but very overwhelming tool.”',
    theme: 'Cognitive overload',
  },
  {
    quote: '“I need a fast way to understand where my site is underperforming.”',
    theme: 'Slow time to insight',
  },
  {
    quote:
      '“After all of the hard work, I want to be able to return to the project or share my findings.”',
    theme: 'Ephemeral views',
  },
];

const REFRAME_SHIFTS = [
  {
    index: '01',
    title: 'Start from suggestions, not an empty state',
    body: 'AI-suggested zones give every user meaningful click, scroll, and revenue signals on the page from the very first click.',
  },
  {
    index: '02',
    title: 'One step at a time',
    body: 'Progressive disclosure keeps people focused on the current task instead of confronting them with every expert control at once.',
  },
  {
    index: '03',
    title: 'Finish with something to keep',
    body: 'Analysis ends in a saved, multi-canvas shareable project with preserved state—not a temporary view that disappears.',
  },
];

const KEY_DECISIONS = [
  {
    decision: 'Starting an analysis',
    choice: 'One click to find or capture a session',
    rationale:
      'Getting a page into the right state used to require real platform expertise. Collapsing entry points into one action that finds an existing session or captures a new one removed the biggest barrier to getting started.',
  },
  {
    decision: 'Serving beginners & experts',
    choice: 'Suggestions for beginners, control for experts',
    rationale:
      'AI-suggested zones give beginners immediate clarity, while power users can control how many zones appear, hide distracting overlays, tune zones to their needs, or drill down through navigation. Same screen works for both at the cost of optional expert controls.',
  },
  {
    decision: 'Visualizing dense page metrics',
    choice: 'Familiar colors, detail on demand',
    rationale:
      'To answer “where is my site underperforming?” at a glance, used a familiar green, yellow, and red performance scale and kept deeper numbers tucked behind element interaction—preserving page legibility while trading always-visible numbers for hover/click depth.',
  },
  {
    decision: 'Decision-making workflows',
    choice: 'A/B comparison built in',
    rationale:
      'Teams needed to make product decisions by comparing variants, not just inspecting isolated pages—so side-by-side comparison of different datasets became a first-class workflow.',
  },
  {
    decision: 'Collaboration & reuse',
    choice: 'Projects you can return to and share',
    rationale:
      'Users can save multiple canvases into one project, pick the exact state to keep, and share it with colleagues so hard-won analysis outlives a single session.',
  },
  {
    decision: 'Design process discipline',
    choice: 'Structure before visuals',
    rationale:
      'Defined the full user flow—including choices and edge cases—before touching visual polish, aligned stakeholders early with wireframes, and documented discarded directions so the team never circled back to closed debates.',
  },
];

const OUTCOME_CARDS = [
  {
    title: 'Faster to start',
    body: 'One click to find an existing session or capture a fresh one removed the steep setup wall that kept casual users out.',
  },
  {
    title: 'Less overwhelming',
    body: 'Progressive disclosure presents one step at a time, starting immediately from AI-suggested zones instead of a blank screen.',
  },
  {
    title: 'Readable at a glance',
    body: 'A familiar green, yellow, and red performance scale highlights underperforming page regions immediately, with deep telemetry on demand.',
  },
  {
    title: 'Decisions, not just views',
    body: 'Side-by-side A/B comparison plus multi-canvas saved and shareable projects turned exploration into team action.',
  },
];

export const InteractionsVisibleCase: React.FC<InteractionsVisibleCaseProps> = ({
  entry,
}) => {
  const { item, group } = entry;
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [entryCompare, setEntryCompare] = useState<'split' | 'before' | 'after'>('split');

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const openImage = (src: string, alt: string, caption: string) => {
    setLightbox({ src, alt, caption });
  };

  return (
    <div className="case-wip fx-case">
      {/* =====================================================================
          PRESERVED HEADER, HERO VISUAL & EXECUTIVE OVERVIEW (UNCHANGED)
         ===================================================================== */}
      <header className="case-page__header case-page__header--full">
        <span className="work-group__role">
          {group.company} · {group.role}
          {item.locked ? ' · Confidential' : ''}
        </span>
        <h1 id="case-page-title" className="case-page__title">
          {item.title}
        </h1>
        <p className="case-page__dek case-page__dek--full">{item.summary}</p>
        <div className="case-card__pills" aria-label="Case study highlights">
          {item.highlights.map((highlight) => (
            <span key={highlight} className="case-card__pill">
              {highlight}
            </span>
          ))}
        </div>
      </header>

      {/* Real Product Visual Showcase */}
      {item.image && (
        <figure className="case-wip__hero">
          <button
            type="button"
            className={`case-wip__hero-btn${
              item.image.transparentBg ? ' case-wip__hero-btn--studio' : ''
            }`}
            onClick={() =>
              openImage(item.image!.src, item.image!.alt, item.image!.alt)
            }
            aria-label={`Inspect full resolution view of ${item.title}`}
          >
            <img
              src={item.image.src}
              alt={item.image.alt}
              className="case-wip__hero-img"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            {item.image.alt} (Click to inspect full resolution.)
          </figcaption>
        </figure>
      )}

      {/* Structured Executive Overview — Preserved Exactly */}
      {item.brief && (
        <section className="case-wip__brief" aria-labelledby="case-overview-heading">
          <h2 id="case-overview-heading" className="mdb-section-title">
            Executive overview
          </h2>
          <dl className="mdb-brief">
            <div className="mdb-brief__row">
              <dt>Role</dt>
              <dd>{item.brief.role}</dd>
            </div>
            <div className="mdb-brief__row">
              <dt>Challenge</dt>
              <dd>{item.brief.challenge}</dd>
            </div>
            <div className="mdb-brief__row">
              <dt>Approach</dt>
              <dd>{item.brief.approach}</dd>
            </div>
            <div className="mdb-brief__row">
              <dt>Impact</dt>
              <dd>{item.brief.impact}</dd>
            </div>
          </dl>
        </section>
      )}

      {/* =====================================================================
          FULL CASE STUDY NARRATIVE + CROPPED PRODUCT & PROCESS ARTIFACTS
         ===================================================================== */}

      {/* 1. The Problem */}
      <section className="mdb-section fx-section" aria-labelledby="iv-problem-heading">
        <div className="fx-section-head">
          <p className="fx-kicker">
            Quantum Metric · Interactions and Visible: heatmaps and page analytics · 2024
          </p>
          <h2 id="iv-problem-heading" className="mdb-section-title">
            A powerful tool people could actually start
          </h2>
          <p className="mdb-body">
            Quantum Metric’s <strong>Interactions</strong> tool shows how people engage
            with every element on a page—clicks, taps, scroll depth, and heatmaps—and ties
            that engagement directly to business outcomes like conversion and revenue
            across Web, iOS, and Android. <strong>Visible</strong> brings the exact same
            analytics into a browser extension overlaid directly on a customer’s live
            site.
          </p>
          <p className="mdb-body">
            The underlying analytical capability was strong; getting to it was not. A tool
            customers find too overwhelming to start is one they stop paying attention
            to—and our audience was split between beginners who needed a clear way in and
            power users who wanted to fine-tune every zone.
          </p>
        </div>

        {/* Voice of Customer Quotes */}
        <div className="fx-silos" aria-label="What users told us in research">
          <div className="fx-silos__head">
            <span className="fx-silos__eyebrow">What we heard in research</span>
            <span className="fx-silos__note">
              Five recurring friction points across beginners and power users
            </span>
          </div>
          <div className="iv-quotes-grid">
            {USER_QUOTES.map((q) => (
              <blockquote key={q.theme} className="iv-quote-card">
                <span className="iv-quote-card__theme">{q.theme}</span>
                <p className="iv-quote-card__text">{q.quote}</p>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Before & After: Removing the Steep Setup Wall */}
        <div className="apd-card apd-ba">
          <div className="apd-card__head apd-card__head--split">
            <div>
              <span className="apd-eyebrow">Before → After · Starting an analysis</span>
              <h3 className="apd-card__title">
                From multi-entry URL matching &amp; dense panels to one-click Find or
                Capture
              </h3>
            </div>
            <div className="fx-seg" role="tablist" aria-label="Compare starting experience">
              <button
                type="button"
                role="tab"
                aria-selected={entryCompare === 'split'}
                className={`fx-seg__btn${entryCompare === 'split' ? ' is-active' : ''}`}
                onClick={() => setEntryCompare('split')}
              >
                Side by side
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={entryCompare === 'before'}
                className={`fx-seg__btn${entryCompare === 'before' ? ' is-active' : ''}`}
                onClick={() => setEntryCompare('before')}
              >
                Inspect Before
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={entryCompare === 'after'}
                className={`fx-seg__btn${entryCompare === 'after' ? ' is-active' : ''}`}
                onClick={() => setEntryCompare('after')}
              >
                Inspect After
              </button>
            </div>
          </div>

          <div className={`apd-ba__grid${entryCompare !== 'split' ? ' is-single' : ''}`}>
            {(entryCompare === 'split' || entryCompare === 'before') && (
              <div className="apd-ba__pane apd-ba__pane--before">
                <div className="apd-ba__pane-head">
                  <span className="apd-ba__badge apd-ba__badge--before">Before</span>
                  <span className="apd-ba__pane-label">Legacy Interactions entry</span>
                  <button
                    type="button"
                    className="apd-ba__zoom"
                    onClick={() =>
                      openImage(
                        '/images/case/interactions-visible/05-before-legacy-entry.webp',
                        'Before: Legacy Interactions interface with Exact URL Match dropdown, separate Attention/Clicks/Heatmaps tabs, Browser filters, and a dense Metrics checklist exposed all at once.',
                        'Before — Legacy Interactions: users had to configure URL match rules, segments, browsers, and metrics across competing entry points before seeing their page.'
                      )
                    }
                  >
                    Zoom ↗
                  </button>
                </div>
                <button
                  type="button"
                  className="apd-ba__shot"
                  onClick={() =>
                    openImage(
                      '/images/case/interactions-visible/05-before-legacy-entry.webp',
                      'Before: Legacy Interactions interface with Exact URL Match dropdown, separate Attention/Clicks/Heatmaps tabs, Browser filters, and a dense Metrics checklist exposed all at once.',
                      'Before — Legacy Interactions: users had to configure URL match rules, segments, browsers, and metrics across competing entry points before seeing their page.'
                    )
                  }
                  aria-label="Zoom Legacy Interactions entry screen"
                >
                  <img
                    src="/images/case/interactions-visible/05-before-legacy-entry.webp"
                    alt="Before: Legacy Interactions screen showing dense URL matching dropdown, Browser panel, and Metrics checkboxes."
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <div className="apd-ba__notes">
                  <strong className="apd-ba__notes-title">
                    Too many entry points and manual setup upfront
                  </strong>
                  <ul className="apd-ba__list">
                    <li>Required Exact URL Match rules and segment setup just to load a page.</li>
                    <li>Exposed Browser filters, Metrics checkboxes, and 4 top-level modes simultaneously.</li>
                    <li>Getting a dynamic page into the right state demanded platform expertise.</li>
                  </ul>
                </div>
              </div>
            )}

            {(entryCompare === 'split' || entryCompare === 'after') && (
              <div className="apd-ba__pane apd-ba__pane--after">
                <div className="apd-ba__pane-head">
                  <span className="apd-ba__badge apd-ba__badge--after">After</span>
                  <span className="apd-ba__pane-label">One-click Find or Capture</span>
                  <button
                    type="button"
                    className="apd-ba__zoom"
                    onClick={() =>
                      openImage(
                        '/images/case/interactions-visible/06-after-one-click-capture.webp',
                        'After: Unified Choose Method modal offering two clear paths—Capturing live across desktop/mobile or Searching an existing replay—overlaid on the redesigned studio.',
                        'After — One-click Find or Capture: one clean prompt lets users either capture a live desktop/mobile state or find an existing replay backdrop.'
                      )
                    }
                  >
                    Zoom ↗
                  </button>
                </div>
                <button
                  type="button"
                  className="apd-ba__shot"
                  onClick={() =>
                    openImage(
                      '/images/case/interactions-visible/06-after-one-click-capture.webp',
                      'After: Unified Choose Method modal offering two clear paths—Capturing live across desktop/mobile or Searching an existing replay—overlaid on the redesigned studio.',
                      'After — One-click Find or Capture: one clean prompt lets users either capture a live desktop/mobile state or find an existing replay backdrop.'
                    )
                  }
                  aria-label="Zoom redesigned One-click Find or Capture modal"
                >
                  <img
                    src="/images/case/interactions-visible/06-after-one-click-capture.webp"
                    alt="After: Choose Method dialog with Capturing and Searching options plus live mobile session recording."
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <div className="apd-ba__notes">
                  <strong className="apd-ba__notes-title">
                    One clear action to capture live or find an existing session
                  </strong>
                  <ul className="apd-ba__list">
                    <li>Single “Choose Method” prompt separates Capturing vs. Searching cleanly.</li>
                    <li>Works identically across desktop web and native mobile app sessions.</li>
                    <li>Eliminates dead-end URL configuration before analysis even begins.</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. The Reframe & 3-Tier Progressive Disclosure */}
      <section className="mdb-section fx-section" aria-labelledby="iv-reframe-heading">
        <div className="fx-section-head">
          <h2 id="iv-reframe-heading" className="mdb-section-title">
            The reframe: first answer fast, depth on demand
          </h2>
          <p className="mdb-body">
            Before designing anything, I stepped back to examine why the redesign was
            needed and what pain users actually felt. The problem wasn’t missing features.
            It was that analysis started from an empty, expert-only setup screen.
          </p>
          <p className="mdb-body">
            So I reframed the job from <em>“add more analysis power”</em> to{' '}
            <strong>
              “get every user to a useful first answer fast, then let them go as deep as
              they want.”
            </strong>
          </p>
        </div>

        {/* 3-Step Reframe Progression */}
        <div
          className="fx-reframe-diagram"
          aria-label="Reframe progression for Interactions and Visible"
        >
          <div className="fx-reframe-step">
            <span className="fx-reframe-step__label">01 · Legacy experience</span>
            <h3 className="fx-reframe-step__title">Empty, expert-only setup</h3>
            <p className="fx-reframe-step__body">
              Too many entry points and manual page-state setup forced users to do heavy
              work before seeing their first insight.
            </p>
          </div>

          <div className="fx-reframe-arrow" aria-hidden="true">
            →
          </div>

          <div className="fx-reframe-step">
            <span className="fx-reframe-step__label">02 · Split audience</span>
            <h3 className="fx-reframe-step__title">Beginners vs. power users</h3>
            <p className="fx-reframe-step__body">
              New analysts felt overwhelmed immediately, while experienced analysts refused
              black-box defaults they couldn’t tune or override.
            </p>
          </div>

          <div className="fx-reframe-arrow" aria-hidden="true">
            →
          </div>

          <div className="fx-reframe-step is-solution">
            <span className="fx-reframe-step__label">03 · Reframed direction</span>
            <h3 className="fx-reframe-step__title">
              AI-suggested zones + progressive disclosure
            </h3>
            <p className="fx-reframe-step__body">
              Start in one click from AI-suggested zones, reveal controls one step at a
              time, and end in a saved, shareable project.
            </p>
          </div>
        </div>

        {/* Three Core Shifts */}
        <div className="fx-shifts">
          {REFRAME_SHIFTS.map((shift) => (
            <div key={shift.index} className="fx-shift-card">
              <span className="fx-shift-card__num fx-tabular">{shift.index}</span>
              <h3 className="fx-shift-card__title">{shift.title}</h3>
              <p className="fx-shift-card__body">{shift.body}</p>
            </div>
          ))}
        </div>

        {/* 3-Tier Progressive Disclosure UI Artifacts */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">
            Progressive disclosure: three levels matched to user confidence
          </h3>
          <p className="mdb-body">
            Instead of dumping every zone, metric, and selector control onto the first
            screen, the left panel opens progressively—from safe one-click visualization
            toggles to custom zone editing and AI-generated zone suggestions.
          </p>

          <div className="iv-three-grid">
            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/07-progressive-level1.webp',
                    'Level 1 Progressive Disclosure: No risk, select a visualization—Zones, Scroll Depth, or Heatmaps.',
                    'Level 1 (Start with zero risk): clean three-toggle layer picker for Zones, Scroll Depth, and Heatmaps.'
                  )
                }
                aria-label="Inspect Level 1 progressive disclosure card"
              >
                <img
                  src="/images/case/interactions-visible/07-progressive-level1.webp"
                  alt="Level 1 progressive disclosure showing Zones, Scroll Depth, and Heatmaps checkboxes."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Level 1:</strong> zero-risk entry—toggle Zones, Scroll Depth, or
                Heatmaps in one click.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/08-progressive-level2.webp',
                    'Level 2 Progressive Disclosure: You know what you need—add personal customization by naming zones, switching metrics, and hiding unnecessary details.',
                    'Level 2 (Customize what you need): expand Zones to switch metrics, rename regions, hide distractions, or open Table view.'
                  )
                }
                aria-label="Inspect Level 2 progressive disclosure card"
              >
                <img
                  src="/images/case/interactions-visible/08-progressive-level2.webp"
                  alt="Level 2 progressive disclosure showing Zones (5), Metric selector, and Zone list with View in Table."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Level 2:</strong> switch metrics, name zones, hide noise, or pivot
                to Table view.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/09-progressive-level3.webp',
                    'Level 3 Progressive Disclosure: You know how—set up custom zones or start from AI-generated Suggested top-clicked zones.',
                    'Level 3 (Expert control + AI suggestions): choose how many top-clicked suggested zones to display (5/50) or build custom zones.'
                  )
                }
                aria-label="Inspect Level 3 progressive disclosure card"
              >
                <img
                  src="/images/case/interactions-visible/09-progressive-level3.webp"
                  alt="Level 3 progressive disclosure showing Saved vs Suggested tabs, View Top Clicked selector, and Generated Zone suggestions."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Level 3:</strong> control top-clicked zone density or build custom
                zones from AI suggestions.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Interactive Prototype Explorer */}
      <section className="mdb-section fx-section" aria-labelledby="iv-interactive-heading">
        <div className="fx-section-head">
          <h2 id="iv-interactive-heading" className="mdb-section-title">
            Try the progressive heatmap &amp; A/B comparison workflow
          </h2>
          <p className="mdb-body">
            Explore how one click brings up <strong>AI-suggested zones</strong> on a live
            product page: adjust zone density, hide overlays that get in the way, inspect
            revenue and conversion detail on demand, switch to{' '}
            <strong>A/B compare</strong>, and save multiple canvases to a shareable
            project.
          </p>
        </div>

        <InteractionsVisibleInteractive />
      </section>

      {/* 4. Key Decisions & Trade-Offs + Real UI Screens */}
      <section className="mdb-section fx-section" aria-labelledby="iv-decisions-heading">
        <div className="fx-section-head">
          <h2 id="iv-decisions-heading" className="mdb-section-title">
            Key decisions &amp; trade-offs
          </h2>
          <p className="mdb-body">
            Every decision paired a specific research pain point with a deliberate
            progressive-disclosure pattern—keeping the first screen welcoming without
            taking away the precision power users relied on.
          </p>
        </div>

        {/* Decision Visuals Pair 1: AI-Suggested Zones + Hide/Tune */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">
            Suggestions for beginners, fine-grained control for experts
          </h3>
          <div className="fx-gallery fx-gallery--two">
            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/10-suggested-zones-panel.webp',
                    'Creating & Editing Zones screen starting from AI-generated Suggested top-clicked zones overlaid with color-coded click metrics across live hotel cards.',
                    'Start from AI suggestions, not an empty state: users pick how many top-clicked zones to display and add them to the canvas in one click.'
                  )
                }
                aria-label="Inspect AI-suggested zones creation panel"
              >
                <img
                  src="/images/case/interactions-visible/10-suggested-zones-panel.webp"
                  alt="Creating and Editing Zones panel with Suggested top-clicked zones overlaid on a live page."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>AI-suggested zones:</strong> start from ranked click suggestions
                instead of drawing regions from scratch.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/11-zones-hide-and-tune.webp',
                    'Saved zones panel with Hide All Zones control, Added status indicators, and inline zone selection for fine-tuning overlays.',
                    'Full expert control: hide distracting zones in one click, manage Saved vs. Suggested lists, and tune selectors precisely.'
                  )
                }
                aria-label="Inspect Saved zones hiding and tuning interface"
              >
                <img
                  src="/images/case/interactions-visible/11-zones-hide-and-tune.webp"
                  alt="Saved zones view showing Hide All Zones button and per-zone visibility and editing controls."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Hide &amp; tune controls:</strong> toggle noisy overlays out of
                the way or drill down into specific selectors.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Decision Visuals Pair 2: Familiar Color Scale + Impression Confidence + Detail on Demand */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">
            Familiar green/yellow/red scale, impression confidence &amp; detail on demand
          </h3>
          <div className="fx-gallery fx-gallery--two">
            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/12-impression-confidence.webp',
                    'Green, yellow, and red performance zones overlaid on a page alongside the floating Impression Confidence histogram (Low, Medium, High — 60% of sessions across 1200px to 1680px desktop width).',
                    'Instant scannability + statistical trust: familiar green/yellow/red zones paired with the Impression Confidence width distribution histogram.'
                  )
                }
                aria-label="Inspect Impression Confidence histogram and color-coded zones"
              >
                <img
                  src="/images/case/interactions-visible/12-impression-confidence.webp"
                  alt="Green, yellow, and red click zones paired with the floating Impression Confidence viewport-width histogram."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Impression Confidence:</strong> green/yellow/red zone scale paired
                with a viewport-width histogram showing how representative the sample is.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/13-scroll-depth-hover.webp',
                    'Overlays drawer showing High Data Confidence tooltip on hover (1480px width, 60% of sessions) alongside 96% green, 71% yellow, and 54% red scroll-depth markers on the page.',
                    'Detail on demand: deeper data-confidence numbers appear only on hover while 96% / 71% / 54% scroll markers keep the page readable at a glance.'
                  )
                }
                aria-label="Inspect Scroll Depth markers and hover confidence tooltip"
              >
                <img
                  src="/images/case/interactions-visible/13-scroll-depth-hover.webp"
                  alt="Overlays panel showing High Data Confidence hover tooltip and 96%, 71%, and 54% scroll depth badges."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Detail on demand:</strong> hover tooltips surface viewport
                confidence ranges without cluttering scroll-depth benchmarks.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Decision Visuals Pair 3: A/B Comparison + Saved & Shareable Projects */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">
            Built-in A/B comparison &amp; shareable multi-canvas projects
          </h3>

          <figure className="fx-figure fx-figure--featured">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/interactions-visible/14-ab-comparison.webp',
                  'Side-by-side A/B comparison comparing Variant A (4.2K sessions, 40K hits) against Variant B (3.3K sessions, 22K hits) with synchronized heatmap dots, zone click counts, and replay timelines.',
                  'Side-by-side A/B comparison: teams evaluate click density and zone performance across two segments or layout variants simultaneously.'
                )
              }
              aria-label="Inspect side-by-side A/B comparison screen"
            >
              <img
                src="/images/case/interactions-visible/14-ab-comparison.webp"
                alt="Side-by-side A/B heatmap and zone comparison showing Variant A and Variant B with synchronized timelines."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              <strong>A/B comparison built in:</strong> inspect two segments or design
              variants side by side with synchronized zones, heatmaps, and session counts.
              Click to zoom.
            </figcaption>
          </figure>

          <div className="fx-gallery fx-gallery--two">
            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/15-project-management-flow.webp',
                    'Project management user flows covering Ellipses menu open, Project Favorited, Edit Name and description, Duplicate to new copied project, and Delete Project confirmation.',
                    'Multi-canvas project lifecycle: save exact page states, favorite key analyses, duplicate variations, and manage projects cleanly.'
                  )
                }
                aria-label="Inspect Project management flow board"
              >
                <img
                  src="/images/case/interactions-visible/15-project-management-flow.webp"
                  alt="Project management flows showing Favorited projects, Edit Name and Description, Duplicate, and Delete states."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Projects you can return to:</strong> favorite, rename, duplicate,
                and preserve multiple canvases inside one project.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/16-share-project-modal.webp',
                    'Share modal allowing analysts to share a saved Interactions project with Users and Teams using Viewer, Editor, or Owner permissions and one-click Copy Link.',
                    'Shareable findings: role-based Viewer / Editor / Owner sharing and direct link copying so analysis drives team decisions.'
                  )
                }
                aria-label="Inspect Share project permissions modal"
              >
                <img
                  src="/images/case/interactions-visible/16-share-project-modal.webp"
                  alt="Share modal with Users and Teams list, Viewer, Editor, and Owner permission controls, and Copy Link button."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Share with colleagues:</strong> Viewer / Editor / Owner access
                controls plus one-click link sharing.
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="vh-table-wrap">
          <table className="vh-table">
            <thead>
              <tr>
                <th>Decision</th>
                <th>What I chose</th>
                <th>Trade-off &amp; rationale</th>
              </tr>
            </thead>
            <tbody>
              {KEY_DECISIONS.map((row) => (
                <tr key={row.decision}>
                  <td>
                    <strong>{row.decision}</strong>
                  </td>
                  <td>{row.choice}</td>
                  <td>{row.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Structure Before Visuals, Component Architecture & Mentoring */}
      <section className="mdb-section fx-section" aria-labelledby="iv-leverage-heading">
        <div className="fx-section-head">
          <h2 id="iv-leverage-heading" className="mdb-section-title">
            Structure before visuals, component architecture &amp; mentoring
          </h2>
          <p className="mdb-body">
            Before touching high-fidelity polish, I mapped every user path, decision
            branch, and ad-hoc grouping edge case in sketches and low-fidelity wireframes—
            aligning product and engineering early while building a shared Figma component
            system alongside a junior product designer I mentored end to end.
          </p>
        </div>

        {/* Ideation: Wireframes & Hand Sketches */}
        <div className="fx-gallery fx-gallery--two">
          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/interactions-visible/01-ideation-wireframes.webp',
                  'Early low-fidelity wireframe exploration frames (148819 through 148823) annotated with architectural trade-offs and discarded segment-handling directions.',
                  'Structure before visuals: low-fidelity wireframe flows documenting entry paths, segment trade-offs, and discarded directions early.'
                )
              }
              aria-label="Inspect low-fidelity wireframe ideation board"
            >
              <img
                src="/images/case/interactions-visible/01-ideation-wireframes.webp"
                alt="Low-fidelity wireframes and annotated architectural trade-offs exploring page capture and segment behavior."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              <strong>Low-fidelity wireframes:</strong> mapped task flows and documented
              discarded directions so stakeholders stayed aligned.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/interactions-visible/02-ideation-sketches.webp',
                  'Hand-drawn UX sketches comparing ways to simplify viewing a page and adding a page from templates or replay timelines without extra steps.',
                  'Early sketches: removing redundant steps from “view a page” and “adding a page” before moving into Figma.'
                )
              }
              aria-label="Inspect hand-drawn ideation sketches"
            >
              <img
                src="/images/case/interactions-visible/02-ideation-sketches.webp"
                alt="Hand-drawn sketches simplifying how users view a page and add a new page to an Interactions project."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              <strong>Early sketches:</strong> stripping steps out of viewing and adding
              pages before investing in visual design.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/interactions-visible/03-collab-figma-flows.webp',
                  'Figma file structure showing Flows & Components, Creating Zones, Suggested Zones, Ready for Dev sections, and collaborative comment threads across collapsed and open panel states.',
                  'Component-first handoff & async collaboration: organized Flows & Components library with active design/engineering review threads.'
                )
              }
              aria-label="Inspect Figma component library and collaboration board"
            >
              <img
                src="/images/case/interactions-visible/03-collab-figma-flows.webp"
                alt="Figma file showing Flows and Components library alongside Collapsed Panel and Open Panel review comment threads."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              <strong>Component-first Figma architecture:</strong> reusable component
              library and collaborative review threads across panel states.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/interactions-visible/04-collab-adhoc-grouping.webp',
                  'Edge-case state map for Ad-hoc Grouping covering creating ad-hoc groups, deleting selectors from groups, editing admin groups ad-hoc, and redefining groups.',
                  'Edge-case coverage: complete state matrix for creating, editing, deleting, and redefining ad-hoc selector groups.'
                )
              }
              aria-label="Inspect Ad-hoc Grouping edge-case flow matrix"
            >
              <img
                src="/images/case/interactions-visible/04-collab-adhoc-grouping.webp"
                alt="Detailed flow matrix mapping Ad-hoc Groups, Deleting Selectors, Editing Admin Groups, and Redefining Ad-hoc Groups."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              <strong>Edge-case mapping:</strong> documenting ad-hoc grouping, admin
              overrides, and selector deletion flows before dev handoff.
            </figcaption>
          </figure>
        </div>

        <div className="fx-collab-grid">
          <div className="fx-collab-card">
            <h3 className="fx-collab-card__title">
              Mentoring a junior product designer end to end
            </h3>
            <p className="fx-collab-card__body">
              I mentored a junior product designer throughout the redesign—partnering
              closely on user-flow mapping, edge-case coverage, wireframe critiques, and
              component specifications so they built real ownership over complex
              enterprise analytics workflows while maintaining high visual consistency.
            </p>
          </div>
          <div className="fx-collab-card">
            <h3 className="fx-collab-card__title">
              Component-first patterns that carried into Felix AI
            </h3>
            <p className="fx-collab-card__body">
              I built the redesign component-first, investing in a shared component
              library so overlays, zone controls, and inspection drawers stayed reusable
              as the suite expanded. The core interaction pattern pioneered here—
              <strong>start from the system’s suggestions, let experts override</strong>
              —became a foundational principle I applied again when architecting the{' '}
              <strong>Felix AI</strong> digital analyst.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Shipped Outcome + Production Screens */}
      <section className="mdb-section fx-section" aria-labelledby="iv-outcome-heading">
        <div className="fx-section-head">
          <h2 id="iv-outcome-heading" className="mdb-section-title">
            Shipped outcome
          </h2>
          <p className="mdb-body">
            The redesign shipped as an MVP—not every polish detail from the ideal vision
            landed in the initial release, but the core progressive workflow reached live
            enterprise storefronts across Web, iOS, Android, and Visible.
          </p>
        </div>

        <div className="fx-principles-grid">
          {OUTCOME_CARDS.map((card) => (
            <div key={card.title} className="fx-principle-card">
              <h3 className="fx-principle-card__title">{card.title}</h3>
              <p className="fx-principle-card__body">{card.body}</p>
            </div>
          ))}
        </div>

        {/* Real Shipped Production Screens */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">In production across Interactions &amp; Visible</h3>

          <figure className="fx-figure fx-figure--featured">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/interactions-visible/18-shipped-heatmaps-studio.webp',
                  'Shipped Interactions studio showing Play update WK 1 with Zones (41), Scroll Depth, Heatmaps size and density controls, 104.54K sessions, and live heatmap hotspots overlaid on a retail storefront.',
                  'Shipped Interactions Studio: unified Zones, Scroll Depth, and Heatmaps controls with opacity, zoom, and replay bookmarks across 104.54K sessions.'
                )
              }
              aria-label="Inspect shipped Interactions Heatmaps studio screen"
            >
              <img
                src="/images/case/interactions-visible/18-shipped-heatmaps-studio.webp"
                alt="Shipped Interactions Heatmaps studio displaying Zones, Scroll Depth, Heatmaps density slider, and storefront click hotspots."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              <strong>Shipped Interactions studio:</strong> progressive Zones, Scroll
              Depth, and Heatmaps sidebar with live density controls, opacity slider, and
              timeline bookmarks. Click to zoom.
            </figcaption>
          </figure>

          <div className="fx-gallery fx-gallery--two">
            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/17-shipped-visible-overlay.webp',
                    'Shipped Visible browser extension overlaying click percentages (4.08%, 1.46%, 0.62%) and scroll-reach line directly on a live customer storefront.',
                    'Shipped Visible extension: same element click shares and scroll-depth benchmarks overlaid directly on a customer’s live site.'
                  )
                }
                aria-label="Inspect shipped Visible browser overlay screen"
              >
                <img
                  src="/images/case/interactions-visible/17-shipped-visible-overlay.webp"
                  alt="Shipped Visible browser overlay displaying click percentage badges and scroll threshold line on a live storefront."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Visible live overlay:</strong> element click shares and scroll
                reach rendered directly on the customer’s live website.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/19-shipped-bookmark-state.webp',
                    'Shipped timeline bookmark popover letting analysts name and save a specific dynamic page state at timestamp 00:08:36.',
                    'Saved dynamic states: bookmark any timestamp on the replay timeline to return to exact modals, menus, or scroll positions.'
                  )
                }
                aria-label="Inspect shipped timeline bookmark state popover"
              >
                <img
                  src="/images/case/interactions-visible/19-shipped-bookmark-state.webp"
                  alt="Name your bookmark popover pinned to timestamp 00:08:36 on the replay timeline."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Bookmarked page states:</strong> save exact replay timestamps so
                dynamic drawers and states are reusable in one click.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/20-shipped-ab-lululemon.webp',
                    'Shipped side-by-side A/B page comparison comparing two storefront views with synchronized zoom, opacity, and bookmark playback controls.',
                    'Shipped A/B page comparison: compare two pages or segments side by side with independent zoom, opacity, and timeline controls.'
                  )
                }
                aria-label="Inspect shipped A/B page comparison screen"
              >
                <img
                  src="/images/case/interactions-visible/20-shipped-ab-lululemon.webp"
                  alt="Shipped side-by-side A and B comparison panels with independent zoom and opacity toolbars."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Shipped A/B comparison:</strong> compare two canvases side by side
                with synchronized playback and overlay controls.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/interactions-visible/21-shipped-editing-zones.webp',
                    'Shipped Editing Zones mode with In View and Suggested tabs plus inline guidance for hovering elements and using up/down arrow keys to traverse child and parent DOM nodes.',
                    'Shipped Editing Zones mode: guided hover-to-highlight selection plus arrow-key parent/child traversal for precision zone creation.'
                  )
                }
                aria-label="Inspect shipped Editing Zones mode screen"
              >
                <img
                  src="/images/case/interactions-visible/21-shipped-editing-zones.webp"
                  alt="Shipped Editing Zones panel with In View and Suggested tabs and keyboard DOM traversal guidance."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                <strong>Shipped zone editor:</strong> hover to highlight elements and use
                arrow keys to step cleanly through parent and child regions.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 7. What I'd Do Differently (Ideal vs. Real Double Diamond) & Live Links */}
      <section className="mdb-section fx-section" aria-labelledby="iv-reflection-heading">
        <h2 id="iv-reflection-heading" className="mdb-section-title">
          What I’d do differently: guarding against death by small compromises
        </h2>
        <p className="mdb-body">
          The shipped MVP didn’t match the ideal design in every detail. Several small
          scoping compromises—each completely reasonable on its own—accumulated across
          sprints and weakened the cohesion of the finished experience. Next time, once
          individual trade-offs start stacking up, I’d pause earlier to step back and
          re-evaluate the whole end-to-end experience rather than accepting compromises
          one at a time.
        </p>

        <figure className="fx-figure fx-figure--featured">
          <button
            type="button"
            className="fx-figure__btn"
            onClick={() =>
              openImage(
                '/images/case/interactions-visible/22-ideal-vs-real-diamond.webp',
                'Annotated Double Diamond diagram illustrating how real enterprise delivery loops back due to stakeholder influence, shifting priorities, technical constraints, and post-launch accessibility and UX refinement.',
                'Ideal vs. Real: why the textbook Double Diamond rarely runs in a straight line—and why stepping back when compromises accumulate protects the whole UX.'
              )
            }
            aria-label="Inspect Ideal vs Real annotated Double Diamond diagram"
          >
            <img
              src="/images/case/interactions-visible/22-ideal-vs-real-diamond.webp"
              alt="Annotated Double Diamond diagram highlighting stakeholder influence, shifting priorities, technical constraints, and post-launch iteration loops."
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            <strong>Ideal vs. real delivery:</strong> how shifting priorities, technical
            constraints, and post-launch refinements bend the textbook Double Diamond.
            Click to zoom.
          </figcaption>
        </figure>

        <div className="fx-sources" aria-label="Live product references">
          <span className="fx-sources__label">Live product &amp; documentation</span>
          <div className="fx-sources__links">
            <a
              href="https://www.quantummetric.com/platform/interaction-heatmaps"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-source-link"
            >
              See the live product: Quantum Metric Interaction Heatmaps →
            </a>
            <a
              href="https://www.quantummetric.com/platform/visible"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-source-link"
            >
              Quantum Metric Visible browser extension →
            </a>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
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
