import React, { useState } from 'react';

export interface ConsoleStateItem {
  id:
    | 'overview'
    | 'map-filter'
    | 'critical-alerts'
    | 'delete-guardrail'
    | 'universe-detail'
    | 'node-metrics';
  label: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

const CONSOLE_STATES: ConsoleStateItem[] = [
  {
    id: 'overview',
    label: 'Fleet Overview',
    src: '/assets/aistudio/MillenniumDB_-_Dashboard_38ee5784.png',
    alt: 'MillenniumDB for PostgreSQL Dashboard inside the unified Equinix Edge Services dark navigation shell, pairing the Universes table with the global Universe Map.',
    title: 'Universes dashboard inside the shared Edge shell.',
    caption:
      'Pairs a scannable Universes table (location, nodes, node type, replication factor, status) directly above the global Universe Map inside the Equinix Edge Services navigation.',
  },
  {
    id: 'map-filter',
    label: 'Map Filter',
    src: '/assets/aistudio/MillenniumDB_-_Dashboard_Filtered_d22aff7e.png',
    alt: 'MillenniumDB Dashboard with the Washington D.C. pin selected on the Universe Map, showing a popover for 5 Universes.',
    title: 'Geography as an interactive filter.',
    caption:
      'Selecting a metro pin on the Universe Map highlights Washington D.C. and surfaces its 5 running universes without forcing operators to hunt through table rows.',
  },
  {
    id: 'critical-alerts',
    label: 'Critical Alerts',
    src: '/assets/aistudio/MillenniumDB_-_Dashboard_Alert_2_Copy_128badb0.png',
    alt: 'MillenniumDB Dashboard displaying an aggregated critical alert banner for three universes alongside red row indicators and node-level error messages.',
    title: 'Aggregated failure alerts with node-level diagnostics.',
    caption:
      'Instead of stacking repetitive error banners, multiple failures collapse into a single critical header while red status indicators pinpoint Error on Node 1, Node 2, and Node 3 per row.',
  },
  {
    id: 'delete-guardrail',
    label: 'Delete Guardrail',
    src: '/assets/aistudio/MillenniumDB_-_Delete_Universe_55e4809e.png',
    alt: 'MillenniumDB Delete Universe slide-out confirmation drawer requiring the user to type the universe name, with an Ignore Errors and force delete option.',
    title: 'Destructive guardrail with a recovery escape hatch.',
    caption:
      'Deleting a distributed database requires typing the universe name to confirm, while offering an explicit “Ignore Errors and force delete” option so operators can clean up stuck clusters.',
  },
  {
    id: 'universe-detail',
    label: 'Universe Detail',
    src: '/assets/aistudio/MillenniumDB_-_Overview_Notification_97768f1d.png',
    alt: 'MillenniumDB Universe Detail Overview for Name-Test-00 showing regional New York and Silicon Valley capacity bars, one-click Copy String, live RPC/latency and node health charts, and an actionable out-of-storage notification popover.',
    title: 'Cluster drill-down with actionable storage alerts.',
    caption:
      'Surfaces regional capacity bars (New York and Silicon Valley), a one-click Copy String button, live RPC/latency and node-health charts, plus a bell popover that links straight to Update Universe when storage fills up.',
  },
  {
    id: 'node-metrics',
    label: 'Node Metrics',
    src: '/assets/aistudio/MillenniumDB_-_Metrics_Multiselect_dc512a3f.png',
    alt: 'MillenniumDB Metrics view with multi-select filters for Node 1, Node 2, NY1, and SV1 above Operations Per Second and Operation Latency multi-series charts.',
    title: 'Multi-region observability by node and availability zone.',
    caption:
      'Multi-select filter chips (Node 1, Node 2 across NY1 and SV1) let operators isolate throughput and latency spikes by exact database operation type across regions.',
  },
];

interface MillenniumConsoleStatesProps {
  onZoom: (item: { src: string; alt: string; caption: string }) => void;
}

export const MillenniumConsoleStates: React.FC<MillenniumConsoleStatesProps> = ({ onZoom }) => {
  const [activeId, setActiveId] = useState<ConsoleStateItem['id']>('overview');
  const active = CONSOLE_STATES.find((s) => s.id === activeId) ?? CONSOLE_STATES[0];

  return (
    <figure className="mdb-states">
      <div className="mdb-figure-bar">
        <div className="mdb-figure-meta">
          <span className="mdb-figure-label">Console States &amp; Guardrails</span>
          <span className="mdb-figure-cue">Switch states to inspect operational edge cases · click screen to zoom</span>
        </div>

        <div className="mdb-segmented" role="tablist" aria-label="MillenniumDB console states">
          {CONSOLE_STATES.map((state) => (
            <button
              key={state.id}
              type="button"
              role="tab"
              aria-selected={activeId === state.id}
              className={`mdb-segmented__btn${activeId === state.id ? ' is-active' : ''}`}
              onClick={() => setActiveId(state.id)}
            >
              {state.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mdb-media-card mdb-media-card--wide">
        <button
          type="button"
          className="mdb-media-btn mdb-media-btn--wide"
          onClick={() =>
            onZoom({
              src: active.src,
              alt: active.alt,
              caption: `${active.title} ${active.caption}`,
            })
          }
          aria-label={`Zoom ${active.label} screen`}
        >
          <img
            src={active.src}
            alt={active.alt}
            className="mdb-media-img"
            referrerPolicy="no-referrer"
          />
        </button>
      </div>

      <figcaption className="mdb-caption">
        <strong>{active.title}</strong> {active.caption}
      </figcaption>
    </figure>
  );
};
