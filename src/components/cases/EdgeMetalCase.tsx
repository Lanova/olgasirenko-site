import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { hrefFor } from '../../hooks/useRoute';
import { EdgeMetalFlowDiagram } from './EdgeMetalFlowDiagram';
import { EdgeMetalHeroConsole } from './EdgeMetalHeroConsole';
import { EdgeMetalPrototypeStates } from './EdgeMetalPrototypeStates';
import { CaseExecutiveSummary } from './CaseExecutiveSummary';

const EQUINIX_METAL_ANNOUNCEMENT_URL =
  'https://newsroom.equinix.com/2020-10-06-Equinix-Unveils-Fully-Automated-and-Interconnected-Bare-Metal-Service';

const BRIEF_ITEMS = [
  {
    label: 'Outcome',
    text: 'In 3 weeks, designed and presented a clickable, real-time prototype of a new bare metal service. Leadership funded the project on the strength of it.',
  },
  {
    label: 'Stakes',
    text: 'Equinix wanted to let enterprises deploy physical servers worldwide as easily as cloud instances. Before investing, it needed to see that a service this complex could feel simple to use.',
  },
  {
    label: 'Scope',
    text: 'A first-time experience, server deployment, a server overview with billing, storage and warnings, and management of networks, IPs, storage and settings across projects and locations.',
  },
  {
    label: 'My role',
    text: 'Sole designer. I mapped the user flows, ran the sketching and wireframing, and built the high-fidelity interactive prototype. I learned the domain by working sessions with network experts and developers.',
  },
  {
    label: 'Lever',
    text: 'Show complexity in levels. The first screen asks for only what’s needed to deploy; everything else unfolds when the customer wants it.',
  },
];

const REFRAME_LEVELS = [
  {
    lead: 'Level 0, first time.',
    body: 'Before anything else: billing details and credentials, asked for once with a short explanation of why. No empty dashboard, no dead ends.',
  },
  {
    lead: 'Level 1, choose how to buy.',
    body: 'On demand, reserved or spot market, as simple choices rather than a pricing table.',
  },
  {
    lead: 'Level 2, deploy a server.',
    body: 'Only what’s required: hostname, location, server type, size and quantity. Startup scripts, SSH keys, firewall and other optional settings stay folded away and can be set later.',
  },
];

const DECISIONS = [
  {
    lead: 'A real-time prototype over a slide deck.',
    body: 'With 3 weeks and a funding decision at stake, I chose to build a clickable prototype that behaved like a product rather than present static screens. It cost polish time on visuals, but people deciding on funding could feel the service working instead of imagining it.',
  },
  {
    lead: 'Required now, optional later.',
    body: 'I separated what a deployment truly needs from what experts may want, and let customers set the optional settings after the server exists. A new customer gets running fast; the trade-off is an extra visit for advanced setup, which I made easy by keeping every setting reachable from the server’s own page.',
  },
  {
    lead: 'Bulk actions as first-class tools.',
    body: 'Enterprises run fleets, not single servers. I put copy, restart, stop, edit and delete in a toolbar above the table, with multi-select and project tabs, so the same action applies to many servers across projects and locations. Duplicating and deleting both open a confirmation, because doing either to the wrong group of physical servers is expensive.',
  },
  {
    lead: 'Information first, then the list.',
    body: 'I worked out on a whiteboard where the most important facts should sit. Billing, storage and warnings won the top of the overview as cards, because those are what a customer checks before acting on any server.',
  },
  {
    lead: 'Stay inside the Equinix family.',
    body: 'I used corporate colors and typography and matched flows to the other Edge services, so a customer moving between them would already know how things work.',
  },
];

const OUTCOMES = [
  {
    lead: 'A complex service made to feel simple.',
    body: 'Customers could set every required configuration in a few steps and leave the rest for later.',
  },
  {
    lead: 'Built for fleets.',
    body: 'The design supports copying, editing and extending existing connections, and adding or changing location, storage or connection type across projects.',
  },
  {
    lead: 'A real-feeling product before any code.',
    body: 'The clickable prototype let the people funding the work experience the service rather than read about it.',
  },
];

const TOOLS = [
  {
    id: 'moqups',
    name: 'Moqups',
    role: 'User flows and low-fidelity wireframes',
    logos: [
      { src: '/images/case/millenniumdb/tools/moqups.svg', alt: 'Moqups logo' },
    ],
  },
  {
    id: 'figma',
    name: 'Figma',
    role: 'High-fidelity wireframes and the interactive prototype',
    logos: [
      { src: '/images/case/millenniumdb/tools/figma.svg', alt: 'Figma logo' },
    ],
  },
];

