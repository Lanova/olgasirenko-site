import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MillenniumScrollReveal } from './MillenniumScrollReveal';
import { MillenniumArchitectureDiagram } from './MillenniumArchitectureDiagram';
import { MillenniumStyleGuide } from './MillenniumStyleGuide';
import { MillenniumConsoleStates } from './MillenniumConsoleStates';
import { MillenniumCreateUniverse } from './MillenniumCreateUniverse';
import { CaseExecutiveSummary } from './CaseExecutiveSummary';

const BRIEF_ITEMS = [
  {
    label: 'Outcome',
    text: 'Designed and shipped the console, cloud-connection flow, marketing site and brand for MillenniumDB’s Beta. Trusted customers could connect a globally distributed database to their cloud in a guided flow with far less typing.',
  },
  {
    label: 'Stakes',
    text: 'Equinix was launching a first-party database into a crowded category, where partner products in its own catalog made the same promise. The product had to feel as trustworthy as the data centers behind it on the first screen.',
  },
  {
    label: 'Scope',
    text: 'Three surfaces (console dashboard, connection and network settings, responsive marketing site for desktop, tablet and mobile), plus the logo and Beta launch banner.',
  },
  {
    label: 'My role',
    text: 'I owned information architecture, user flows, wireframes through interactive prototypes, the UI system and its CSS, the marketing site, and the brand. I worked directly with engineering on implementation and load performance.',
  },
  {
    label: 'Lever',
    text: 'Geography became the interface. Where data lives was the first thing customers saw and chose, not a field buried in a form.',
  },
];

const REFRAME_POINTS = [
  {
    lead: 'A map-first dashboard.',
    body: 'It opens on Equinix data center locations and the customer’s connected nodes, with key data in charts and notification cards beside it. The state of a distributed system reads at a glance.',
  },
  {
    lead: 'Connection as a journey, not a form.',
    body: 'I split connecting to a cloud into steps grouped by the decision being made, so each screen asks one kind of question.',
  },
  {
    lead: 'Confirm, don’t retype.',
    body: 'Wherever the system already knew a value, I prefilled it. Customers confirmed instead of retyping, which removed repeated entry and the mistyped network values that cause real failures on infrastructure products.',
  },
  {
    lead: 'Optional settings on request.',
    body: 'Advanced options appear only when chosen, keeping the default path short for most customers.',
  },
];

const DECISIONS = [
  {
    lead: 'Map first, at the cost of density.',
    body: 'A map makes residency and spread visible, which mattered most for a new category built on geography. The trade-off is that a map holds less detail than a list, so I paired it with data cards for health and notifications rather than asking the map to carry everything.',
  },
  {
    lead: 'Steps over a single settings page.',
    body: 'Steps cut errors and guided first-time users through an unfamiliar setup. They can slow down experts who already know every value, so I hid optional fields instead of removing them: experts lose a click, not a capability.',
  },
  {
    lead: 'Prefill only where it’s safe.',
    body: 'Prefilling is only as good as the defaults behind it. I worked with engineering to settle which values the system could reliably supply, so the shortcut never introduced wrong configuration.',
  },
  {
    lead: 'Designed for implementation speed.',
    body: 'Rather than handing over static mockups, I wrote the style guide and the CSS for UI elements myself. Engineers could build without re-interpreting designs, and we kept pages within fast load times.',
  },
  {
    lead: 'Corporate brand over a standalone identity.',
    body: 'After several logo iterations, I chose a mark built on Equinix’s corporate colors and typeface over directions that gave the product its own look. A Beta from Equinix needed Equinix’s credibility, and the mark still had to read as a globally distributed database at icon size.',
  },
];

const OUTCOMES = [
  {
    lead: 'Simpler, faster setup.',
    body: 'The stepwise, prefilled connection and network-settings flow made connecting to the cloud faster and cut repeated typing.',
  },
  {
    lead: 'Strong response to the product page.',
    body: 'The new page drew widespread positive reactions and actionable responses from users, and the calls to action placed through the page increased engagement.',
  },
  {
    lead: 'A mark that explains itself.',
    body: 'The logo was easy to recognize, and its meaning, a database distributed across the globe, read at a glance.',
  },
];

