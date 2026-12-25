import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { hrefFor } from '../../hooks/useRoute';
import { PrecisionTimeStates } from './PrecisionTimeStates';
import { CaseExecutiveSummary } from './CaseExecutiveSummary';

const LIVE_PRODUCT_URL =
  'https://www.equinix.com/resources/data-sheets/equinix-precision-time';
const LAUNCH_PRESS_RELEASE_URL =
  'https://investor.equinix.com/news-events/press-releases/detail/60/finance-online-gaming-broadcast-and-other';

const BRIEF_ITEMS = [
  {
    label: 'Outcome',
    text: 'Took Precision Time from a single monitoring page to a full self-service portal: dashboard, setup, device management, license management, accounts, availability map and help center. Six new pages, designed and largely built by me, launched publicly with the service in March 2021.',
  },
  {
    label: 'Stakes',
    text: 'Precision Time sells to finance, gaming, broadcast and other latency-sensitive businesses, where timestamps carry regulatory weight. Customers had to be able to see that their time was right, device by device, and act on it without a support ticket.',
  },
  {
    label: 'Scope',
    text: 'One product, seven areas, a responsive marketing site for desktop, tablet and mobile, and a UI shell aligned with the other Equinix Edge services I was designing.',
  },
  {
    label: 'My role',
    text: 'Two hats. As designer, I owned information architecture, navigation, flows, wireframes through prototypes, and the marketing site. As UI developer, I built the dashboard, the interactive tables and the map in HTML, CSS, JavaScript and D3. I built device and license management with an engineer and a database expert.',
  },
  {
    label: 'Lever',
    text: 'Treat time as something customers must be able to verify, not just receive. Every page answers “is my time correct, and where isn’t it?”',
  },
];

const REFRAME_POINTS = [
  {
    lead: 'Dashboard: verify.',
    body: 'Offset over time for each device, filterable by protocol, status, device and time interval, with the service-level threshold drawn on the chart so a reading has meaning.',
  },
  {
    lead: 'Manage Devices: find and act.',
    body: 'Every device’s location, protocol, operating system, version and status in one table, with each row expanding into offset statistics for the last 30 minutes, hour and day.',
  },
  {
    lead: 'Setup: onboard.',
    body: 'Choose a client (Linux PTP, Linux NTP, Windows NTP, hardware port), copy the license key, follow the guide, and land on the dashboard once traffic arrives.',
  },
  {
    lead: 'Licenses, accounts and the map: run the service.',
    body: 'See plans and usage per tenant, change plans, manage users, and see current and upcoming locations.',
  },
  {
    lead: 'Help Center: answer it yourself.',
    body: 'Installation guides and FAQs inside the product.',
  },
];

const DECISIONS = [
  {
    lead: 'Replace the misleading view with honest charts.',
    body: 'I removed the original representation of the data and rebuilt it as time-series graphs of offset with the threshold line drawn in, plus a compact overview strip beneath for the full period. A chart in nanoseconds is less friendly than a single green light. But a green light can hide drift, and these customers need to see it.',
  },
  {
    lead: 'Tables that do work, not just display it.',
    body: 'A fleet can run to many devices, so I chose dense tables over cards. They support search, sort, single and multi-select, edit, copy and delete, plus a row that expands into offset statistics. That density costs some approachability for new users, which I offset with a guided setup flow and the Help Center.',
  },
  {
    lead: 'Confirm before anything destructive.',
    body: 'Deleting devices shows exactly how many are selected and asks for confirmation. Plan changes and other actions return a clear confirmation message. In a service tied to compliance, an accidental removal is costly.',
  },
  {
    lead: 'A left navigation built for growth.',
    body: 'Moving from one page to seven areas needed a structure that could take more. I modeled the information architecture into a persistent left-side navigation, so new features had a home without redesigning the shell.',
  },
  {
    lead: 'Build it myself where the risk was highest.',
    body: 'I prototyped and built the interactive pieces, the tables and the zoomable map of current and upcoming locations, in JavaScript and D3. That kept what shipped faithful to the design and let us test performance and loading time on real components, not mockups.',
  },
];

const OUTCOMES = [
  {
    lead: 'Time customers can verify.',
    body: 'The dashboard gives direct access to offset metrics, filtered by device, protocol, status and period, with the threshold in view.',
  },
  {
    lead: 'A fleet on one screen.',
    body: 'Device and license tables show large amounts of information at once; search, filters, selection and expandable rows get to detail in one click.',
  },
  {
    lead: 'Self-service where there was none.',
    body: 'Setup, plan changes, account management, the availability map and the Help Center let customers act without going through support.',
  },
  {
    lead: 'Faster to navigate.',
    body: 'The left navigation gave every feature a fixed place and room for the product to grow.',
  },
];