export const EdgeMetalCase: React.FC = () => {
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
          Equinix · Edge Metal, a concept for on-demand bare metal at the edge
        </span>
        <h1 id="case-page-title" className="mdb-title">
          A prototype that got funded
        </h1>
        <p className="pt-live-link">
          <span>See what Equinix’s bare metal service became:</span>{' '}
          <a
            href={EQUINIX_METAL_ANNOUNCEMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Equinix Metal <span aria-hidden="true">→</span>
          </a>
        </p>

        <CaseExecutiveSummary
          outcome="Clickable real-time prototype built in 3 weeks — secured executive funding."
          role="Sole Product Designer (user flows, wireframes & interactive prototype)."
          scope="First-time setup, server deploy, fleet overview, networking & shared Edge shell."
          lever="Show complexity in levels — ask only for what’s needed to deploy first, and unfold everything else on demand."
          fullBrief={BRIEF_ITEMS}
        />
      </header>

      {/* Hero: Modernized Interactive Servers Overview Console */}
      <EdgeMetalHeroConsole />

      {/* The problem */}
      <section className="mdb-section" aria-labelledby="em-problem-heading">
        <h2 id="em-problem-heading" className="mdb-section-title">
          The problem
        </h2>
        <div className="mdb-prose">
          <p>
            Edge Metal was Equinix’s concept for its own bare metal service: enterprises would deploy physical servers in Equinix data centers worldwide, on demand, with private connections to public clouds. It was an idea, not yet a funded product.
          </p>
          <p>
            The service was genuinely complex. A single deployment touched server type and size, location, operating system, networks and IPs, block storage, firewalls, SSH keys and billing, often across several projects and locations at once. Customers also needed to copy, edit and delete many servers and connections together.
          </p>
          <p>
            I had a basic grounding in networking and cloud connections from my computer programming degree, but not the depth this needed in colocation, network design and virtual nodes. The brief was to build an interactive prototype that felt like a real product, consistent with the Equinix style guide, in time for a funding decision.
          </p>
        </div>
      </section>

      {/* The reframe */}
      <section className="mdb-section" aria-labelledby="em-reframe-heading">
        <h2 id="em-reframe-heading" className="mdb-section-title">
          The reframe
        </h2>
        <div className="mdb-prose">
          <p>
            The prototype’s job wasn’t to show every feature. It was to prove that a service this complex could feel simple, because that was the question the people funding it needed answered. So I organized the product by how much a customer needs to know at each moment, in three levels:
          </p>
          <ol className="mdb-list em-ol">
            {REFRAME_LEVELS.map((lvl) => (
              <li key={lvl.lead}>
                <strong>{lvl.lead}</strong> {lvl.body}
              </li>
            ))}
          </ol>
          <p>
            Once servers exist, the overview leads with what matters at a glance: current billing, storage used and warnings, above a table of every server that can be filtered by project.
          </p>
          <p>
            I landed on the levels by consulting network experts and developers about what is truly required to deploy, and what only feels required.
          </p>
        </div>

        {/* Sticky-note map of Level 0, 1, and 2 */}
        <figure className="pt-media-card">
          <button
            type="button"
            className="pt-media-btn pt-media-btn--photo"
            onClick={() =>
              setLightbox({
                src: '/assets/aistudio/desk_39fc0059.png',
                alt: 'Sticky-note architecture workshop laid out on a desk organizing Level 0 first-time billing and credentials, Level 1 server purchase options (On Demand, Reserved, Spot Market), Level 2 minimal deployment fields vs optional settings, and fleet actions.',
                caption:
                  'Sticky-note synthesis separating Level 0 (first-time setup), Level 1 (On Demand, Reserved, Spot Market), and Level 2 (minimal required deployment fields with optional features folded away).',
              })
            }
            aria-label="Inspect full-resolution Level 0, 1, and 2 sticky-note map"
          >
            <img
              src="/assets/aistudio/desk_39fc0059.png"
              alt="Sticky-note architecture workshop laid out on a desk organizing Level 0 first-time billing and credentials, Level 1 server purchase options (On Demand, Reserved, Spot Market), Level 2 minimal deployment fields vs optional settings, and fleet actions."
              className="pt-media-img"
            />
          </button>
          <figcaption className="mdb-caption">
            <strong>Mapping complexity into levels.</strong> Working out Level 0 (first-time setup), Level 1 (how to buy), and Level 2 (required vs. optional deploy fields) on sticky notes (click to zoom).
          </figcaption>
        </figure>

        {/* Upgraded interactive Edge Metal User Flow diagram */}
        <EdgeMetalFlowDiagram />
      </section>

      {/* Key decisions and trade-offs */}
      <section className="mdb-section" aria-labelledby="em-decisions-heading">
        <h2 id="em-decisions-heading" className="mdb-section-title">
          Key decisions and trade-offs
        </h2>
        <div className="mdb-prose mdb-decisions">
          {DECISIONS.map((item) => (
            <p key={item.lead}>
              <strong>{item.lead}</strong> {item.body}
            </p>
          ))}
        </div>

        {/* Whiteboard sketch of the overview */}
        <figure className="pt-media-card">
          <button
            type="button"
            className="pt-media-btn pt-media-btn--photo"
            onClick={() =>
              setLightbox({
                src: '/assets/aistudio/wall_749814c8.png',
                alt: 'Annotated whiteboard sketch placing Storage, Billing, and Warning summary cards above the Servers table, with callouts for search/filter, bulk action buttons, sorting, and duplicate/delete confirmation pop-ups.',
                caption:
                  'Whiteboard layout exploration establishing the information-first hierarchy: Storage, Billing, and Warning cards anchored above the filterable fleet table and bulk action confirmation pop-ups.',
              })
            }
            aria-label="Inspect full-resolution whiteboard overview sketch"
          >
            <img
              src="/assets/aistudio/wall_749814c8.png"
              alt="Annotated whiteboard sketch placing Storage, Billing, and Warning summary cards above the Servers table, with callouts for search/filter, bulk action buttons, sorting, and duplicate/delete confirmation pop-ups."
              className="pt-media-img"
            />
          </button>
          <figcaption className="mdb-caption">
            <strong>Information first, then the list.</strong> Annotated whiteboard sketch testing Storage, Billing, and Warning cards above the sortable fleet table and duplicate/delete confirmation pop-ups (click to zoom).
          </figcaption>
        </figure>

        {/* Curated 6-screen prototype walkthrough */}
        <EdgeMetalPrototypeStates onZoom={(item) => setLightbox(item)} />
      </section>

      {/* The first piece of a shared Edge shell */}
      <section className="mdb-section" aria-labelledby="em-shell-heading">
        <h2 id="em-shell-heading" className="mdb-section-title">
          The first piece of a shared Edge shell
        </h2>
        <div className="mdb-prose">
          <p>
            Edge Metal was one of the Equinix Edge services I designed, alongside{' '}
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
              Edge Precision Time
            </a>{' '}
            and the{' '}
            <a
              className="pt-inline-link"
              href={hrefFor({ page: 'case', company: 'equinix', slug: 'equinix-unified-edge-portal' })}
            >
              Edge Services Portal
            </a>
            . Its layout set patterns the others share: a dark left navigation, breadcrumbs, summary cards above a filterable table, and an action toolbar with confirmations for destructive steps.
          </p>
          <p>
            The server detail page carries the same structure one level down: cards for current charge, bandwidth usage and processor, tabs for overview, network, storage, event logs and usage, and a step for creating a private network across locations such as New York, Silicon Valley and Washington DC.
          </p>
        </div>

        {/* Server detail and private network screens */}
        <figure className="pt-media-card">
          <button
            type="button"
            className="pt-media-btn pt-media-btn--compare"
            onClick={() =>
              setLightbox({
                src: '/assets/aistudio/bottom_586f2fcb.png',
                alt: 'Three Edge Metal views showing inbound/outbound bandwidth usage graphs, the single-server detail screen with charge, bandwidth, and processor cards, and the Create Private Network builder spanning NY, SV, and DC locations.',
                caption:
                  'Server drill-down and networking inside the shared Edge shell: bandwidth usage telemetry, single-server detail cards & hardware specs, and cross-metro Create Private Network builder (NY, SV, DC).',
              })
            }
            aria-label="Inspect full-resolution Edge Metal server detail and private network screens"
          >
            <img
              src="/assets/aistudio/bottom_586f2fcb.png"
              alt="Three Edge Metal views showing inbound/outbound bandwidth usage graphs, the single-server detail screen with charge, bandwidth, and processor cards, and the Create Private Network builder spanning NY, SV, and DC locations."
              className="pt-media-img"
            />
          </button>
          <figcaption className="mdb-caption">
            <strong>One level down in the same Edge shell.</strong> Bandwidth usage graphs, single-server detail cards and specs, and the Create Private Network flow across New York, Silicon Valley, and Washington DC (click to inspect full resolution).
          </figcaption>
        </figure>
      </section>

      {/* Outcome */}
      <section className="mdb-section" aria-labelledby="em-outcome-heading">
        <h2 id="em-outcome-heading" className="mdb-section-title">
          Outcome
        </h2>
        <div className="mdb-prose">
          <p>
            After 3 weeks and several iterations, I presented the final interactive prototype, and the project was funded.
          </p>
          <ul className="mdb-list">
            {OUTCOMES.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong> {item.body}
              </li>
            ))}
          </ul>
          <p>
            It was one of the most complex projects I’ve worked on, and it changed how I approach unfamiliar domains: learn fast from the experts, then design for what the customer needs to know right now.
          </p>
        </div>
      </section>

      {/* What I'd do differently */}
      <section className="mdb-section" aria-labelledby="em-retro-heading">
        <h2 id="em-retro-heading" className="mdb-section-title">
          What I’d do differently
        </h2>
        <div className="mdb-prose">
          <p>
            I would put the prototype in front of two or three prospective customers before the funding presentation. Expert consultation told me what was technically required, but a short session with real infrastructure buyers would have shown whether the levels matched how they think about buying servers, and given the pitch evidence beyond the design itself.
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="mdb-section mdb-section--tools" aria-labelledby="em-tools-heading">
        <h2 id="em-tools-heading" className="mdb-section-title">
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
