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
          FULL CASE STUDY NARRATIVE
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
      </section>

      {/* 2. The Reframe */}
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

      {/* 4. Key Decisions & Trade-Offs */}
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

      {/* 5. Leverage & Mentoring */}
      <section className="mdb-section fx-section" aria-labelledby="iv-leverage-heading">
        <div className="fx-section-head">
          <h2 id="iv-leverage-heading" className="mdb-section-title">
            Leverage, component architecture &amp; mentoring
          </h2>
          <p className="mdb-body">
            Beyond shipping the redesign itself, I structured the project to grow the
            team’s craft and establish reusable patterns that carried forward into Quantum
            Metric’s later AI work.
          </p>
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

      {/* 6. Outcome */}
      <section className="mdb-section fx-section" aria-labelledby="iv-outcome-heading">
        <div className="fx-section-head">
          <h2 id="iv-outcome-heading" className="mdb-section-title">
            Outcome
          </h2>
          <p className="mdb-body">
            The redesign shipped as an MVP—not every polish detail from the ideal vision
            landed in the initial release, but the core progressive workflow reached real
            customers across Web, iOS, Android, and Visible.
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
      </section>

      {/* 7. What I'd Do Differently & Live Links */}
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
