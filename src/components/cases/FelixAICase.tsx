import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CaseStudyEntry } from '../../data/work';
import { FelixAIInteractive } from './FelixAIInteractive';

interface FelixAICaseProps {
  entry: CaseStudyEntry;
}

interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
}

const SILOED_SURFACES = [
  {
    surface: 'Session Replay',
    before: 'Per-session text summaries isolated inside individual playback drawers.',
    gap: 'No roll-up to revenue impact or funnel-wide scope.',
  },
  {
    surface: 'Dashboards',
    before: 'KPI anomalies flagged as static chart spikes without behavioral context.',
    gap: 'Executives could see a dip but not why shoppers abandoned.',
  },
  {
    surface: 'Heatmaps (Visible)',
    before: 'Click and scroll density overlays with separate alert patterns.',
    gap: 'Dead clicks looked like UI bugs even when an API timeout was responsible.',
  },
  {
    surface: 'Journeys',
    before: 'Funnel drop-off tables showing where users left, not what broke.',
    gap: 'Analysts had to open three other tabs to stitch a story together.',
  },
];

const REFRAME_SHIFTS = [
  {
    index: '01',
    title: 'Connected insights',
    body: 'Link related findings across session replay, dashboards, heatmaps, and journeys into one narrative instead of collecting isolated cards in a hub.',
  },
  {
    index: '02',
    title: 'One consistent AI design',
    body: 'Establish a single, predictable interaction pattern for AI everywhere on the platform to eliminate relearning and reduce cognitive load.',
  },
  {
    index: '03',
    title: 'Adaptive depth',
    body: 'Let the exact same agent serve a business manager who wants a plain-language answer and a technical analyst who wants to inspect the math.',
  },
];

const KEY_DECISIONS = [
  {
    decision: 'Where the agent lives',
    choice: 'An agent that travels with the user, not a hub they visit',
    rationale:
      'Rejected the brief’s assumption of a central AI page—a hub would have added one more destination without connecting findings. Instead, one agent is reachable from anywhere, shows which context it is working in, and hides cleanly when the job is done.',
  },
  {
    decision: 'Answer structure',
    choice: 'One simple loop: what happened, why, how to fix it',
    rationale:
      'Every answer follows the same predictable path. “What happened” comes first in plain language; “Why” is optional depth for those who want it; “How” points to the fix—so casual users never have to open layers they don’t need.',
  },
  {
    decision: 'Serving two distinct personas',
    choice: 'Two users, one ecosystem',
    rationale:
      'Rather than splitting into two products, business managers get AI as a fast translator while data analysts get optional depth: choosing a predefined agent or creating their own, and inspecting how every result was reached to build trust.',
  },
  {
    decision: 'Visual density & trust',
    choice: 'Simplify through iteration',
    rationale:
      'Usability testing steadily stripped the interface down: removing icons that added visual load without meaning, tightening the color palette, and showing only essential information with clear highlights so key facts scan fast.',
  },
  {
    decision: 'Release pacing',
    choice: 'Ship the MVP and keep learning',
    rationale:
      'Not every decision went my way. Where the team chose a different path, I disagreed and committed so we could move faster and learn from real enterprise use rather than hold release for a perfect version.',
  },
];

const DESIGN_PRINCIPLES = [
  {
    title: 'Clarity over complexity',
    body: 'Lead with plain-language meaning and highlight the few facts needed to make a decision—never bury the answer inside walls of telemetry.',
  },
  {
    title: 'Safe defaults',
    body: 'Pre-configure baselines, read-only query guardrails, and scoped context so teams cannot accidentally misconfigure an agent or misread an anomaly.',
  },
  {
    title: 'Progressive control',
    body: 'Simple to start, advanced when wanted—letting executives stay at the summary layer while analysts expand execution traces and custom builders.',
  },
  {
    title: 'Proactive suggestions',
    body: 'Surface context-aware follow-up questions directly from the active screen so nobody ever has to stare at a blank prompt.',
  },
];

const OUTCOME_METRICS = [
  {
    figure: '98%',
    label: 'Task success in testing',
    detail:
      'Nearly every tester worked through a problem, found its root cause, and understood the possible fixes.',
  },
  {
    figure: '80% faster',
    label: 'Time on task (<7 min vs. 37 min)',
    detail:
      'Compressed end-to-end root-cause investigation from a 37-minute average across tools to under 7 minutes.',
  },
  {
    figure: '+40%',
    label: 'Higher opt-in to AI features',
    detail:
      'Stronger enterprise trust and predictable cross-platform UX lifted opt-in to try new Felix AI capabilities.',
  },
];