const TOOLS = [
  {
    id: 'moqups',
    name: 'Moqups',
    role: 'User flow, low-fi wireframes',
    logos: [
      { src: '/images/case/millenniumdb/tools/moqups.svg', alt: 'Moqups logo' },
    ],
  },
  {
    id: 'figma',
    name: 'Figma',
    role: 'High-fidelity wireframes, prototypes',
    logos: [
      { src: '/images/case/millenniumdb/tools/figma.svg', alt: 'Figma logo' },
    ],
  },
  {
    id: 'adobe',
    name: 'Adobe Photoshop & Adobe Illustrator',
    role: 'Logo and banner',
    logos: [
      { src: '/images/case/millenniumdb/tools/photoshop.svg', alt: 'Adobe Photoshop logo' },
      { src: '/images/case/millenniumdb/tools/illustrator.svg', alt: 'Adobe Illustrator logo' },
    ],
  },
  {
    id: 'code',
    name: 'HTML, CSS',
    role: 'UI development & UI elements',
    logos: [
      { src: '/images/case/millenniumdb/tools/html5-badge.svg', alt: 'HTML5 logo' },
      { src: '/images/case/millenniumdb/tools/css3-badge.svg', alt: 'CSS3 logo' },
    ],
  },
];

export const MillenniumDBCase: React.FC = () => {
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
          Equinix · MillenniumDB · Beta
        </span>
        <h1 id="case-page-title" className="mdb-title">
          Globally scalable database service at the Edge
        </h1>
        <p className="case-page__dek">
          Making a brand-new edge database legible: designing setup around where data lives.
        </p>

        <CaseExecutiveSummary
          outcome="Shipped MillenniumDB Beta console, cloud-connection flow, marketing site, trial flow & brand."
          role="Product Design Lead (IA, prototypes, UI system & CSS, marketing site & brand)."
          scope="Map-first console, prefilled connection wizard, CSS design system & responsive Beta launch."
          lever="Geography became the interface — where data lives was the first thing customers saw and chose, not a field buried in a form."
          fullBrief={BRIEF_ITEMS}
        />
      </header>

      {/* Hero: Map-First Dashboard with Sketch -> Low-Fi -> High-Fi Scroll Wipe */}
      <MillenniumScrollReveal />

      {/* The problem */}
      <section className="mdb-section" aria-labelledby="mdb-problem-heading">
        <h2 id="mdb-problem-heading" className="mdb-section-title">
          The problem
        </h2>
        <div className="mdb-prose">
          <p>
            MillenniumDB was Equinix’s own edge database: fully managed, strongly consistent, SQL and NoSQL, spread across Equinix metros worldwide. Customers could run applications inside Equinix or in public clouds over low-latency private links, and ingest data close to its source to stay inside GDPR boundaries. (It’s unrelated to the open-source graph database with a similar name.)
          </p>
          <p>
            No existing console had a pattern for this. The capabilities arrived as a list of settings: regions, nodes, network links, credentials. Left that way, the experience would have been a long configuration form that asked customers to understand a distributed system before they could use it, and gave them no way to see whether their data was where they needed it to be.
          </p>
          <p>
            The brief asked for a unified experience on the Equinix style guide, a fast workflow for connecting to the cloud, guidance through setup, a recognizable logo, and launch marketing. The harder question underneath was what a customer should see and decide first.
          </p>
        </div>

        <MillenniumArchitectureDiagram />
      </section>

      {/* The reframe */}
      <section className="mdb-section" aria-labelledby="mdb-reframe-heading">
        <h2 id="mdb-reframe-heading" className="mdb-section-title">
          The reframe
        </h2>
        <div className="mdb-prose">
          <p>
            I reframed setup from “configure a database” to “decide where your data lives.” For this product, geography was the value: latency, consistency and GDPR compliance all followed from which metros held which nodes. So I made location the primary object of the interface instead of one field among many.
          </p>
          <p>That one decision organized the rest of the product:</p>
          <ul className="mdb-list">
            {REFRAME_POINTS.map((pt) => (
              <li key={pt.lead}>
                <strong>{pt.lead}</strong> {pt.body}
              </li>
            ))}
          </ul>
        </div>

        {/* Focused single visual: Stepwise connection flow */}
        <figure className="mdb-media-card mdb-media-card--wide">
          <button
            type="button"
            className="mdb-media-btn mdb-media-btn--wide mdb-media-btn--device"
            onClick={() =>
              setLightbox({
                src: '/images/case/millenniumdb/desktop-network.webp',
                alt: 'Stepwise Network Settings wizard showing ECX Config, Router Config, Preview, and Submitted steps with prefilled IP values.',
                caption:
                  'Stepwise connection flow (ECX Config → Router Config → Preview → Submitted) with prefilled peering IPs and contextual IP range selection.',
              })
            }
            aria-label="Zoom stepwise connection flow"
          >
            <img
              src="/images/case/millenniumdb/desktop-network.webp"
              alt="Stepwise Network Settings wizard showing ECX Config, Router Config, Preview, and Submitted steps with prefilled IP values."
              className="mdb-media-img"
              referrerPolicy="no-referrer"
            />
          </button>
          <figcaption className="mdb-caption">
            <strong>Stepwise connection flow.</strong> Grouped by decision (ECX Config → Router Config → Preview → Submitted) with known network values prefilled so customers confirm rather than retype.
          </figcaption>
        </figure>

        {/* Interactive 3-step Create Universe wizard */}
        <MillenniumCreateUniverse />
      </section>

      {/* Key decisions and trade-offs */}
      <section className="mdb-section" aria-labelledby="mdb-decisions-heading">
        <h2 id="mdb-decisions-heading" className="mdb-section-title">
          Key decisions and trade-offs
        </h2>
        <div className="mdb-prose mdb-decisions">
          {DECISIONS.map((item) => (
            <p key={item.lead}>
              <strong>{item.lead}</strong> {item.body}
            </p>
          ))}
        </div>

        <MillenniumConsoleStates onZoom={(item) => setLightbox(item)} />
      </section>

      {/* The system and the brand */}
      <section className="mdb-section" aria-labelledby="mdb-system-heading">
        <h2 id="mdb-system-heading" className="mdb-section-title">
          The system and the brand
        </h2>
        <div className="mdb-prose">
          <p>
            I built a unified UI system for the product on the Equinix style guide: color, typography, components and behavior patterns, with one consistent flow direction across every screen. Shipping it as a style guide plus CSS meant engineering inherited decisions, not pictures, and the console stayed consistent as screens were added.
          </p>
          <p>
            The marketing site gave customers an introduction to the service, a path to trials and subscriptions, and a clear account of the installation process. I placed calls to action at each point a reader might be ready to act, and designed layouts for desktop, tablet and mobile.
          </p>
          <p>
            For the Beta launch, I designed a banner that expressed the idea of one database scaled across the world. It went to trusted customers alongside the release, and the logo served as both the product icon and its name throughout development.
          </p>
        </div>

        {/* Component & Color Sheet (improved style file) */}
        <MillenniumStyleGuide />

        {/* Uncramped 2-tier brand showcase: Logo + Beta Banner on top, Responsive Marketing Site generously below */}
        <div className="mdb-brand-showcase">
          <div className="mdb-brand-pair">
            <figure className="mdb-brand-card">
              <div className="mdb-brand-card__frame mdb-brand-card__frame--logo">
                <img
                  src="/images/case/millenniumdb/logo.webp"
                  alt="Project MillenniumDB Beta logo pairing a global connected sphere and stacked database cylinder in Equinix red."
                  className="mdb-logo-img"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="mdb-caption">
                <strong>Product mark.</strong> Built on Equinix corporate colors and type, scaling down cleanly to icon size.
              </figcaption>
            </figure>

            <figure className="mdb-brand-card">
              <div className="mdb-brand-card__frame mdb-brand-card__frame--banner">
                <img
                  src="/images/case/millenniumdb/banner.webp"
                  alt="Project MillenniumDB Beta is live launch banner with illuminated global red network topology."
                  className="mdb-banner-img"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="mdb-caption">
                <strong>Beta launch banner.</strong> Shared with trusted customers alongside the release.
              </figcaption>
            </figure>
          </div>

          <figure className="mdb-brand-card">
            <div className="em-console-frame">
              <div className="em-chrome">
                <div className="em-chrome__dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="em-chrome__url">
                  <span>edge.equinix.com/products/millenniumdb</span>
                </div>
                <span className="em-chrome__hint">Click to view full page</span>
              </div>
              <button
                type="button"
                className="ep-page-preview-btn"
                onClick={() =>
                  setLightbox({
                    src: '/assets/aistudio/Product_Page_-_MDB_64ee8d82.png',
                    alt: 'Project MillenniumDB Beta desktop product landing page featuring the hero banner, Get Started in 3 Easy Steps, 21-day Free Trial card, and Why Choose Us feature grid.',
                    caption:
                      'Project MillenniumDB Beta product page pairing a 3-step onboarding summary, a 21-day free trial offer, and core distributed database capabilities.',
                  })
                }
                aria-label="Inspect full MillenniumDB product landing page"
              >
                <img
                  src="/assets/aistudio/Product_Page_-_MDB_64ee8d82.png"
                  alt="Project MillenniumDB Beta desktop product landing page featuring the hero banner, Get Started in 3 Easy Steps, 21-day Free Trial card, and Why Choose Us feature grid."
                  className="ep-page-preview-img"
                  referrerPolicy="no-referrer"
                />
                <span className="ep-page-preview-fade" aria-hidden="true">
                  <span>Inspect full landing page ↗</span>
                </span>
              </button>
            </div>
            <figcaption className="mdb-caption">
              <strong>Product landing page.</strong> Introduces MillenniumDB Beta in three steps alongside a 21-day free trial and core capabilities grid (click to scroll the full page).
            </figcaption>
          </figure>

          {/* 3-step self-serve free trial sign-up flow */}
          <figure className="mdb-brand-card">
            <div className="mdb-trial-strip">
              {[
                {
                  step: '01',
                  label: 'Email capture',
                  src: '/assets/aistudio/Trial_-_Email_3_47f04301.png',
                  alt: 'MillenniumDB free trial email entry screen with monochrome architectural photography and Equinix red circle overlay.',
                  caption:
                    'Step 1 — Email capture: single-field entry right after clicking Start Free Trial on the product page, paired with Equinix monochrome architecture and red geometric framing.',
                },
                {
                  step: '02',
                  label: 'Edge Services sign-in',
                  src: '/assets/aistudio/Trial_-_Sign_in_2_3038aad8.png',
                  alt: 'Sign in to Edge Services screen for existing Equinix accounts continuing into the MillenniumDB trial.',
                  caption:
                    'Step 2 — Identity check: returning Edge Services users sign in directly without re-entering company or billing details.',
                },
                {
                  step: '03',
                  label: 'Order confirmation',
                  src: '/assets/aistudio/Trial_-_Success_3_8e0e75dd.png',
                  alt: 'MillenniumDB free trial order confirmation screen explaining up-to-one-hour account provisioning and welcome email instructions.',
                  caption:
                    'Step 3 — Async provisioning handoff: confirms the free trial order, sets realistic timing (up to an hour), and links straight to active subscriptions.',
                },
              ].map((item) => (
                <div key={item.step} className="mdb-trial-card">
                  <div className="mdb-trial-card__head">
                    <span className="mdb-trial-card__step">{item.step}</span>
                    <span className="mdb-trial-card__label">{item.label}</span>
                  </div>
                  <button
                    type="button"
                    className="mdb-trial-card__btn"
                    onClick={() =>
                      setLightbox({
                        src: item.src,
                        alt: item.alt,
                        caption: item.caption,
                      })
                    }
                    aria-label={`Inspect trial flow step ${item.step}: ${item.label}`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="mdb-trial-card__img"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                </div>
              ))}
            </div>
            <figcaption className="mdb-caption">
              <strong>Self-serve trial sign-up flow.</strong> Extends the product page’s monochrome architectural art direction across email capture, Edge Services sign-in, and async provisioning confirmation (click any step to inspect).
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Outcome */}
      <section className="mdb-section" aria-labelledby="mdb-outcome-heading">
        <h2 id="mdb-outcome-heading" className="mdb-section-title">
          Outcome
        </h2>
        <div className="mdb-prose">
          <p>
            The Beta shipped to trusted customers with a new console, connection flow, marketing site and brand.
          </p>
          <ul className="mdb-list">
            {OUTCOMES.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
          <p className="mdb-note">
            These results come from Beta feedback rather than measured analytics.
          </p>
        </div>
      </section>

      {/* What I'd do differently */}
      <section className="mdb-section" aria-labelledby="mdb-retro-heading">
        <h2 id="mdb-retro-heading" className="mdb-section-title">
          What I’d do differently
        </h2>
        <div className="mdb-prose">
          <p>
            I would push to instrument the Beta from day one: connection completion, time to first connected node, and sign-ups from the marketing page. Qualitative feedback confirmed the direction, but numbers would have shown which part of the reframe did the most work and made the case for carrying the pattern further.
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="mdb-section mdb-section--tools" aria-labelledby="mdb-tools-heading">
        <h2 id="mdb-tools-heading" className="mdb-section-title">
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
