import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { hrefFor } from '../../hooks/useRoute';
import { UnifiedPortalHero } from './UnifiedPortalHero';
import { PortalNetworkHierarchy } from './PortalNetworkHierarchy';
import { PortalOnboardingFlow } from './PortalOnboardingFlow';
import { PortalBillingConsole } from './PortalBillingConsole';
import { CaseExecutiveSummary } from './CaseExecutiveSummary';

const BRIEF_ITEMS = [
  {
    label: 'Outcome',
    text: 'Brought Equinix’s edge services into one portal with a shared dashboard, navigation and design language. In A/B testing, the redesigned dark navigation reached 85% user satisfaction.',
  },
  {
    label: 'Stakes',
    text: 'Each edge service had its own entry point and its own look. A customer using two or three of them had to learn each one separately, and Equinix had no single place to show a customer everything they owned or could try next.',
  },
  {
    label: 'Scope',
    text: 'A dashboard across MillenniumDB, SmartKey, Edge Metal and Precision Time; network settings and connections for each; documentation and maintenance pages; and a responsive layout for desktop, laptop and tablet.',
  },
  {
    label: 'My role',
    text: 'I owned user flows, information architecture, low- and high-fidelity wireframes and interactive prototypes, and the unified UI system. I designed and built the documentation and maintenance pages in HTML and CSS, with graphics in Illustrator.',
  },
  {
    label: 'Lever',
    text: 'Organize around the customer’s account, not around the product catalog. One dashboard answers “what do I have, what does it cost, and what should I do next?”',
  },
];

const REFRAME_STEPS = [
  {
    lead: 'What I have.',
    body: 'A summary strip at the top: projects, current billing, storage used and nodes in use, across every service.',
  },
  {
    lead: 'My services.',
    body: 'One card per subscribed service, each showing its state the same way: active, free trial with days remaining, or expired, with a single action to view the subscription.',
  },
  {
    lead: 'What to do next.',
    body: '“Get started” cards for trying a service, creating a new deployment and opening documentation, followed by recommended related Equinix services.',
  },
  {
    lead: 'Where it runs.',
    body: 'A map of every service location, color-coded by service.',
  },
];

const DECISIONS = [
  {
    lead: 'A dark navigation bar, tested rather than assumed.',
    body: 'I redesigned the navigation in a dark theme to separate it clearly from the working area of each page. Because it changed the feel of every screen, I validated it with an A/B test; the dark version reached 85% user satisfaction.',
  },
  {
    lead: 'Cards with one shared shape.',
    body: 'Every service, whatever it does, appears as the same card: icon, name, status, days left and one action. This hides what makes each product different on the dashboard, a deliberate trade-off. The details live one click away in each service’s own pages, and the dashboard stays scannable as more services join.',
  },
  {
    lead: 'One action, one behavior, everywhere.',
    body: 'I unified buttons, tables, cards, type sizes and interaction patterns across services, so the same task works the same way in MillenniumDB as in Edge Metal. This took the largest share of my time on the project, and it’s what makes four products feel like one.',
  },
  {
    lead: 'Operations split into steps.',
    body: 'Settings and connections are split into steps grouped by the action being taken, with one consistent direction of flow, so customers don’t face every option at once.',
  },
  {
    lead: 'The unglamorous pages, done properly.',
    body: 'I designed and built the documentation center and the scheduled-maintenance page myself in HTML and CSS. A clear maintenance page, with a support contact and an Equinix illustration, keeps trust intact at the moment the service is down.',
  },
];

const SYSTEM_PILLARS = [
  {
    lead: 'One shell:',
    body: 'the dark left navigation, breadcrumbs and header used across every service.',
  },
  {
    lead: 'One dashboard pattern:',
    body: 'summary cards above the detail, the same structure each service uses on its own pages.',
  },
  {
    lead: 'One set of components:',
    body: 'buttons, tables, cards, type sizes and confirmations defined once and applied everywhere.',
  },
  {
    lead: 'One connection model:',
    body: 'the network-settings hierarchy that each service’s connection flow follows.',
  },
];