const TOOLS = [
  {
    id: 'figma',
    name: 'Figma',
    role: 'Wireframes and prototypes',
    logos: [
      { src: '/images/case/millenniumdb/tools/figma.svg', alt: 'Figma logo' },
    ],
  },
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    role: 'Icons and visual UI elements',
    logos: [
      { src: '/images/case/millenniumdb/tools/illustrator.svg', alt: 'Adobe Illustrator logo' },
    ],
  },
  {
    id: 'html-css',
    name: 'HTML, CSS',
    role: 'Static UI',
    logos: [
      { src: '/images/case/millenniumdb/tools/html5-badge.svg', alt: 'HTML5 logo' },
      { src: '/images/case/millenniumdb/tools/css3-badge.svg', alt: 'CSS3 logo' },
    ],
  },
  {
    id: 'js-d3',
    name: 'JavaScript, D3',
    role: 'Tables, charts and map',
    logos: [
      { src: '/images/case/precision-time/tools/javascript.svg', alt: 'JavaScript logo' },
      { src: '/images/case/precision-time/tools/d3.svg', alt: 'D3.js logo' },
    ],
  },
];

export const PrecisionTimeCase: React.FC = () => {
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
          Equinix · Edge Precision Time (codename Project Chronos), PTP and NTP time-as-a-service
        </span>
        <h1 id="case-page-title" className="mdb-title">
          Precise time, made provable
        </h1>
        <p className="pt-live-link">
          <span>See the live product:</span>{' '}
          <a
            href={LIVE_PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Equinix Precision Time <span aria-hidden="true">→</span>
          </a>
        </p>

        <CaseExecutiveSummary
          outcome="Expanded 1 status page into a 7-area self-service portal; launched publicly in March 2021."
          role="Product Design Lead & UI Developer (IA, flows, HTML/CSS, JS & D3)."
          scope="7 portal areas, responsive marketing site & shared Equinix Edge shell."
          lever="Treat time as something customers must verify, not just receive — every page answers “is my time correct, and where isn’t it?”"
          fullBrief={BRIEF_ITEMS}
        />
      </header>

      {/* Hero: Layered Dashboard, Setup, and Availability Map Composite */}
      <figure className="pt-hero">
        <button
          type="button"
          className="pt-media-btn pt-media-btn--hero"
          onClick={() =>
            setLightbox({
              src: '/assets/aistudio/top_46da0d0d.png',
              alt: 'Equinix Precision Time portal screens showing the nanosecond offset time-series dashboard, four-client Service Setup and Initialization cards with copyable license key, and the global availability map.',
              caption:
                'Equinix Precision Time self-service portal: nanosecond offset dashboard with SLT threshold, guided Linux/Windows/Hardware client setup, and global availability map.',
            })
          }
          aria-label="Inspect full-resolution Equinix Precision Time portal overview"
        >
          <img
            src="/assets/aistudio/top_46da0d0d.png"
            alt="Equinix Precision Time portal screens showing the nanosecond offset time-series dashboard, four-client Service Setup and Initialization cards with copyable license key, and the global availability map."
            className="pt-media-img"
          />
        </button>
        <figcaption className="mdb-caption">
          <strong>Three core surfaces in one portal.</strong> Nanosecond offset verification on the Dashboard, guided client Setup with copyable license keys, and the global availability Map (click to inspect full resolution).
        </figcaption>
      </figure>

      {/* The problem */}
      <section className="mdb-section" aria-labelledby="pt-problem-heading">
        <h2 id="pt-problem-heading" className="mdb-section-title">
          The problem
        </h2>
        <div className="mdb-prose">
          <p>
            Equinix Precision Time delivers PTP and NTP time synchronization as a service. Equinix runs the GPS antennas, receivers and grandmaster clocks, and delivers time over its Fabric network instead of the public internet. Its buyers include trading firms, where regulations such as MiFID II require timestamps accurate to 100 microseconds, as well as online gaming, broadcast and manufacturing.
          </p>
          <p>
            When I joined, the customer-facing product was a single page. It showed time-offset data in a way that could mislead: a customer couldn’t easily tell which device had drifted, over what period, or whether that mattered. There was no place to add a device, manage licenses, change plans, see which locations were available, or find installation help.
          </p>
          <p>
            The brief asked to unify the experience with the Equinix style guide, expand the product with new features, visualize dashboard data, simplify tables and build the UI elements. The real question underneath was what a customer running time-critical systems needs to see and do on their own.
          </p>
        </div>
      </section>

      {/* The reframe */}
      <section className="mdb-section" aria-labelledby="pt-reframe-heading">
        <h2 id="pt-reframe-heading" className="mdb-section-title">
          The reframe
        </h2>
        <div className="mdb-prose">
          <p>
            I reframed the product from “a page that shows time” to “a place to prove your time is right, and fix it where it isn’t.” Customers already trusted Equinix to deliver time. What they lacked was a way to verify it per device, explain it to an auditor, and act when something drifted.
          </p>
          <p>That shifted the structure from one view to a working portal organized around the customer’s fleet:</p>
          <ul className="mdb-list">
            {REFRAME_POINTS.map((pt) => (
              <li key={pt.lead}>
                <strong>{pt.lead}</strong> {pt.body}
              </li>
            ))}
          </ul>
        </div>

        {/* Full page board grouped by area */}
        <figure className="pt-media-card">
          <button
            type="button"
            className="pt-media-btn pt-media-btn--board"
            onClick={() =>
              setLightbox({
                src: '/assets/aistudio/ProjectChromosProrotype_0d40a55b.png',
                alt: 'Full Precision Time portal architecture board organized across seven functional columns—Dashboard, Setup, Manage Devices, Manage Licenses, Manage Accounts, Map, and Documents—plus the Equinix color palette.',
                caption:
                  'Complete seven-area portal architecture board: Dashboard, Setup, Manage Devices, Manage Licenses, Manage Accounts, Map, Documents, and shared Equinix color tokens.',
              })
            }
            aria-label="Inspect full-resolution seven-area portal board"
          >
            <img
              src="/assets/aistudio/ProjectChromosProrotype_0d40a55b.png"
              alt="Full Precision Time portal architecture board organized across seven functional columns—Dashboard, Setup, Manage Devices, Manage Licenses, Manage Accounts, Map, and Documents—plus the Equinix color palette."
              className="pt-media-img"
            />
          </button>
          <figcaption className="mdb-caption">
            <strong>From one page to seven areas.</strong> Full portal flow board mapping Dashboard, Setup, Manage Devices, Manage Licenses, Manage Accounts, Map, and Documents (click to zoom in).
          </figcaption>
        </figure>
      </section>

      {/* Key decisions and trade-offs */}
      <section className="mdb-section" aria-labelledby="pt-decisions-heading">
        <h2 id="pt-decisions-heading" className="mdb-section-title">
          Key decisions and trade-offs
        </h2>
        <div className="mdb-prose mdb-decisions">
          {DECISIONS.map((item) => (
            <p key={item.lead}>
              <strong>{item.lead}</strong> {item.body}
            </p>
          ))}
        </div>

        {/* Manage Devices sequence */}
        <figure className="pt-media-card">
          <button
            type="button"
            className="pt-media-btn pt-media-btn--sequence"
            onClick={() =>
              setLightbox({
                src: '/assets/aistudio/set2_d6c5fde9.png',
                alt: 'Manage Devices table workflow sequence showing search and sort controls, multi-row selection with Delete action, explicit two-device deletion confirmation modal, updated device list, and an expanded row revealing Today and 24H Ago offset statistics.',
                caption:
                  'Manage Devices workflow: dense sortable fleet table → multi-select deletion with explicit item count confirmation → updated list → inline row expansion revealing Today and 24H Ago offset statistics (Ave, Max, Min, 1%, 95%, STD).',
              })
            }
            aria-label="Inspect full-resolution Manage Devices workflow sequence"
          >
            <img
              src="/assets/aistudio/set2_d6c5fde9.png"
              alt="Manage Devices table workflow sequence showing search and sort controls, multi-row selection with Delete action, explicit two-device deletion confirmation modal, updated device list, and an expanded row revealing Today and 24H Ago offset statistics."
              className="pt-media-img"
            />
          </button>
          <figcaption className="mdb-caption">
            <strong>Manage Devices sequence.</strong> Searchable fleet table with multi-select, explicit count confirmation before deletion, and one-click row expansion into Today and 24H Ago offset statistics (click to inspect full resolution).
          </figcaption>
        </figure>

        {/* Interactive Subscription & Lifecycle States Explorer */}
        <PrecisionTimeStates />
      </section>

      {/* One shell across the Edge services */}
      <section className="mdb-section" aria-labelledby="pt-shell-heading">
        <h2 id="pt-shell-heading" className="mdb-section-title">
          One shell across the Edge services
        </h2>
        <div className="mdb-prose">
          <p>
            Precision Time was one of several Equinix Edge services I was designing at the same time, alongside{' '}
            <a
              className="pt-inline-link"
              href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-millenniumdb' })}
            >
              MillenniumDB
            </a>
            ,{' '}
            <a
              className="pt-inline-link"
              href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-edge-metal' })}
            >
              Edge Metal
            </a>{' '}
            and the{' '}
            <a
              className="pt-inline-link"
              href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-unified-edge-portal' })}
            >
              Edge Services Portal
            </a>
            . I deliberately styled and structured it to match the others: the same dark left navigation, header, color palette, typography, cards, tables and confirmation patterns.
          </p>
          <p>
            That consistency was the point. A customer using more than one Edge service would meet the same layout and behavior in each, and the shared patterns later came together in the Edge Services Portal, which brought the services under one roof.
          </p>
          <p>
            The marketing site introduced the service and led customers to trials and subscriptions, with calls to action at each point a reader might be ready to act. I designed it for desktop, tablet and mobile.
          </p>
        </div>

        {/* Precision Time beside Edge Metal */}
        <div className="pt-shell-compare">
          <figure className="pt-media-card">
            <button
              type="button"
              className="pt-media-btn pt-media-btn--compare"
              onClick={() =>
                setLightbox({
                  src: '/assets/aistudio/set-screens_94247866.png',
                  alt: 'Equinix Precision Time screens showing plan change modal, Manage Licenses tenant table on desktop monitor, and multi-device nanosecond offset dashboard.',
                  caption:
                    'Equinix Precision Time screens: plan change confirmation, Manage Licenses per-tenant overview, and multi-device offset dashboard built on the shared Equinix Edge shell.',
                })
              }
              aria-label="Inspect full-resolution Precision Time screens"
            >
              <img
                src="/assets/aistudio/set-screens_94247866.png"
                alt="Equinix Precision Time screens showing plan change modal, Manage Licenses tenant table on desktop monitor, and multi-device nanosecond offset dashboard."
                className="pt-media-img"
              />
            </button>
            <figcaption className="mdb-caption">
              <strong>Equinix Precision Time.</strong> Manage Licenses, plan changes, and nanosecond offset dashboard inside the dark-rail Equinix Edge shell (click to zoom).
            </figcaption>
          </figure>

          <figure className="pt-media-card">
            <button
              type="button"
              className="pt-media-btn pt-media-btn--compare"
              onClick={() =>
                setLightbox({
                  src: '/assets/aistudio/bottom_586f2fcb.png',
                  alt: 'Equinix Edge Metal screens showing server bandwidth usage graph, server overview cards and hardware table on desktop monitor, and Create Private Network flow.',
                  caption:
                    'Equinix Edge Metal screens sharing the exact same dark left navigation rail, header bar, metric cards, tables, and action patterns.',
                })
              }
              aria-label="Inspect full-resolution Edge Metal screens"
            >
              <img
                src="/assets/aistudio/bottom_586f2fcb.png"
                alt="Equinix Edge Metal screens showing server bandwidth usage graph, server overview cards and hardware table on desktop monitor, and Create Private Network flow."
                className="pt-media-img"
              />
            </button>
            <figcaption className="mdb-caption">
              <strong>Equinix Edge Metal.</strong> Sister Edge service using the same dark left navigation, top bar, cards, tables, and interaction model (click to zoom).
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Outcome */}
      <section className="mdb-section" aria-labelledby="pt-outcome-heading">
        <h2 id="pt-outcome-heading" className="mdb-section-title">
          Outcome
        </h2>
        <div className="mdb-prose">
          <p>
            Precision Time went from one page to a complete portal: seven areas, six of them new, in a shell shared with the other Edge services. The portal launched publicly with the service in March 2021, as the way customers order and configure Equinix Precision Time (
            <a
              className="pt-inline-link"
              href={LAUNCH_PRESS_RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              press release
            </a>
            ).
          </p>
          <ul className="mdb-list">
            {OUTCOMES.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
          <p className="mdb-note">
            These results describe what the delivered product made possible; they weren’t measured with analytics.
          </p>
        </div>
      </section>

      {/* What I'd do differently */}
      <section className="mdb-section" aria-labelledby="pt-retro-heading">
        <h2 id="pt-retro-heading" className="mdb-section-title">
          What I’d do differently
        </h2>
        <div className="mdb-prose">
          <p>
            I would test the dashboard with an operations engineer from a trading firm early, before committing to the chart design. Their tolerance for density and their audit workflow would have told me whether to add an exportable compliance report, which I think was the missing piece. I’d also push to measure setup completion and support tickets before and after, so the self-service claim had a number behind it.
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="mdb-section mdb-section--tools" aria-labelledby="pt-tools-heading">
        <h2 id="pt-tools-heading" className="mdb-section-title">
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
