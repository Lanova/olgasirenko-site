import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CaseStudyEntry } from '../../data/work';
import { AdminPrivacyInteractive } from './AdminPrivacyInteractive';
import {
  QuantitativeBaselineBoard,
  BusinessImpactFormula,
  CrossPlatformFlowSchema,
  SdkDomArchitectureSchema,
  BeforeAfterShowcase,
} from './AdminPrivacyDiagrams';

interface AdminPrivacyCaseProps {
  entry: CaseStudyEntry;
}

interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
}

const PROBLEM_GAPS = [
  {
    title: 'No central home',
    detail:
      'There was no single, intuitive place to manage AI data capture, privacy controls, and event configuration.',
    risk: 'Admins hunted across fragmented menus for every rule.',
  },
  {
    title: 'Disconnected from data',
    detail:
      'Settings lived apart from the sessions, selectors, and platform features they directly affected.',
    risk: 'No clear feedback on what a rule actually masked or broke.',
  },
  {
    title: 'Weak validation',
    detail:
      'Users could not easily check or diff their selections before publishing changes to live SDKs.',
    risk: 'Led to silent configuration errors and cross-platform drift.',
  },
  {
    title: 'High complexity & PII risk',
    detail:
      'Even experienced internal engineers struggled with dense forms and manual regex/CSS blocklists.',
    risk: 'Risked privacy misconfigurations and eroded trust in AI data handling.',
  },
];

const BOTTLENECK_METRICS = [
  {
    figure: '30 days',
    label: 'Customer wait to see data',
    detail:
      'New enterprise customers paid for Quantum Metric while waiting up to a month for manual setup.',
  },
  {
    figure: '90+ days',
    label: 'CSE training bottleneck',
    detail:
      'Only Customer Success Engineers could configure iOS/Android capture and events after 3 months of training.',
  },
  {
    figure: '21.4 hrs',
    label: 'Per iOS property vs. 13.3 hrs Android',
    detail:
      'Internal telemetry showed iOS capture took 8.1 more hours per property—a $550K+ annual CSE cost across 272 iOS properties.',
  },
];

const REFRAME_PILLARS = [
  {
    index: '01',
    title: 'Start from the customer’s industry',
    body: 'Retail, travel, hospitality, and banking apps share distinct compliance and event patterns. AI guides each customer through industry-specific defaults instead of a blank form.',
  },
  {
    index: '02',
    title: 'Progressive disclosure',
    body: 'Ask only for the decisions that genuinely need a human. Everything else is preset, visible, and editable—never hidden in a black box, just kept out of the way.',
  },
];

const PRIVACY_CHOICES = [
  {
    mode: 'Capture',
    scope: 'Non-PII behavioral telemetry',
    body: 'Record clicks, swipes, scrolls, page views, and error events automatically across Web, iOS, and Android for friction and conversion analysis.',
  },
  {
    mode: 'Encrypt',
    scope: 'Controlled lookup identifiers',
    body: 'Encrypt sensitive identifiers (such as email or loyalty IDs) at the point of capture so teams can match sessions without storing readable personal data.',
  },
  {
    mode: 'Do not capture',
    scope: 'Passwords, payment cards & regulated PII',
    body: 'Block sensitive inputs directly inside the client SDK before a payload ever leaves the browser or native mobile device.',
  },
];

const KEY_DECISIONS = [
  {
    decision: 'Form architecture',
    choice: 'Industry-specific setup over a universal form',
    rationale:
      'A single form for everyone is easier to build and maintain, but starting from industry-specific defaults lets customers begin from settings that already fit their business—making a 15-minute setup possible. Trade-off: defaults must be maintained per industry.',
  },
  {
    decision: 'Automation transparency',
    choice: 'Show only what can’t be automated',
    rationale:
      'Completely hiding automated settings risks teams not knowing what was decided for them. Automated rules stay visible and editable, while the primary workflow focuses attention strictly on choices requiring human judgment.',
  },
  {
    decision: 'Enterprise scale',
    choice: 'Built for volume across Web, iOS & Android',
    rationale:
      'Enterprise customers manage hundreds of capture rules, selectors, and events. Robust search, recommended/filled views, and status/label filtering let admins find and update configurations without scrolling through long flat lists.',
  },
  {
    decision: 'Governance & compliance',
    choice: 'Track what was set up, and by whom',
    rationale:
      'Every setup edit affects privacy and compliance. Expanded the Changelog with timestamps, editor attribution, Save/Approve actions, and inline Previous-vs-Current JSON diffs so customers and auditors have a verifiable record.',
  },
  {
    decision: 'Prioritization discipline',
    choice: 'Grounded in research, ranked by impact',
    rationale:
      'Mapped both personas (System Administrator and Customer Success Engineer) and full cross-platform setup journeys, paired telemetry with interviews, and stack-ranked backlog fixes by Impact vs. Effort before testing prototypes with target users.',
  },
];