const OUTCOMES = [
  {
    lead: '85% user satisfaction',
    body: 'with the dark navigation in A/B testing, which more clearly separated navigation from the customer’s working space.',
  },
  {
    lead: 'One account view.',
    body: 'Projects, billing, storage, nodes, subscriptions, trials and locations across all services on a single dashboard.',
  },
  {
    lead: 'The same action works the same way everywhere.',
    body: 'A unified style and consistent flows made the experience simpler, faster and more predictable across services.',
  },
  {
    lead: 'Room to grow.',
    body: 'New services fit into the existing cards, navigation and settings hierarchy.',
  },
];

const TOOLS = [
  {
    id: 'moqups',
    name: 'Moqups',
    role: 'User flows and low-fidelity wireframes',
    logos: [{ src: '/images/case/millenniumdb/tools/moqups.svg', alt: 'Moqups logo' }],
  },
  {
    id: 'figma',
    name: 'Figma',
    role: 'High-fidelity wireframes and prototypes',
    logos: [{ src: '/images/case/millenniumdb/tools/figma.svg', alt: 'Figma logo' }],
  },
  {
    id: 'adobe',
    name: 'Adobe Photoshop & Adobe Illustrator',
    role: 'Graphics and Equinix illustrations',
    logos: [
      { src: '/images/case/millenniumdb/tools/photoshop.svg', alt: 'Adobe Photoshop logo' },
      { src: '/images/case/millenniumdb/tools/illustrator.svg', alt: 'Adobe Illustrator logo' },
    ],
  },
  {
    id: 'code',
    name: 'HTML, CSS',
    role: 'UI elements, documentation and maintenance pages',
    logos: [
      { src: '/images/case/millenniumdb/tools/html5-badge.svg', alt: 'HTML5 logo' },
      { src: '/images/case/millenniumdb/tools/css3-badge.svg', alt: 'CSS3 logo' },
    ],
  },
];

const RELATED_LINKS = [
  {
    label: 'Equinix launches SmartKey',
    meta: 'Press release',
    href: 'https://investor.equinix.com/news-events/press-releases/detail/228/equinix-enhances-its-global-platform-with-new-cloud',
  },
  {
    label: 'Equinix unveils Equinix Metal',
    meta: 'Press release',
    href: 'https://newsroom.equinix.com/2020-10-06-Equinix-Unveils-Fully-Automated-and-Interconnected-Bare-Metal-Service',
  },
  {
    label: 'Equinix Precision Time',
    meta: 'Product datasheet',
    href: 'https://www.equinix.com/resources/data-sheets/equinix-precision-time',
  },
];