export const FelixAICase: React.FC<FelixAICaseProps> = ({ entry }) => {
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
          FULL CASE STUDY NARRATIVE & CLEAN PRODUCT / RESEARCH PICTURES
         ===================================================================== */}

      {/* 1. The Problem */}
      <section className="mdb-section fx-section" aria-labelledby="fx-problem-heading">
        <div className="fx-section-head">
          <p className="fx-kicker">
            Quantum Metric · Felix AI, the Gen AI digital analyst · 2025
          </p>
          <h2 id="fx-problem-heading" className="mdb-section-title">
            The problem wasn’t where AI lived
          </h2>
          <p className="mdb-body">
            Quantum Metric captures every click, scroll, and session across its customers’
            websites and apps. By 2025 its Gen AI, Felix AI, could summarize sessions, but
            AI findings were spread across separate features—session replay, dashboards,
            heatmaps, and journeys. Each showed its insights in its own way and its own
            place.
          </p>
          <p className="mdb-body">
            The brief I was given was a placement question:{' '}
            <strong>
              “How can we create one centralized place for AI insights across our platform
              features?”
            </strong>{' '}
            The working assumption was that users struggled because insights sat in
            different places, so the team was heading toward a single hub.
          </p>
          <p className="mdb-body">
            The business needed more than tidiness. AI features were Quantum Metric’s
            growth bet and an add-on revenue line. Leadership wanted higher adoption,
            enterprise trust in what the AI said, and a faster path from spotting a
            problem to fixing it—all while scope kept growing and engineering capacity
            stayed fixed.
          </p>
        </div>

        {/* Before: Scattered AI Surfaces UI Collage */}
        <figure className="fx-figure fx-figure--featured">
          <button
            type="button"
            className="fx-figure__btn fx-figure__btn--float"
            onClick={() =>
              openImage(
                '/images/case/felix-ai/02-scattered-ui-collage.webp',
                'Before: Quantum Metric AI insights fragmented across top dashboard key highlights, left Visible heatmap critical zones, and right Felix AI Session Summary panel.',
                'Before: AI insights lived in completely separate locations and visual formats — top dashboard highlights, left heatmap zone panels, and right session replay summaries.'
              )
            }
            aria-label="Inspect full-resolution view of scattered AI surfaces"
          >
            <img
              src="/images/case/felix-ai/02-scattered-ui-collage.webp"
              alt="Before: Quantum Metric AI insights fragmented across top dashboard key highlights, left Visible heatmap zones, and right Session Summary drawer."
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            Before: AI insights appeared in disconnected surfaces across dashboards
            (top), Visible heatmaps (left), and session replay summaries (right). Click
            to zoom.
          </figcaption>
        </figure>

        {/* Platform Scope: Integrations Map & Capabilities Matrix */}
        <div className="fx-gallery fx-gallery--two">
          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/01-integrations-map.webp',
                  'Quantum Metric Felix AI integration map connecting Voice of Customer, Application Performance Monitoring, Marketing Clouds, A/B/n Testing, Customer Service, and CDP ecosystems.',
                  'Integration ecosystem: Felix AI connected Quantum Metric signals with Voice of Customer, APM, Marketing Clouds, A/B testing, Customer Service, and CDP workflows.'
                )
              }
              aria-label="Inspect full-resolution view of Felix AI integration ecosystem"
            >
              <img
                src="/images/case/felix-ai/01-integrations-map.webp"
                alt="Felix AI integration map connecting Voice of Customer, APM, Marketing Clouds, A/B testing, Customer Service, and CDP tools."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Platform integrations connecting Felix AI across VoC, APM, A/B testing,
              customer service, and CDP stacks.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/01-capabilities-matrix.webp',
                  'Felix AI digital analyst capability suite covering auto-configuration onboarding, automated PII handling, session and cohort summarization, friction quantification, dashboard interpretation, and VoC/contact center integration.',
                  'GenAI digital analyst scope spanning onboarding auto-configuration, automated PII, session & cohort summaries, friction quantification, and dashboard synthesis.'
                )
              }
              aria-label="Inspect full-resolution view of Felix AI capability matrix"
            >
              <img
                src="/images/case/felix-ai/01-capabilities-matrix.webp"
                alt="Felix AI capability suite: onboarding auto-configuration, automated PII, session summarization, friction quantification, and dashboard synthesis."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Growing AI capability scope across onboarding, PII governance, session &amp;
              cohort summaries, and dashboard synthesis.
            </figcaption>
          </figure>
        </div>

        {/* Structured Breakdown of Four Disconnected Surfaces */}
        <div className="fx-silos" aria-label="Before: fragmented AI surfaces across Quantum Metric">
          <div className="fx-silos__head">
            <span className="fx-silos__eyebrow">Before · Four disconnected AI surfaces</span>
            <span className="fx-silos__note">
              Each module spoke its own format — users couldn’t connect one finding to another
            </span>
          </div>
          <div className="fx-silos__grid">
            {SILOED_SURFACES.map((s) => (
              <div key={s.surface} className="fx-silo-card">
                <h3 className="fx-silo-card__title">{s.surface}</h3>
                <p className="fx-silo-card__before">{s.before}</p>
                <p className="fx-silo-card__gap">{s.gap}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. The Reframe & Research Foundation */}
      <section className="mdb-section fx-section" aria-labelledby="fx-reframe-heading">
        <div className="fx-section-head">
          <h2 id="fx-reframe-heading" className="mdb-section-title">
            The reframe: connect the narrative, don’t build another hub
          </h2>
          <p className="mdb-body">
            Research showed the original assumption was wrong. Users weren’t primarily
            bothered by where insights were placed. They were bothered that{' '}
            <strong>findings didn’t connect</strong>: they couldn’t link what one feature
            told them to what another did, so they couldn’t build a story they could act
            on.
          </p>
          <p className="mdb-body">
            So I changed the goal from <em>“one place for insights”</em> to{' '}
            <strong>
              “help users turn insights from across the platform into one clear narrative
              they can decide on.”
            </strong>
          </p>
        </div>

        {/* Pivotal Diagram: Assumption -> Real Problem -> Solution */}
        <div
          className="fx-reframe-diagram"
          aria-label="Reframing progression from assumption to real problem to solution"
        >
          <div className="fx-reframe-step">
            <span className="fx-reframe-step__label">01 · Initial assumption</span>
            <h3 className="fx-reframe-step__title">Insights sit in different places</h3>
            <p className="fx-reframe-step__body">
              The brief asked for one centralized AI hub—assuming location was the friction
              and collecting cards onto one page would lift adoption.
            </p>
          </div>

          <div className="fx-reframe-arrow" aria-hidden="true">
            →
          </div>

          <div className="fx-reframe-step">
            <span className="fx-reframe-step__label">02 · Real problem</span>
            <h3 className="fx-reframe-step__title">Findings don’t connect</h3>
            <p className="fx-reframe-step__body">
              A hub would have added one more destination without linking a dashboard
              anomaly to session replay friction, heatmap dead clicks, or funnel drop-off.
            </p>
          </div>

          <div className="fx-reframe-arrow" aria-hidden="true">
            →
          </div>

          <div className="fx-reframe-step is-solution">
            <span className="fx-reframe-step__label">03 · Reframed solution</span>
            <h3 className="fx-reframe-step__title">One traveling agent, one narrative</h3>
            <p className="fx-reframe-step__body">
              One context-aware agent reachable from anywhere on the platform that turns
              cross-feature signals into <em>what happened, why, and how to fix it</em>.
            </p>
          </div>
        </div>

        {/* Three Design Direction Shifts */}
        <div className="fx-shifts">
          {REFRAME_SHIFTS.map((shift) => (
            <div key={shift.index} className="fx-shift-card">
              <span className="fx-shift-card__num fx-tabular">{shift.index}</span>
              <h3 className="fx-shift-card__title">{shift.title}</h3>
              <p className="fx-shift-card__body">{shift.body}</p>
            </div>
          ))}
        </div>

        {/* Research & Persona Boards (Pure Cropped Artifacts) */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">Mixed-methods research &amp; two core personas</h3>
          <p className="mdb-body">
            I combined quantitative telemetry (click tracking, heatmaps, surveys, and
            usage analytics using Quantum Metric’s own <em>Interactions</em> and{' '}
            <em>Visible</em>) with competitive teardowns and interviews of internal power
            users and external customers—ranking opportunities by impact against effort
            and defining two distinct personas: the{' '}
            <strong>Non-Technical Business Leader</strong> and the{' '}
            <strong>Technical Analyst</strong>.
          </p>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/03-competitive-board.webp',
                  'FigJam competitive teardown comparing Google Analytics, Mixpanel, Userpilot, Amplitude, Appsflyer, and UXCam AI and analytics workflows.',
                  'FigJam competitive teardown synthesized with Gemini Deep Research across Google Analytics, Mixpanel, Userpilot, Amplitude, Appsflyer, and UXCam.'
                )
              }
              aria-label="Inspect full-resolution view of FigJam competitive board"
            >
              <img
                src="/images/case/felix-ai/03-competitive-board.webp"
                alt="FigJam competitive audit comparing analytics workflows across Google Analytics, Mixpanel, Userpilot, Amplitude, Appsflyer, and UXCam."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Competitive teardown in FigJam synthesized with Gemini Deep Research to
              benchmark no-code assistants against technical analytics platforms.
            </figcaption>
          </figure>

          <div className="fx-gallery fx-gallery--two">
            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/felix-ai/04-research-heatmap.webp',
                    'Quantum Metric Interactions and Visible click-heatmap audit identifying where users experienced navigation friction and dead ends.',
                    'Dogfooding Quantum Metric Interactions & Visible heatmaps to pinpoint where users stalled while hunting for insights.'
                  )
                }
                aria-label="Inspect full-resolution view of Quantum Metric heatmap research"
              >
                <img
                  src="/images/case/felix-ai/04-research-heatmap.webp"
                  alt="Quantum Metric Interactions and Visible heatmap audit capturing real user click patterns."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                Dogfooding QM Interactions &amp; Visible heatmaps to measure click friction
                and discovery drop-offs directly.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/felix-ai/04-research-matrix.webp',
                    'Stack-ranked research prioritization spreadsheet scoring UX friction, customer impact, and engineering effort across platform features.',
                    'Impact-vs-effort prioritization sheet synthesizing interview findings, Jira evidence, and severity rankings.'
                  )
                }
                aria-label="Inspect full-resolution view of research prioritization matrix"
              >
                <img
                  src="/images/case/felix-ai/04-research-matrix.webp"
                  alt="Research prioritization sheet ranking usability findings by customer impact and effort."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                Stack-ranked research matrix weighting user pain points by business impact
                and engineering effort.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/felix-ai/05-persona-non-technical.webp',
                    'FigJam Persona 1 board (Non-Technical): needs, frustrations, and goals for business leaders who need AI as a fast plain-language translator.',
                    'Persona 1 (Non-Technical): FigJam synthesis of needs, frustrations, and goals — values speed, plain language, and immediate business recommendations.'
                  )
                }
                aria-label="Inspect full-resolution view of Non-Technical persona board"
              >
                <img
                  src="/images/case/felix-ai/05-persona-non-technical.webp"
                  alt="FigJam Persona 1 board for Non-Technical users detailing needs, frustrations, and goals."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                Persona 1 (Non-Technical): needs AI to translate telemetry into fast,
                digestible recommendations without statistical jargon.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/felix-ai/06-persona-technical-analyst.webp',
                    'FigJam Persona 2 board (Technical Analyst): needs, frustrations, and goals for analysts requiring verifiable calculations and raw data drill-downs.',
                    'Persona 2 (Technical Analyst): FigJam synthesis — distrusts hidden logic and requires transparent calculations, validation against benchmarks, and custom agent control.'
                  )
                }
                aria-label="Inspect full-resolution view of Technical Analyst persona board"
              >
                <img
                  src="/images/case/felix-ai/06-persona-technical-analyst.webp"
                  alt="FigJam Persona 2 board for Technical Analysts detailing needs, frustrations, and goals."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                Persona 2 (Technical Analyst): distrusts black-box answers; needs to verify
                how metrics are calculated and drill into raw data.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Ideation: Pure Hand-Drawn Sketches & Figma Make Explorations */}
      <section className="mdb-section fx-section" aria-labelledby="fx-ideation-heading">
        <div className="fx-section-head">
          <h2 id="fx-ideation-heading" className="mdb-section-title">
            Ideation: sketching one interconnected ecosystem
          </h2>
          <p className="mdb-body">
            Before touching high-fidelity pixels, I sketched two structural problems side
            by side: how one agent container adapts across diverse page structures
            (sidebar, sheet, inline UI, full-page chat), and how the conversation
            collapses into one loop—<em>What? → Answer → How?</em> with an optional{' '}
            <em>Why?</em> branch interconnecting Dashboards, Replay, Interactions, and
            Visible.
          </p>
        </div>

        <div className="fx-gallery fx-gallery--two">
          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn fx-figure__btn--float"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/07-sketch-placement.webp',
                  'Hand-drawn wireframes comparing five agent placement patterns: Insights Agentic Chat, Part of UI, Full Page Chat sidebar, Agentic Cheat Sheet, and embedded Insights chat.',
                  'Early placement wireframes comparing five ways Felix AI could live across Quantum Metric page structures.'
                )
              }
              aria-label="Inspect full-resolution view of agent placement sketches"
            >
              <img
                src="/images/case/felix-ai/07-sketch-placement.webp"
                alt="Hand-drawn wireframes exploring five agent placement patterns."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Wireframe sketches evaluating five placement models to ensure one framework
              fit every page structure.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn fx-figure__btn--portrait"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/07-sketch-ecosystem.webp',
                  'Pen-on-paper ecosystem flow sketch mapping Question (What?) to Answer (Revenue down 9%), Solution (How?), Monitor/Ask loop, and optional Why? branch interconnecting Dashboard, Replay, Interactions, and Visible.',
                  '0-to-1 notebook sketch: mapping What? → Answer → How? with an optional Why? branch that interconnects Dashboard, Replay, Interactions, and Visible.'
                )
              }
              aria-label="Inspect full-resolution view of pen-on-paper ecosystem flow sketch"
            >
              <img
                src="/images/case/felix-ai/07-sketch-ecosystem.webp"
                alt="Pen-on-paper flow sketch mapping What, Answer, optional Why, How, and interconnected Dashboard, Replay, Interactions, and Visible."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Original notebook sketch of the interconnected loop: What? → Answer → How?,
              with optional Why? linking Dashboard, Replay, Interactions, and Visible.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/08-explore-dashboard-drawer.webp',
                  'Figma Make prototype exploring Felix AI as a slide-over assistant docked over an Analytics Dashboard with quick-start suggestion chips.',
                  'Figma Make exploration: testing a floating launcher and slide-over Felix AI drawer beside live KPI cards.'
                )
              }
              aria-label="Inspect full-resolution view of Analytics Dashboard slide-over exploration"
            >
              <img
                src="/images/case/felix-ai/08-explore-dashboard-drawer.webp"
                alt="Figma Make exploration of Felix AI as a slide-over drawer over an Analytics Dashboard."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Figma Make prototype testing a slide-over assistant docked alongside live
              dashboard KPIs.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn fx-figure__btn--float"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/08-explore-discovery.webp',
                  'Figma Make explorations testing Felix Agent vertical event templates (Retail, Travel, Hospitality) alongside a standalone discovery prompt card.',
                  'Figma Make explorations comparing vertical-guided event setup templates against a standalone discovery prompt surface.'
                )
              }
              aria-label="Inspect full-resolution view of Felix Agent discovery explorations"
            >
              <img
                src="/images/case/felix-ai/08-explore-discovery.webp"
                alt="Figma Make explorations of vertical Felix Agent templates and standalone discovery prompt."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Comparing vertical starter templates (Retail, Travel, Hospitality) and a
              standalone discovery prompt before converging on the docked panel.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. The Solution: Cross-Platform UI Screens, What/Why Loop & Interactive Explorer */}
      <section className="mdb-section fx-section" aria-labelledby="fx-interactive-heading">
        <div className="fx-section-head">
          <h2 id="fx-interactive-heading" className="mdb-section-title">
            One simple loop, reachable from anywhere
          </h2>
          <p className="mdb-body">
            Instead of sending users to a separate AI hub, one persistent Felix AI panel
            travels across Dashboards, Sessions, Heatmaps, and Journeys—always showing
            which context it is reading, offering default suggestions so nobody faces a
            blank prompt, and hiding cleanly when the job is done.
          </p>
        </div>

        {/* Cross-Platform Consistency (Dashboards + Sessions) & What / Why Real Screens */}
        <div className="fx-gallery fx-gallery--two">
          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/10-platform-dashboard.webp',
                  'Felix AI docked alongside the Quantum Metric Executive Dashboard, automatically referencing Tab one context with one-click Summarize and starter suggestions.',
                  'Cross-platform consistency — Executive Dashboard: Felix AI docks cleanly beside live Traffic Volume KPIs with “Tab one” automatically attached as context.'
                )
              }
              aria-label="Inspect full-resolution view of Felix AI on Executive Dashboard"
            >
              <img
                src="/images/case/felix-ai/10-platform-dashboard.webp"
                alt="Felix AI docked alongside Executive Dashboard with Tab one context attached."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              In Dashboards: Felix AI docks beside the Executive Dashboard and binds
              automatically to the active tab.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/11-platform-sessions.webp',
                  'Felix AI docked alongside the Quantum Metric Sessions table, summarizing trends across the first 50 sessions and surfacing structured Next steps.',
                  'Cross-platform consistency — Sessions view: the exact same panel switches seamlessly to summarize the first 50 sessions in the active segment and suggest next steps.'
                )
              }
              aria-label="Inspect full-resolution view of Felix AI on Sessions view"
            >
              <img
                src="/images/case/felix-ai/11-platform-sessions.webp"
                alt="Felix AI docked alongside the Sessions grid summarizing the first 50 sessions with Next steps."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              In Sessions: the same panel summarizes trends across the active 50-session
              segment and surfaces next steps.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/12-loop-what-happened.webp',
                  'Step 1 — What happened: Felix AI plain-language card reporting Revenue drop due to login failures ($324,248, -34.11% vs yesterday), itemized revenue losses, trend graph, and correlated KPI sparklines.',
                  'Step 1 (“What happened?”): leads with a plain-language revenue anomaly summary ($324,248 / -34.11% vs. yesterday), time-bucketed revenue losses, and correlated KPI sparklines.'
                )
              }
              aria-label="Inspect full-resolution view of What happened screen"
            >
              <img
                src="/images/case/felix-ai/12-loop-what-happened.webp"
                alt="Step 1 What happened screen: plain-language revenue drop summary with trend chart and relevant KPI sparklines."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Step 1 — What happened: plain-language executive summary paired with trend
              chart and correlated KPI sparklines.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/13-loop-why-optional.webp',
                  'Step 2 — Why (optional): expandable root-cause breakdown correlating afternoon revenue drops with API 500 Errors (+12,715 sessions), API Forbidden/Unauthorized (+8,014 sessions), Login Errors (+3,924 sessions), and exact dollar business impact.',
                  'Step 2 (“Why — optional”): drills down on demand into API 500, Forbidden/Unauthorized, and Login error counts alongside exact conversion shortfall against historical average.'
                )
              }
              aria-label="Inspect full-resolution view of Why optional screen"
            >
              <img
                src="/images/case/felix-ai/13-loop-why-optional.webp"
                alt="Step 2 Why optional screen: expandable breakdown of API 500 errors, login errors, and quantified business impact."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Step 2 — Why (optional): on-demand root-cause breakdown connecting API
              errors and login failures directly to revenue shortfall.
            </figcaption>
          </figure>
        </div>

        {/* Interactive Prototype Explorer */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">Try the adaptive loop yourself</h3>
          <p className="mdb-body">
            Switch between <strong>Dashboards</strong>, <strong>Session Replay</strong>,{' '}
            <strong>Heatmaps</strong>, and <strong>Journeys</strong> below to experience
            how Felix AI stays anchored to the active surface and adapts between{' '}
            <strong>Business Manager</strong> and <strong>Technical Analyst</strong> depth.
          </p>
          <FelixAIInteractive />
        </div>
      </section>

      {/* 5. Technical Depth, Key Decisions, Principles & Iteration */}
      <section className="mdb-section fx-section" aria-labelledby="fx-decisions-heading">
        <div className="fx-section-head">
          <h2 id="fx-decisions-heading" className="mdb-section-title">
            Key decisions, trade-offs &amp; simplification
          </h2>
          <p className="mdb-body">
            Every choice balanced speed for non-technical executives with verifiable rigor
            for enterprise data analysts—without splitting the platform into two products.
          </p>
        </div>

        {/* Technical Users: Active Agents + Playbook Rationale (Two Clean Screens) */}
        <div className="fx-gallery fx-gallery--two">
          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/14-active-agents.webp',
                  'Active Agents management table with Build an agent CTA, status indicators, playbooks, run frequencies, and color-coded run history.',
                  'Technical analyst control: pick predefined autonomous agents or click “Build an agent” to configure custom playbooks and monitoring cadences.'
                )
              }
              aria-label="Inspect full-resolution view of Active Agents table"
            >
              <img
                src="/images/case/felix-ai/14-active-agents.webp"
                alt="Active Agents table listing autonomous diagnostic agents, playbooks, frequency, and run history with a Build an agent CTA."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Active Agents console: manage predefined autonomous agents or build custom
              monitoring playbooks.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn fx-figure__btn--float"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/14-playbook-rationale.webp',
                  'Transparent Playbook Details and timestamped execution rationale showing Retrieve Metric, segment breakdown, error investigation, and structured Key findings.',
                  'Explainable AI for analysts: inspect step-by-step playbook rationale, metric retrieval, and timestamped findings to verify accuracy and build trust.'
                )
              }
              aria-label="Inspect full-resolution view of Playbook Details and rationale"
            >
              <img
                src="/images/case/felix-ai/14-playbook-rationale.webp"
                alt="Playbook Details showing transparent step-by-step rationale, metric retrieval, and timestamped findings."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Verifiable playbook rationale: inspect exact segments, timestamps, and
              queries behind every conclusion to earn analyst trust.
            </figcaption>
          </figure>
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

        {/* Design Principles + Real Admin & Save-to-Dashboard Scaling Visual */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">Design principles the team could hold me to</h3>
          <div className="fx-principles-grid">
            {DESIGN_PRINCIPLES.map((p) => (
              <div key={p.title} className="fx-principle-card">
                <h4 className="fx-principle-card__title">{p.title}</h4>
                <p className="fx-principle-card__body">{p.body}</p>
              </div>
            ))}
          </div>

          <figure className="fx-figure fx-figure--featured">
            <button
              type="button"
              className="fx-figure__btn fx-figure__btn--float"
              onClick={() =>
                openImage(
                  '/images/case/felix-ai/15-admin-and-save.webp',
                  'AI Admin Settings guided setup with safe defaults and Quick Start Templates alongside the Add Sales Performance Chart dialog for saving findings into Dashboards, Reports, or Alerts without leaving flow.',
                  'Principles in practice: safe-default AI Admin setup with Quick Start Templates and progressive Save-to-Dashboard/Alerts dialogs that keep users in flow.'
                )
              }
              aria-label="Inspect full-resolution view of AI Admin Settings and Save modal"
            >
              <img
                src="/images/case/felix-ai/15-admin-and-save.webp"
                alt="AI Admin Settings with Quick Start Templates and Save findings modal for Dashboards, Reports, and Alerts."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Safe defaults and scaling in practice: guided AI Admin setup with Quick
              Start Templates plus in-flow saving to Dashboards, Reports, and Alerts.
            </figcaption>
          </figure>
        </div>

        {/* Simplify Through Iteration: Clean Cropped Reasoning Cards */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">Simplify through iteration</h3>
          <p className="mdb-body">
            Usability testing pushed the interface steadily simpler: I removed decorative
            icons that added cognitive load without value, simplified the color palette,
            softened heavy structural chrome, and kept scannable highlights so busy
            leaders could process multi-step findings fast.
          </p>

          <div className="fx-gallery fx-gallery--two">
            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/felix-ai/16-iteration-collapsed.webp',
                    'Collapsed Felix AI reasoning header showing 1m 42s completion time, 12 function calls badge, and top two summary steps.',
                    'Early collapsed reasoning header: usability testing revealed excess icon noise and heavy gradient framing that competed with the actual insight.'
                  )
                }
                aria-label="Inspect full-resolution view of collapsed reasoning trace"
              >
                <img
                  src="/images/case/felix-ai/16-iteration-collapsed.webp"
                  alt="Collapsed Felix AI 12-function-call summary card."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                Collapsed execution summary (“Felix complete in 1m 42s · 12 function
                calls”) tested with users to calibrate scan speed.
              </figcaption>
            </figure>

            <figure className="fx-figure">
              <button
                type="button"
                className="fx-figure__btn"
                onClick={() =>
                  openImage(
                    '/images/case/felix-ai/16-iteration-expanded.webp',
                    'Expanded 5-step Felix AI execution timeline showing Understanding the goal, Gathering data, Zooming in by time/device/channel, Checking errors, and Summarizing findings.',
                    'Expanded 5-step reasoning timeline audited in testing: led directly to stripping redundant icons, calming borders, and keeping bold key findings scannable.'
                  )
                }
                aria-label="Inspect full-resolution view of expanded 12-function-call reasoning timeline"
              >
                <img
                  src="/images/case/felix-ai/16-iteration-expanded.webp"
                  alt="Expanded 5-step Felix AI execution timeline detailing root cause and recommendations."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
              <figcaption className="mdb-caption">
                Expanded 5-step execution timeline audited in usability testing to strip
                icon clutter while keeping bold highlights scannable.
              </figcaption>
            </figure>
          </div>

          <div className="fx-iter-grid">
            <div className="fx-iter-card">
              <span className="fx-iter-card__eyebrow">Early concept · High visual load</span>
              <ul className="fx-iter-list">
                <li>Icon prefixes on every metric line, action, and sub-section</li>
                <li>Multi-hue status accents competing across card headers and badges</li>
                <li>Raw telemetry logs expanded by default alongside executive copy</li>
                <li>Blank open-ended prompt box forcing users to guess syntax</li>
              </ul>
            </div>
            <div className="fx-iter-card is-refined">
              <span className="fx-iter-card__eyebrow">Tested MVP · Scannable &amp; calm</span>
              <ul className="fx-iter-list">
                <li>Stripped non-functional icons; typography carries hierarchy</li>
                <li>Restrained neutral palette reserving accent strictly for key highlights</li>
                <li>Plain-language “What happened” first; “Why” and tool calls opt-in</li>
                <li>Context-aware proactive suggestions replace the blank prompt</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Leverage, Design Specs & Collaboration */}
      <section className="mdb-section fx-section" aria-labelledby="fx-leverage-heading">
        <div className="fx-section-head">
          <h2 id="fx-leverage-heading" className="mdb-section-title">
            Leverage, design specs &amp; collaboration
          </h2>
          <p className="mdb-body">
            The hardest part of the project was alignment: balancing business goals,
            growing scope, and technical feasibility across{' '}
            <strong>four engineering teams</strong> and{' '}
            <strong>three executives (CEO, CTO, and VP of Product)</strong> without losing
            momentum.
          </p>
        </div>

        {/* Clean Cropped Engineering Design Specs */}
        <figure className="fx-figure fx-figure--featured">
          <button
            type="button"
            className="fx-figure__btn"
            onClick={() =>
              openImage(
                '/images/case/felix-ai/17-design-spec-grid.webp',
                'Responsive dashboard grid design specification showing modular KPI cards and funnels adapting cleanly alongside the persistent Felix AI sidebar.',
                'Scalability & Adaptability spec: defining how modular KPI cards, charts, and funnels reflow gracefully when the persistent Felix AI sidebar opens.'
              )
            }
            aria-label="Inspect full-resolution view of responsive dashboard grid spec"
          >
            <img
              src="/images/case/felix-ai/17-design-spec-grid.webp"
              alt="Responsive modular dashboard grid design spec beside the persistent Felix AI sidebar."
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            Scalability &amp; Adaptability spec: modular dashboard grid reflowing beside
            the docked Felix AI sidebar without clipping charts or tables.
          </figcaption>
        </figure>

        <figure className="fx-figure">
          <button
            type="button"
            className="fx-figure__btn"
            onClick={() =>
              openImage(
                '/images/case/felix-ai/17-design-spec-states.webp',
                'Component state specification covering Active, Start typing, Making selections, All metros selected, No result, and Closed states.',
                'Coherence spec: complete interaction state coverage (Active, Start typing, Making selections, All selected, No result, Closed) shared across four engineering squads.'
              )
            }
            aria-label="Inspect full-resolution view of component state matrix spec"
          >
            <img
              src="/images/case/felix-ai/17-design-spec-states.webp"
              alt="Component state matrix showing Active, Start typing, Making selections, All selected, No result, and Closed states."
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            Coherence spec: shared interaction state matrix delivered to all four
            engineering teams.
          </figcaption>
        </figure>

        <div className="fx-collab-grid">
          <div className="fx-collab-card">
            <h3 className="fx-collab-card__title">A single framework built to scale</h3>
            <p className="fx-collab-card__body">
              Because the agent core and its optional branches (<strong>Why</strong>,{' '}
              <strong>Save</strong>, <strong>Monitor</strong>) share one interaction
              contract, they extend cleanly to new platform modules and future AI
              capabilities without fragmenting the experience. Documenting scalability,
              adaptability, and coherence in shared specs let adjacent squads apply the
              pattern consistently.
            </p>
          </div>
          <div className="fx-collab-card">
            <h3 className="fx-collab-card__title">AI embedded in my own design process</h3>
            <p className="fx-collab-card__body">
              I integrated AI directly into discovery and exploration: using{' '}
              <strong>Gemini Deep Research</strong> and <strong>Gemini summaries</strong>{' '}
              to synthesize qualitative interviews alongside platform telemetry, and{' '}
              <strong>Figma Make</strong> to rapidly prototype and compare agent placement
              options with leadership before committing engineering sprints.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Outcome & Long-Term Validation */}
      <section className="mdb-section fx-section" aria-labelledby="fx-outcome-heading">
        <div className="fx-section-head">
          <h2 id="fx-outcome-heading" className="mdb-section-title">
            Outcome &amp; long-term direction
          </h2>
          <p className="mdb-body">
            First results from usability testing and early rollout validated the reframe.
            The MVP wasn’t perfect and shipped with a known list of bugs to fix—but it was
            strong enough to learn from real enterprise use, which was the point.
          </p>
        </div>

        <div className="fx-metrics-grid">
          {OUTCOME_METRICS.map((m) => (
            <div key={m.label} className="fx-metric-card">
              <strong className="fx-metric-card__figure fx-tabular">{m.figure}</strong>
              <span className="fx-metric-card__label">{m.label}</span>
              <p className="fx-metric-card__detail">{m.detail}</p>
            </div>
          ))}
        </div>

        <div className="fx-validation-box">
          <h3 className="fx-validation-box__title">The direction held up</h3>
          <p className="mdb-body">
            In 2026 Quantum Metric launched <strong>Felix Agentic</strong>—an autonomous
            digital analyst that works through questions like{' '}
            <em>“why are sales down today?”</em> with its cross-platform reasoning visible,
            extending the exact connected-insights, transparent-reasoning foundation we
            established.
          </p>
        </div>
      </section>

      {/* 8. What I'd Do Differently & Live Links */}
      <section className="mdb-section fx-section" aria-labelledby="fx-reflection-heading">
        <h2 id="fx-reflection-heading" className="mdb-section-title">
          What I’d do differently
        </h2>
        <p className="mdb-body">
          I’d test the placement assumption before the brief was written, not after.
          Starting from <em>“where should AI live?”</em> cost us time on the wrong
          question; a handful of customer interviews up front would have pointed to the
          connected-narrative problem sooner. I’d also instrument production telemetry
          alongside our usability test metrics from day one, so the 80% time-on-task
          reduction could be tracked continuously post-launch, not only in testing.
        </p>

        <div className="fx-sources" aria-label="Live product references">
          <span className="fx-sources__label">Live product &amp; announcements</span>
          <div className="fx-sources__links">
            <a
              href="https://www.quantummetric.com/platform/felix-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-source-link"
            >
              See the live product: Felix AI →
            </a>
            <a
              href="https://www.quantummetric.com/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-source-link"
            >
              Quantum Metric Blog (Felix AI &amp; Felix Agentic) →
            </a>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox for Hero & Every Cropped Product Picture */}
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