const OUTCOME_METRICS = [
  {
    figure: '>91% faster',
    label: 'Setup in 15 minutes instead of 3 hours',
    detail:
      'Automated, industry-specific configuration compressed initial customer setup from 3 hours down to 15 minutes.',
  },
  {
    figure: '$550K+',
    label: 'Projected CSE time captured',
    detail:
      'Eliminating the 8.1 hrs/property iOS configuration gap across 272 iOS properties ($250/hr PS rate) unlocked major CSE capacity.',
  },
  {
    figure: 'Web · iOS · Android',
    label: 'Unified multi-platform governance',
    detail:
      'Progressive disclosure, high-volume filtering, and JSON diff changelogs brought consistent privacy oversight across all SDKs.',
  },
];

export const AdminPrivacyCase: React.FC<AdminPrivacyCaseProps> = ({ entry }) => {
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

      {/* 1. The Problem & Quantitative Research */}
      <section className="mdb-section fx-section" aria-labelledby="ap-problem-heading">
        <div className="fx-section-head">
          <p className="fx-kicker">
            Quantum Metric · Admin Settings for data capture and AI privacy · 2024–2025
          </p>
          <h2 id="ap-problem-heading" className="mdb-section-title">
            Setup in 15 minutes, not 30 days
          </h2>
          <p className="mdb-body">
            Quantum Metric automatically captures how people use its customers’ websites
            and mobile apps. Before any of that data is useful, each enterprise customer
            must configure what gets captured, which events to track, and what must never
            be captured or must be encrypted—passwords, payment card numbers, and personal
            data—using Quantum Metric’s three point-of-capture choices:{' '}
            <strong>capture</strong>, <strong>do not capture</strong>, or{' '}
            <strong>encrypt</strong>.
          </p>
          <p className="mdb-body">
            Setting that up was a manual, fragmented process. The business cost was
            direct: new customers waited up to <strong>30 days</strong> to see their own
            data while already paying for the service, and Customer Success Engineers
            became the bottleneck because configuring iOS and Android capture and events
            required at least <strong>90 days</strong> of specialized training.
          </p>
        </div>

        {/* Quantified Bottleneck Strip */}
        <div className="fx-metrics-grid" aria-label="Measured onboarding bottleneck">
          {BOTTLENECK_METRICS.map((m) => (
            <div key={m.label} className="fx-metric-card">
              <strong className="fx-metric-card__figure fx-tabular">{m.figure}</strong>
              <span className="fx-metric-card__label">{m.label}</span>
              <p className="fx-metric-card__detail">{m.detail}</p>
            </div>
          ))}
        </div>

        {/* Quantitative Telemetry & $550K CSE Opportunity Research */}
        <QuantitativeBaselineBoard />

        <BusinessImpactFormula />

        <figure className="fx-figure fx-figure--featured">
          <button
            type="button"
            className="fx-figure__btn fx-figure__btn--float"
            onClick={() =>
              openImage(
                '/images/case/admin-privacy/05-prioritization-telemetry.webp',
                'Research prioritization spreadsheet ranking UX issues by Impact vs Effort alongside Settings Pages telemetry (729 events defined, 106 errors, 357 approvals) and a click heatmap on legacy iOS Capture settings.',
                'Impact-vs-Effort prioritization sheet paired with Settings Pages telemetry and click-heatmap evidence on legacy iOS Capture settings.'
              )
            }
            aria-label="Inspect full-resolution view of prioritization matrix and settings telemetry"
          >
            <img
              src="/images/case/admin-privacy/05-prioritization-telemetry.webp"
              alt="Impact vs Effort prioritization spreadsheet alongside Settings Pages telemetry dashboard and legacy iOS capture click heatmap."
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            Impact-vs-Effort feature ranking synthesized from interviews, Settings Pages
            usage telemetry, and click heatmaps on legacy iOS Capture. Click to zoom.
          </figcaption>
        </figure>

        {/* Four Structural Pain Points */}
        <div className="fx-silos" aria-label="Before: four structural workflow gaps">
          <div className="fx-silos__head">
            <span className="fx-silos__eyebrow">
              Before · Four structural gaps in legacy capture &amp; privacy settings
            </span>
            <span className="fx-silos__note">
              Built for internal power users—high friction even for trained engineers
            </span>
          </div>
          <div className="fx-silos__grid">
            {PROBLEM_GAPS.map((gap) => (
              <div key={gap.title} className="fx-silo-card">
                <h3 className="fx-silo-card__title">{gap.title}</h3>
                <p className="fx-silo-card__before">{gap.detail}</p>
                <p className="fx-silo-card__gap">{gap.risk}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. The Reframe, Personas & Before/After Product Screens */}
      <section className="mdb-section fx-section" aria-labelledby="ap-reframe-heading">
        <div className="fx-section-head">
          <h2 id="ap-reframe-heading" className="mdb-section-title">
            The reframe: design for technical customers, not internal experts
          </h2>
          <p className="mdb-body">
            The existing settings had been designed around the people who lived in them
            every day: internal Customer Success Engineers. I reframed the primary
            audience from <strong>internal experts</strong> to{' '}
            <strong>external technical customers</strong>, and shifted the goal from{' '}
            <em>“make setup easier for engineers”</em> to{' '}
            <strong>“let customers set themselves up.”</strong>
          </p>
          <p className="mdb-body">
            That changed the design question completely. If a technical customer was
            configuring multi-platform privacy alone on day one, the product had to do
            most of the heavy lifting. The guiding principle became:{' '}
            <strong>
              automate everything that can be automated, and show people only what can’t.
            </strong>
          </p>
        </div>

        {/* 3-Step Reframe Progression */}
        <div
          className="fx-reframe-diagram"
          aria-label="Reframe progression from legacy audience to guiding principle"
        >
          <div className="fx-reframe-step">
            <span className="fx-reframe-step__label">01 · Legacy audience</span>
            <h3 className="fx-reframe-step__title">Internal CSE experts</h3>
            <p className="fx-reframe-step__body">
              Dense flat forms, manual CSS/regex blocklists, and raw JavaScript event
              rules assumed 90+ days of specialized internal training.
            </p>
          </div>

          <div className="fx-reframe-arrow" aria-hidden="true">
            →
          </div>

          <div className="fx-reframe-step">
            <span className="fx-reframe-step__label">02 · Reframed audience</span>
            <h3 className="fx-reframe-step__title">External technical customers</h3>
            <p className="fx-reframe-step__body">
              System administrators and mobile developers need to inject SDKs, confirm
              privacy boundaries, and see clean data immediately without waiting on CSEs.
            </p>
          </div>

          <div className="fx-reframe-arrow" aria-hidden="true">
            →
          </div>

          <div className="fx-reframe-step is-solution">
            <span className="fx-reframe-step__label">03 · Guiding principle</span>
            <h3 className="fx-reframe-step__title">
              Automate everything possible; surface only human decisions
            </h3>
            <p className="fx-reframe-step__body">
              Start from industry-specific AI defaults and use progressive disclosure so
              automated rules stay inspectable while human judgment stays front and
              center.
            </p>
          </div>
        </div>

        {/* Two Core Design Pillars */}
        <div className="fx-collab-grid">
          {REFRAME_PILLARS.map((pillar) => (
            <div key={pillar.index} className="fx-shift-card">
              <span className="fx-shift-card__num fx-tabular">{pillar.index}</span>
              <h3 className="fx-shift-card__title">{pillar.title}</h3>
              <p className="fx-shift-card__body">{pillar.body}</p>
            </div>
          ))}
        </div>

        {/* Personas & End-to-End Platform User Flows */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">Personas &amp; cross-platform journey mapping</h3>
          <p className="mdb-body">
            To align engineering and Customer Success around the new self-service target,
            I mapped two core personas—<strong>Sarah</strong> (Customer-side Mobile System
            Administrator) and <strong>James</strong> (Internal Customer Success
            Engineer)—alongside the complete cross-platform setup flow across Web, iOS
            API, iOS Tap, View Controller, and Text capture paths.
          </p>

          <figure className="fx-figure fx-figure--featured">
            <button
              type="button"
              className="fx-figure__btn"
              onClick={() =>
                openImage(
                  '/images/case/admin-privacy/01-personas-board.webp',
                  'FigJam personas board detailing Persona 1 Sarah (Systems Administrator, customer-side mobile) and Persona 2 James (Customer Success Engineer) with sticky-note Needs, Frustrations, and Goals.',
                  'Personas board: comparing Sarah (external technical customer who needs fast, leak-free SDK setup) with James (internal CSE who wants clients to self-serve).'
                )
              }
              aria-label="Inspect full-resolution view of Personas research board"
            >
              <img
                src="/images/case/admin-privacy/01-personas-board.webp"
                alt="FigJam personas for Sarah (System Administrator) and James (Customer Success Engineer) with Needs, Frustrations, and Goals."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Personas: Sarah (Customer-side System Administrator) and James (Customer
              Success Engineer) mapping needs, frustrations, and self-serve goals. Click
              to zoom.
            </figcaption>
          </figure>

          <CrossPlatformFlowSchema />
        </div>

        {/* Before & After: Real Product UI Transformations */}
        <div className="fx-subsection">
          <h3 className="vp-subhead">Before &amp; after: capture governance &amp; AI-guided event setup</h3>
          <p className="mdb-body">
            Replacing flat engineering forms with structured privacy rules, smart filters,
            and AI-guided vertical templates made configuration scannable, verifiable, and
            fast enough for customers to complete on their own.
          </p>

          <BeforeAfterShowcase onZoom={openImage} />
        </div>
      </section>

      {/* 3. Testing Assumptions */}
      <section className="mdb-section fx-section" aria-labelledby="ap-testing-heading">
        <div className="fx-section-head">
          <h2 id="ap-testing-heading" className="mdb-section-title">
            Testing assumptions before engineering investment
          </h2>
          <p className="mdb-body">
            Before committing four-platform engineering sprints, I put interactive setup
            prototypes in front of target users to validate entry points, left-side iOS
            SDK configuration flows, and nested CSS Block List sub-rule editing—isolating
            areas for improvement early while design iteration was cheap.
          </p>
        </div>

        <figure className="fx-figure fx-figure--featured">
          <button
            type="button"
            className="fx-figure__btn"
            onClick={() =>
              openImage(
                '/images/case/admin-privacy/06-usability-testing.webp',
                'Prototype usability testing board highlighting areas for improvement across mobile replay event creation, left-side iOS setup flow, and the nested CSS Block List sub-rule drawer.',
                'Usability testing board: validating mobile replay event creation, left-side iOS configuration, and nested CSS Block List sub-rules with target users prior to build.'
              )
            }
            aria-label="Inspect full-resolution view of prototype usability testing board"
          >
            <img
              src="/images/case/admin-privacy/06-usability-testing.webp"
              alt="Usability testing flow board showing mobile event creation screens, left-side iOS setup, and CSS Block List sub-rule configuration."
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            Usability testing board validating mobile event creation, left-side iOS SDK
            setup, and nested CSS Block List sub-rule patterns with target users. Click
            to zoom.
          </figcaption>
        </figure>
      </section>

      {/* 4. Interactive Prototype Explorer */}
      <section className="mdb-section fx-section" aria-labelledby="ap-interactive-heading">
        <div className="fx-section-head">
          <h2 id="ap-interactive-heading" className="mdb-section-title">
            Experience the 15-minute AI privacy &amp; capture setup
          </h2>
          <p className="mdb-body">
            Switch industries to see how AI pre-configures safe privacy defaults across{' '}
            <strong>Web</strong>, <strong>iOS</strong>, and <strong>Android</strong>,
            toggle between <strong>Needs review</strong> and <strong>All settings</strong>{' '}
            to test progressive disclosure, filter by platform or keyword, and change any
            point-of-capture rule to watch the compliance changelog record it live.
          </p>
        </div>

        <AdminPrivacyInteractive />
      </section>

      {/* 5. Key Decisions, Progressive Disclosure & Audit Changelog */}
      <section className="mdb-section fx-section" aria-labelledby="ap-decisions-heading">
        <div className="fx-section-head">
          <h2 id="ap-decisions-heading" className="mdb-section-title">
            Key decisions &amp; trade-offs
          </h2>
          <p className="mdb-body">
            Every design choice balanced two competing needs: making initial onboarding
            fast enough for a customer to finish in 15 minutes, while keeping privacy
            governance transparent, filterable at scale, and auditable for enterprise
            security teams.
          </p>
        </div>

        {/* Progressive Disclosure + Audit Changelog Real UI Artifacts */}
        <div className="fx-gallery fx-gallery--two">
          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn fx-figure__btn--float"
              onClick={() =>
                openImage(
                  '/images/case/admin-privacy/12-progressive-disclosure.webp',
                  'Progressive disclosure event form showing Details, Web Triggers, and Frequency alongside high-volume All Events filtering by Status and searchable Labels (IT Team, Dev, Marketing, UX Team).',
                  'Progressive disclosure & volume filtering: show only what cannot be automated while letting enterprise admins slice large rule sets by Status and Label.'
                )
              }
              aria-label="Inspect full-resolution view of progressive disclosure and label filtering"
            >
              <img
                src="/images/case/admin-privacy/12-progressive-disclosure.webp"
                alt="Progressive disclosure form paired with All Events table and searchable Label filter dropdown."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Progressive disclosure &amp; high-volume filtering: clean Details / Web
              Triggers / Frequency accordion paired with searchable Label &amp; Status
              filters.
            </figcaption>
          </figure>

          <figure className="fx-figure">
            <button
              type="button"
              className="fx-figure__btn fx-figure__btn--float"
              onClick={() =>
                openImage(
                  '/images/case/admin-privacy/11-changelog-diff.webp',
                  'Settings Web Capture Changelog tracking Config Keys, Date, Modified By, Save/Approve actions, and an expanded side-by-side JSON diff comparing Previous Config value false against Current Changes value true.',
                  'Compliance-grade Changelog: tracks who modified or approved every privacy key with inline Previous Config vs. Current Changes JSON diffs.'
                )
              }
              aria-label="Inspect full-resolution view of Web Capture Changelog and JSON diff"
            >
              <img
                src="/images/case/admin-privacy/11-changelog-diff.webp"
                alt="Settings Web Capture Changelog table with expanded side-by-side Previous Config and Current Changes JSON diff."
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </button>
            <figcaption className="mdb-caption">
              Auditability built in: Web Capture Changelog with Save/Approve attribution
              and inline Previous-vs-Current JSON configuration diffs.
            </figcaption>
          </figure>
        </div>

        {/* Point-of-Capture Three-Choice Privacy Model */}
        <div className="fx-shifts" aria-label="Point-of-capture privacy model">
          {PRIVACY_CHOICES.map((choice) => (
            <div key={choice.mode} className="fx-shift-card">
              <span className="fx-shift-card__num">{choice.scope}</span>
              <h3 className="fx-shift-card__title">{choice.mode}</h3>
              <p className="fx-shift-card__body">{choice.body}</p>
            </div>
          ))}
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

      {/* 6. Leverage & Collaboration + Native SDK to DOM Architecture */}
      <section className="mdb-section fx-section" aria-labelledby="ap-leverage-heading">
        <div className="fx-section-head">
          <h2 id="ap-leverage-heading" className="mdb-section-title">
            Leverage &amp; collaboration
          </h2>
          <p className="mdb-body">
            The biggest impact of the redesign landed outside the design team—reshaping
            how Customer Success Engineers onboarded new accounts and aligning setup with
            Quantum Metric’s underlying SDK architecture.
          </p>
        </div>

        <SdkDomArchitectureSchema />

        <div className="fx-collab-grid">
          <div className="fx-collab-card">
            <h3 className="fx-collab-card__title">
              Unlocking Customer Success Engineers
            </h3>
            <p className="fx-collab-card__body">
              Setup no longer depended on a small pool of heavily trained internal
              specialists. Customer Success Engineers shifted their time from repetitive
              configuration to strategic customer outcomes, and new engineers no longer
              faced a <strong>90-day training wall</strong> before they could help
              onboard mobile properties.
            </p>
          </div>
          <div className="fx-collab-card">
            <h3 className="fx-collab-card__title">
              Connecting setup to automatic capture
            </h3>
            <p className="fx-collab-card__body">
              With one tag or SDK deployment capturing every click, swipe, scroll, and
              page view without manual tagging across web, mobile, and kiosks,
              redesigning Admin Settings turned configuration into the visible proof of
              that promise—rather than a 30-day barrier sitting in front of it.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Outcome */}
      <section className="mdb-section fx-section" aria-labelledby="ap-outcome-heading">
        <div className="fx-section-head">
          <h2 id="ap-outcome-heading" className="mdb-section-title">
            Outcome
          </h2>
          <p className="mdb-body">
            Shifting ownership from internal specialists to AI-guided customer
            self-service transformed both onboarding speed and long-term governance
            confidence.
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

        <div className="fx-principles-grid">
          <div className="fx-principle-card">
            <h3 className="fx-principle-card__title">Less clutter</h3>
            <p className="fx-principle-card__body">
              Progressive disclosure surfaces only relevant configuration decisions while
              keeping automated industry defaults inspectable and editable.
            </p>
          </div>
          <div className="fx-principle-card">
            <h3 className="fx-principle-card__title">Easier management at scale</h3>
            <p className="fx-principle-card__body">
              High-volume search, platform filters, and label taxonomies let enterprise
              teams manage large rule sets across Web, iOS, and Android efficiently.
            </p>
          </div>
          <div className="fx-principle-card">
            <h3 className="fx-principle-card__title">Better compliance oversight</h3>
            <p className="fx-principle-card__body">
              Expanded configuration tracking, approval states, and JSON diffs give
              security reviewers and auditors a clear history of every change.
            </p>
          </div>
          <div className="fx-principle-card">
            <h3 className="fx-principle-card__title">Consistent multi-platform model</h3>
            <p className="fx-principle-card__body">
              Unified point-of-capture policies (Capture, Encrypt, Do not capture) operate
              predictably across web DOM selectors and native mobile view trees.
            </p>
          </div>
        </div>
      </section>

      {/* 8. What I'd Do Differently & Live Links */}
      <section className="mdb-section fx-section" aria-labelledby="ap-reflection-heading">
        <h2 id="ap-reflection-heading" className="mdb-section-title">
          What I’d do differently
        </h2>
        <p className="mdb-body">
          I’d measure the <strong>30-day wait</strong> directly. The 3-hour-to-15-minute
          figure proves the configuration task got dramatically faster, but the core
          business pain was customers waiting weeks to see their data—so tracking elapsed
          time from contract signature to first verified data, before and after, would
          capture the full operational effect. I’d also design explicitly for the edge
          case where automation guesses wrong, making it just as easy for a customer to
          spot and override a bad default as a missing one.
        </p>

        <div className="fx-sources" aria-label="Live product references">
          <span className="fx-sources__label">Live product &amp; security documentation</span>
          <div className="fx-sources__links">
            <a
              href="https://www.quantummetric.com/platform/data-privacy-and-security"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-source-link"
            >
              See the live product: Quantum Metric data privacy &amp; security →
            </a>
            <a
              href="https://www.quantummetric.com/security"
              target="_blank"
              rel="noopener noreferrer"
              className="fx-source-link"
            >
              How Quantum Metric keeps customer data secure →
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