export const UnifiedPortalCase: React.FC = () => {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption: string } | null>(null);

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
          Equinix · Edge Services Portal, one home for Equinix’s edge products
        </span>
        <h1 id="case-page-title" className="mdb-title">
          Four services, one front door
        </h1>

        <CaseExecutiveSummary
          outcome="Unified 4 edge services into one portal; dark navigation reached 85% satisfaction in A/B testing."
          role="Product Design Lead (IA, unified UI system, HTML/CSS docs & maintenance pages)."
          scope="Cross-service dashboard, 5-level network hierarchy, onboarding, billing & responsive layouts."
          lever="Organize around the customer’s account, not the product catalog — one dashboard answers what they run, what it costs, and what to do next."
          fullBrief={BRIEF_ITEMS}
          footer={
            <p className="pt-live-link">
              <span>Services in the portal:</span>{' '}
              <a href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-precision-time' })}>
                Precision Time
              </a>
              {' · '}
              <a href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-edge-metal' })}>
                Equinix Metal
              </a>
              {' · '}
              <a href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-millenniumdb' })}>
                MillenniumDB
              </a>
              {' · '}
              <a
                href={RELATED_LINKS[0].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                SmartKey
              </a>
            </p>
          }
        />
      </header>

      {/* Hero: Modernized Interactive Responsive Portal Dashboard */}
      <UnifiedPortalHero />

      {/* The problem */}
      <section className="mdb-section" aria-labelledby="ep-problem-heading">
        <h2 id="ep-problem-heading" className="mdb-section-title">
          The problem
        </h2>
        <div className="mdb-prose">
          <p>
            Equinix was building a family of edge services: MillenniumDB, a distributed database; SmartKey, encryption key management; Edge Metal, bare metal servers; and Precision Time, time synchronization. Each was designed and launched on its own, with its own console.
          </p>
          <p>
            For a customer, that meant separate places to log in, check usage, track trials and subscriptions, and configure network connections, with different layouts and slightly different behavior in each. Nothing showed the whole account: how many projects, what it all cost, how much storage was used, or where services were running.
          </p>
          <p>
            Network settings were the hardest part. Each service connected differently: MillenniumDB to a public cloud or to Equinix colocation, then to a provider such as AWS or Google Cloud, then through its own configuration steps. The other services had their own paths. Left as separate flows, customers would face the same kind of decision four different ways.
          </p>
        </div>
      </section>

      {/* The reframe */}
      <section className="mdb-section" aria-labelledby="ep-reframe-heading">
        <h2 id="ep-reframe-heading" className="mdb-section-title">
          The reframe
        </h2>
        <div className="mdb-prose">
          <p>
            I reframed the portal from “a menu of Equinix products” to “the customer’s account at a glance.” Customers don’t think in product lines; they think about what they’re running, what it costs, and what to do next. So the dashboard is built in that order:
          </p>
          <ol className="mdb-list em-ol">
            {REFRAME_STEPS.map((step) => (
              <li key={step.lead}>
                <strong>{step.lead}</strong> {step.body}
              </li>
            ))}
          </ol>
          <p>
            The same idea shaped network settings. I mapped every service’s connection path into one hierarchy, from network settings to service, then cloud or colocation, then provider, then configuration. Cloud connections ended in the same two-step setup, so connecting MillenniumDB to AWS or Google Cloud followed one pattern, and other services could plug into the same structure.
          </p>
        </div>

        {/* Interactive Network Settings Hierarchy */}
        <PortalNetworkHierarchy />
      </section>

      {/* Key decisions and trade-offs */}
      <section className="mdb-section" aria-labelledby="ep-decisions-heading">
        <h2 id="ep-decisions-heading" className="mdb-section-title">
          Key decisions and trade-offs
        </h2>
        <div className="mdb-prose mdb-decisions">
          {DECISIONS.map((item) => (
            <p key={item.lead}>
              <strong>{item.lead}</strong> {item.body}
            </p>
          ))}
        </div>

        {/* Public Equinix Edge Services Homepage & Product Catalog */}
        <figure className="pt-media-card">
          <div className="em-console-frame">
            <div className="em-chrome">
              <div className="em-chrome__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="em-chrome__url">
                <span>edge.equinix.com</span>
              </div>
              <span className="em-chrome__hint">Click to view full page</span>
            </div>
            <button
              type="button"
              className="ep-page-preview-btn ep-page-preview-btn--catalog"
              onClick={() =>
                setLightbox({
                  src: '/assets/aistudio/Homepage_58e64332.png',
                  alt: 'Equinix Edge Services public homepage and Product Catalog showcasing Network Edge, IBX SmartView, MillenniumDB, Smart Key, Edge Metal, and Project Chronos.',
                  caption:
                    'Equinix Edge Services storefront and Product Catalog uniting Network Edge, IBX SmartView, MillenniumDB, Smart Key, Edge Metal, and Project Chronos under one front door.',
                })
              }
              aria-label="Inspect full Equinix Edge Services homepage and product catalog"
            >
              <img
                src="/assets/aistudio/Homepage_58e64332.png"
                alt="Equinix Edge Services public homepage and Product Catalog showcasing Network Edge, IBX SmartView, MillenniumDB, Smart Key, Edge Metal, and Project Chronos."
                className="ep-page-preview-img"
                referrerPolicy="no-referrer"
              />
              <span className="ep-page-preview-fade" aria-hidden="true">
                <span>Inspect full storefront &amp; catalog ↗</span>
              </span>
            </button>
          </div>
          <figcaption className="mdb-caption">
            <strong>Public front door &amp; product catalog.</strong> Brings Network Edge, IBX SmartView, MillenniumDB, Smart Key, Edge Metal, and Project Chronos into one storefront before sign-up (click to view the full page).
          </figcaption>
        </figure>

        {/* Interactive ESOP Unified Registration Flow */}
        <PortalOnboardingFlow />

        {/* Modernized Browser-Framed Scheduled Maintenance Page (authentic artwork without dated iMac bezel) */}
        <figure className="pt-media-card">
          <div className="em-console-frame">
            <div className="em-chrome">
              <div className="em-chrome__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="em-chrome__url">
                <span>edge.equinix.com/maintenance</span>
              </div>
              <span className="em-chrome__hint">HTML &amp; CSS + Illustrator</span>
            </div>
            <button
              type="button"
              className="ep-maintenance-btn"
              onClick={() =>
                setLightbox({
                  src: '/images/case/edge-portal/maintenance-screen.png',
                  alt: 'Equinix Edge Services Scheduled Maintenance page featuring clear downtime notice, direct es-support@equinix.com contact, and custom isometric Equinix crane illustration.',
                  caption:
                    'Scheduled Maintenance page designed and coded in HTML and CSS with a custom Equinix isometric illustration to keep customer trust intact during downtime.',
                })
              }
              aria-label="Inspect full-resolution Scheduled Maintenance page"
            >
              <img
                src="/images/case/edge-portal/maintenance-screen.png"
                alt="Equinix Edge Services Scheduled Maintenance page featuring clear downtime notice, direct es-support@equinix.com contact, and custom isometric Equinix crane illustration."
                className="pt-media-img"
              />
            </button>
          </div>
          <figcaption className="mdb-caption">
            <strong>Scheduled maintenance, designed to preserve trust.</strong> Built in HTML and CSS with a custom Equinix crane illustration and direct support contact when a service is offline (click to zoom).
          </figcaption>
        </figure>
      </section>

      {/* The system behind it */}
      <section className="mdb-section" aria-labelledby="ep-system-heading">
        <h2 id="ep-system-heading" className="mdb-section-title">
          The system behind it
        </h2>
        <div className="mdb-prose">
          <p>
            The portal is where my work across Equinix’s edge services came together. I had designed{' '}
            <a
              className="pt-inline-link"
              href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-millenniumdb' })}
            >
              MillenniumDB
            </a>
            ,{' '}
            <a
              className="pt-inline-link"
              href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-precision-time' })}
            >
              Precision Time
            </a>{' '}
            and the{' '}
            <a
              className="pt-inline-link"
              href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-edge-metal' })}
            >
              Edge Metal prototype
            </a>{' '}
            individually; the portal turned their shared parts into one system:
          </p>
          <ul className="mdb-list">
            {SYSTEM_PILLARS.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
          <p>
            The result is a portal where adding a new edge service means adding a card and a branch to the settings tree, not designing a new console.
          </p>
        </div>

        {/* Interactive Unified Tenant & Project Billing Console */}
        <PortalBillingConsole />
      </section>

      {/* Outcome */}
      <section className="mdb-section" aria-labelledby="ep-outcome-heading">
        <h2 id="ep-outcome-heading" className="mdb-section-title">
          Outcome
        </h2>
        <div className="mdb-prose">
          <p>
            The Edge Services Portal gave customers one place to see and manage every Equinix edge service they used.
          </p>
          <ul className="mdb-list">
            {OUTCOMES.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What I'd do differently */}
      <section className="mdb-section" aria-labelledby="ep-retro-heading">
        <h2 id="ep-retro-heading" className="mdb-section-title">
          What I’d do differently
        </h2>
        <div className="mdb-prose">
          <p>
            The 85% result told us the dark navigation worked, but not how much the unified portal changed behavior overall. I would set up measures before launch, such as time to find a service’s settings, trial-to-subscription conversion from the dashboard, and support requests about navigation, so the case for consolidation rested on more than one test.
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="mdb-section mdb-section--tools" aria-labelledby="ep-tools-heading">
        <h2 id="ep-tools-heading" className="mdb-section-title">
          Tools
        </h2>
        <ul className="mdb-tools-grid">
          {TOOLS.map((tool) => (
            <li key={tool.id} className="mdb-tool">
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
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Related articles & product pages */}
      <section className="mdb-section" aria-labelledby="ep-press-heading">
        <h2 id="ep-press-heading" className="mdb-section-title">
          Related articles &amp; product pages
        </h2>
        <div className="mdb-prose">
          <ul className="mdb-list">
            {RELATED_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  className="pt-inline-link"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label} <span aria-hidden="true">↗</span>
                </a>{' '}
                <span className="ep-link-meta">({item.meta})</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Fullscreen Image Lightbox */}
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
