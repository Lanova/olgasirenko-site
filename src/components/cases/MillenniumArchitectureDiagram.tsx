import React, { useState } from 'react';

type FocusLevel = 'all' | 'level1' | 'level2';

interface FlowNode {
  id: string;
  level: 'level1' | 'level2';
  levelLabel: string;
  title: string;
  subtitle: string;
  items: string[];
}

const NODE_NOTES: Record<string, FlowNode> = {
  dashboard: {
    id: 'dashboard',
    level: 'level1',
    levelLabel: 'Level 1 · All Universes',
    title: 'MDB Console / Dashboard',
    subtitle: 'Global entry point across all clusters',
    items: [
      'Health & alert status summary across active clusters',
      'Total billing snapshot and service shell controls',
      'Global IBX location map with active cluster pins',
      'Primary "+ Create Universe" trigger',
    ],
  },
  billing: {
    id: 'billing',
    level: 'level1',
    levelLabel: 'Level 1 · All Universes',
    title: 'Billing & Cost',
    subtitle: 'Aggregated spend breakdown',
    items: [
      'Aggregated total spend across all running universes',
      'Sortable cost table by Name, Location, and Cost',
      'Directly reachable from left nav or Dashboard billing tile',
    ],
  },
  alerts: {
    id: 'alerts',
    level: 'level1',
    levelLabel: 'Level 1 · All Universes',
    title: 'Alerts Center',
    subtitle: 'First-visit & active incident states',
    items: [
      'Guided first-visit empty state prompting "Set Alerts"',
      'Global alert summary banner for all universes',
      'Sortable incident table with Name, Location, and Impact',
    ],
  },
  metrics: {
    id: 'metrics',
    level: 'level1',
    levelLabel: 'Level 1 · All Universes',
    title: 'Metrics Explorer',
    subtitle: 'Global telemetry & Level 2 filtered view',
    items: [
      'Tag-based filtering across Time, Universe, Master, and Table',
      'Dual synchronized telemetry charts for throughput & latency',
      'Auto-filters when opened from a single Universe detail view',
    ],
  },
  create: {
    id: 'create',
    level: 'level1',
    levelLabel: 'Level 1 · All Universes',
    title: 'Create / Edit Universe Form',
    subtitle: 'Guided provisioning wizard',
    items: [
      'Step-by-step cluster configuration with pre-populated defaults',
      'Accessible from "+ Create Universe" or Level 2 "Edit" action',
      'Redirects back to Dashboard upon submission or update',
    ],
  },
  universe: {
    id: 'universe',
    level: 'level2',
    levelLabel: 'Level 2 · One Universe',
    title: 'Single Universe Detail',
    subtitle: 'Scoped cluster workspace',
    items: [
      'Dedicated tabs: Overview, Metrics, Cost, and Connections',
      'Inline cluster health, node distribution, and copyable connection string',
      'Contextual settings menu for Edit or Delete actions',
    ],
  },
  delete: {
    id: 'delete',
    level: 'level2',
    levelLabel: 'Level 2 · One Universe',
    title: 'Confirm Deletion Guard',
    subtitle: 'Destructive action safeguard',
    items: [
      'Explicit confirmation modal ("Are you sure?") with Cancel / Yes',
      'Prevents accidental cluster teardown in multi-region environments',
      'Redirects cleanly back to the main Dashboard after deletion',
    ],
  },
};

const LEVEL_SUMMARIES: Record<FocusLevel, string> = {
  all: 'Showing all levels (Level 1 global console & Level 2 single-universe drill-down)',
  level1: 'Filtered to Level 1 · All Universes — global navigation, billing, alerts, metrics, dashboard, and provisioning',
  level2: 'Filtered to Level 2 · One Universe — single-cluster detail workspace and deletion safeguard',
};

export const MillenniumArchitectureDiagram: React.FC = () => {
  const [focusLevel, setFocusLevel] = useState<FocusLevel>('all');
  const [selectedNode, setSelectedNode] = useState<string>('dashboard');

  const isDimmed = (level: 'level1' | 'level2') =>
    focusLevel !== 'all' && focusLevel !== level;

  const handleSelectNode = (nodeId: string) => {
    setSelectedNode(nodeId);
    const node = NODE_NOTES[nodeId];
    if (node && focusLevel !== 'all' && focusLevel !== node.level) {
      setFocusLevel(node.level);
    }
  };

  const activeNote = NODE_NOTES[selectedNode] ?? NODE_NOTES.dashboard;

  return (
    <div className="mdb-ia">
      <div className="mdb-figure-bar">
        <div className="mdb-figure-meta">
          <span className="mdb-figure-label">Console architecture</span>
          <span className="mdb-figure-cue">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 3l14 9-6.5 1.5L10 20 5 3z" />
            </svg>
            Click any screen below to inspect
          </span>
        </div>

        <div className="mdb-segmented" role="group" aria-label="Highlight architecture level">
          <button
            type="button"
            className={`mdb-segmented__btn${focusLevel === 'all' ? ' is-active' : ''}`}
            onClick={() => setFocusLevel('all')}
          >
            All levels
          </button>
          <button
            type="button"
            className={`mdb-segmented__btn${focusLevel === 'level1' ? ' is-active' : ''}`}
            onClick={() => {
              setFocusLevel('level1');
              if (NODE_NOTES[selectedNode]?.level !== 'level1') {
                setSelectedNode('dashboard');
              }
            }}
          >
            Level 1 · All Universes
          </button>
          <button
            type="button"
            className={`mdb-segmented__btn${focusLevel === 'level2' ? ' is-active' : ''}`}
            onClick={() => {
              setFocusLevel('level2');
              if (NODE_NOTES[selectedNode]?.level !== 'level2') {
                setSelectedNode('universe');
              }
            }}
          >
            Level 2 · One Universe
          </button>
        </div>
      </div>

      <div className="mdb-ia-frame">
        <div className="mdb-ia-canvas">
          <svg
            viewBox="0 0 1160 660"
            className="mdb-ia-svg"
            role="img"
            aria-label="MillenniumDB Information Architecture showing Level 1 All Universes (MDB Console, Billing, Alerts, Metrics, Dashboard, Create Universe Form) and Level 2 One Universe (Universe Detail and Confirm Deletion modal)"
          >
            <defs>
              <filter id="mdb-card-shadow" x="-6%" y="-6%" width="112%" height="116%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0F172A" floodOpacity="0.08" />
              </filter>
              <filter id="mdb-card-active" x="-8%" y="-8%" width="116%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#2563EB" floodOpacity="0.22" />
              </filter>
              <marker
                id="mdb-arrow-blue"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#2563EB" />
              </marker>
              <marker
                id="mdb-arrow-slate"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker
                id="mdb-arrow-red"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#DC2626" />
              </marker>
            </defs>

            {/* Subtle Architectural Grid Background */}
            <rect x="0" y="0" width="1160" height="660" rx="14" fill="#F8FAFC" />

            {/* Level 1 Band */}
            <rect
              x="20"
              y="20"
              width="1120"
              height="388"
              rx="12"
              fill="#FFFFFF"
              stroke={focusLevel === 'level1' ? '#0A6B84' : '#E2E8F0'}
              strokeWidth={focusLevel === 'level1' ? '2' : '1.25'}
              opacity={isDimmed('level1') ? 0.3 : 1}
            />
            <text
              x="40"
              y="48"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.14em"
              fill="#0A6B84"
              opacity={isDimmed('level1') ? 0.3 : 1}
            >
              LEVEL 1 · ALL UNIVERSES (GLOBAL CONSOLE)
            </text>

            {/* Level 2 Band */}
            <rect
              x="20"
              y="428"
              width="1120"
              height="212"
              rx="12"
              fill="#FFFFFF"
              stroke={focusLevel === 'level2' ? '#B91C1C' : '#E2E8F0'}
              strokeWidth={focusLevel === 'level2' ? '2' : '1.25'}
              opacity={isDimmed('level2') ? 0.3 : 1}
            />
            <text
              x="40"
              y="456"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.14em"
              fill="#B91C1C"
              opacity={isDimmed('level2') ? 0.3 : 1}
            >
              LEVEL 2 · SINGLE UNIVERSE DRILL-DOWN
            </text>

            {/* Top Shell Entry Pill */}
            <g opacity={isDimmed('level1') ? 0.3 : 1}>
              <rect
                x="695"
                y="38"
                width="176"
                height="34"
                rx="17"
                fill="#1E293B"
              />
              <text
                x="783"
                y="59"
                textAnchor="middle"
                fontFamily="IBM Plex Sans, sans-serif"
                fontSize="12.5"
                fontWeight="600"
                fill="#FFFFFF"
              >
                MDB Console Entry
              </text>
              <path
                d="M 783 72 L 783 128"
                stroke="#2563EB"
                strokeWidth="1.75"
                fill="none"
                markerEnd="url(#mdb-arrow-blue)"
              />
            </g>

            {/* Global Nav Rail Legend (Left Sidebar Context) */}
            <g opacity={isDimmed('level1') ? 0.3 : 1}>
              <rect x="520" y="38" width="142" height="72" rx="8" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
              <text x="532" y="56" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#64748B">
                PRIMARY NAV RAIL
              </text>
              <text x="532" y="73" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fontWeight="600" fill="#0F172A">
                Dashboard · Metrics
              </text>
              <text x="532" y="90" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fontWeight="500" fill="#475569">
                Alerts · Cost
              </text>
            </g>

            {/* CONNECTORS (Level 1) */}
            <g opacity={isDimmed('level1') ? 0.2 : 1}>
              <path
                d="M 744 134 L 744 102 L 136 102 L 136 154"
                stroke="#475569"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#mdb-arrow-slate)"
              />
              <text x="278" y="95" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fill="#475569">
                Billing tile or Cost nav
              </text>

              <path
                d="M 672 222 L 656 222 L 656 374 L 358 374 L 358 358"
                stroke="#475569"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#mdb-arrow-slate)"
              />
              <text x="436" y="366" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fill="#475569">
                Health / Alert summary
              </text>

              <path
                d="M 672 192 L 642 192"
                stroke="#475569"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#mdb-arrow-slate)"
              />

              <path
                d="M 896 226 L 944 226"
                stroke="#2563EB"
                strokeWidth="1.75"
                fill="none"
                markerEnd="url(#mdb-arrow-blue)"
              />
              <text x="920" y="216" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fontWeight="600" fill="#2563EB">
                + Create
              </text>

              <path
                d="M 1036 156 L 1036 104 L 826 104 L 826 128"
                stroke="#2563EB"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                fill="none"
                markerEnd="url(#mdb-arrow-blue)"
              />
              <text x="934" y="96" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fill="#1D4ED8">
                After submit / update
              </text>
            </g>

            {/* CONNECTORS (Level 1 <-> Level 2) */}
            <g opacity={focusLevel === 'level1' ? 0.2 : 1}>
              <path
                d="M 783 314 L 783 466"
                stroke="#2563EB"
                strokeWidth="1.85"
                fill="none"
                markerEnd="url(#mdb-arrow-blue)"
              />
              <text x="794" y="396" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fontWeight="500" fill="#1D4ED8">
                Select universe
              </text>

              <path
                d="M 672 526 L 560 526 L 560 326"
                stroke="#2563EB"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                fill="none"
                markerEnd="url(#mdb-arrow-blue)"
              />
              <rect x="488" y="434" width="144" height="20" rx="4" fill="#EFF6FF" />
              <text x="560" y="448" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fontWeight="500" fill="#1D4ED8">
                Filtered by selected Universe
              </text>

              <path
                d="M 896 510 L 1036 510 L 1036 334"
                stroke="#2563EB"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#mdb-arrow-blue)"
              />
              <text x="1046" y="410" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fontWeight="600" fill="#1D4ED8">
                Edit
              </text>

              <path
                d="M 896 558 L 944 558"
                stroke="#DC2626"
                strokeWidth="1.75"
                fill="none"
                markerEnd="url(#mdb-arrow-red)"
              />
              <text x="920" y="548" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fontWeight="600" fill="#DC2626">
                Delete
              </text>

              <path
                d="M 990 500 L 990 462 L 856 462 L 856 320"
                stroke="#DC2626"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                fill="none"
                markerEnd="url(#mdb-arrow-red)"
              />
              <rect x="858" y="436" width="152" height="20" rx="4" fill="#FEF2F2" />
              <text x="934" y="450" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fontWeight="500" fill="#B91C1C">
                On confirm → Main Dashboard
              </text>
            </g>

            {/* NODE 1: BILLING & COST */}
            <g
              className={`mdb-ia-node${selectedNode === 'billing' ? ' is-selected' : ''}`}
              opacity={isDimmed('level1') ? 0.3 : 1}
              filter={selectedNode === 'billing' ? 'url(#mdb-card-active)' : 'url(#mdb-card-shadow)'}
              onClick={() => handleSelectNode('billing')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('billing')}
            >
              <rect
                x="44"
                y="160"
                width="184"
                height="164"
                rx="10"
                fill={selectedNode === 'billing' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'billing' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'billing' ? '2.5' : '1.25'}
              />
              <rect x="44" y="160" width="184" height="32" rx="10" fill="#3F95F8" />
              <rect x="44" y="180" width="184" height="12" fill="#3F95F8" />
              <text x="58" y="181" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">
                Billing &amp; Cost
              </text>
              <text x="216" y="180" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <rect x="58" y="204" width="64" height="34" rx="5" fill="#F1F5F9" stroke="#E2E8F0" />
              <text x="90" y="226" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="13" fontWeight="600" fill="#0F172A">
                $100
              </text>
              <text x="130" y="217" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fontWeight="600" fill="#334155">
                Total Spend
              </text>
              <text x="130" y="231" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fill="#64748B">
                All universes
              </text>
              <rect x="58" y="248" width="156" height="62" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
              <rect x="58" y="248" width="156" height="18" rx="4" fill="#E2E8F0" />
              <text x="66" y="260" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600" fill="#334155">
                Name · Location · Cost
              </text>
              <line x1="58" y1="286" x2="214" y2="286" stroke="#E2E8F0" />
              <text x="66" y="280" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fill="#64748B">
                Sortable breakdown rows
              </text>
              <text x="66" y="301" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fill="#94A3B8">
                Per-universe allocation
              </text>
            </g>

            {/* NODE 2: ALERTS (First visit + Active) */}
            <g
              className={`mdb-ia-node${selectedNode === 'alerts' ? ' is-selected' : ''}`}
              opacity={isDimmed('level1') ? 0.3 : 1}
              filter={selectedNode === 'alerts' ? 'url(#mdb-card-active)' : 'url(#mdb-card-shadow)'}
              onClick={() => handleSelectNode('alerts')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('alerts')}
            >
              <rect
                x="262"
                y="116"
                width="192"
                height="96"
                rx="10"
                fill={selectedNode === 'alerts' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'alerts' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'alerts' ? '2.5' : '1.25'}
              />
              <rect x="262" y="116" width="192" height="28" rx="10" fill="#3F475A" />
              <rect x="262" y="132" width="192" height="12" fill="#3F475A" />
              <text x="276" y="135" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Alerts · First Visit
              </text>
              <text x="442" y="134" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#CBD5E1">
                ↗
              </text>
              <text x="358" y="164" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#475569">
                Prompt to configure alert rules
              </text>
              <rect x="310" y="175" width="96" height="24" rx="5" fill="#2563EB" />
              <text x="358" y="191" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
                Set Alerts
              </text>

              <rect
                x="262"
                y="224"
                width="192"
                height="128"
                rx="10"
                fill={selectedNode === 'alerts' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'alerts' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'alerts' ? '2.5' : '1.25'}
              />
              <rect x="262" y="224" width="192" height="28" rx="10" fill="#3F95F8" />
              <rect x="262" y="240" width="192" height="12" fill="#3F95F8" />
              <text x="276" y="243" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Alerts · Active Feed
              </text>
              <rect x="274" y="262" width="168" height="26" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.75" />
              <text x="284" y="279" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="500" fill="#92400E">
                ⚠ Global alert summary
              </text>
              <rect x="274" y="296" width="168" height="44" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="282" y="311" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600" fill="#334155">
                Name · Location · Severity
              </text>
              <text x="282" y="328" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fill="#64748B">
                Sortable alerts across universes
              </text>
            </g>

            {/* NODE 3: METRICS */}
            <g
              className={`mdb-ia-node${selectedNode === 'metrics' ? ' is-selected' : ''}`}
              opacity={isDimmed('level1') ? 0.3 : 1}
              filter={selectedNode === 'metrics' ? 'url(#mdb-card-active)' : 'url(#mdb-card-shadow)'}
              onClick={() => handleSelectNode('metrics')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('metrics')}
            >
              <rect
                x="484"
                y="148"
                width="154"
                height="172"
                rx="10"
                fill={selectedNode === 'metrics' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'metrics' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'metrics' ? '2.5' : '1.25'}
              />
              <rect x="484" y="148" width="154" height="32" rx="10" fill="#3F95F8" />
              <rect x="484" y="168" width="154" height="12" fill="#3F95F8" />
              <text x="498" y="169" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">
                Metrics
              </text>
              <text x="626" y="168" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="498" y="198" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#64748B">
                FILTER BY TAGS
              </text>
              <rect x="496" y="205" width="130" height="20" rx="4" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="561" y="218" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fontWeight="500" fill="#334155">
                Time · Universe · Master
              </text>
              <rect x="496" y="234" width="60" height="70" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
              <path d="M 500 294 L 512 272 L 526 280 L 540 256 L 552 268 L 552 298 L 500 298 Z" fill="#93C5FD" opacity="0.65" />
              <rect x="566" y="234" width="60" height="70" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
              <path d="M 570 294 L 584 264 L 598 274 L 610 258 L 622 278 L 622 298 L 570 298 Z" fill="#6EE7B7" opacity="0.65" />
            </g>

            {/* NODE 4: MDB CONSOLE / DASHBOARD (CENTER HUB) */}
            <g
              className={`mdb-ia-node${selectedNode === 'dashboard' ? ' is-selected' : ''}`}
              opacity={isDimmed('level1') ? 0.3 : 1}
              filter={selectedNode === 'dashboard' ? 'url(#mdb-card-active)' : 'url(#mdb-card-shadow)'}
              onClick={() => handleSelectNode('dashboard')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('dashboard')}
            >
              <rect
                x="672"
                y="134"
                width="224"
                height="180"
                rx="10"
                fill={selectedNode === 'dashboard' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'dashboard' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'dashboard' ? '2.6' : '1.75'}
              />
              <rect x="672" y="134" width="224" height="34" rx="10" fill="#1E293B" />
              <rect x="672" y="156" width="224" height="12" fill="#1E293B" />
              <text x="686" y="156" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">
                MDB Console / Dashboard
              </text>
              <text x="884" y="155" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#93C5FD">
                ↗
              </text>
              <rect x="684" y="178" width="58" height="36" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.75" />
              <text x="713" y="194" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="8.5" fontWeight="600" fill="#92400E">
                Health
              </text>
              <text x="713" y="206" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="8" fill="#B45309">
                Alerts
              </text>
              <rect x="748" y="178" width="58" height="36" rx="4" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="777" y="194" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="8.5" fontWeight="600" fill="#334155">
                Billing
              </text>
              <text x="777" y="207" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#0F172A">
                $100
              </text>
              <rect x="812" y="178" width="72" height="36" rx="4" fill="#2563EB" />
              <text x="848" y="195" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fontWeight="600" fill="#FFFFFF">
                + Create
              </text>
              <text x="848" y="207" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="8.5" fill="#DBEAFE">
                Universe
              </text>
              <rect x="684" y="224" width="200" height="76" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
              <path d="M 702 260 Q 735 236 774 256 T 862 252" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="3 3" fill="none" />
              <circle cx="724" cy="256" r="4.5" fill="#2563EB" />
              <circle cx="786" cy="252" r="4.5" fill="#2563EB" />
              <circle cx="846" cy="264" r="4.5" fill="#2563EB" />
              <text x="784" y="290" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#475569">
                Global IBX Universe Map
              </text>
            </g>

            {/* NODE 5: CREATE / EDIT FORM */}
            <g
              className={`mdb-ia-node${selectedNode === 'create' ? ' is-selected' : ''}`}
              opacity={isDimmed('level1') ? 0.3 : 1}
              filter={selectedNode === 'create' ? 'url(#mdb-card-active)' : 'url(#mdb-card-shadow)'}
              onClick={() => handleSelectNode('create')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('create')}
            >
              <rect
                x="950"
                y="156"
                width="170"
                height="172"
                rx="10"
                fill={selectedNode === 'create' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'create' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'create' ? '2.5' : '1.25'}
              />
              <rect x="950" y="156" width="170" height="32" rx="10" fill="#3F95F8" />
              <rect x="950" y="176" width="170" height="12" fill="#3F95F8" />
              <text x="964" y="177" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Create / Edit Form
              </text>
              <text x="1108" y="176" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <rect x="966" y="200" width="138" height="18" rx="3" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="974" y="212" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fill="#475569">
                1. Regions &amp; IBX Nodes
              </text>
              <rect x="966" y="224" width="138" height="18" rx="3" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="974" y="236" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fill="#475569">
                2. Instance &amp; Replication
              </text>
              <rect x="966" y="248" width="138" height="18" rx="3" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="974" y="260" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fill="#475569">
                3. Network &amp; Pre-filled IPs
              </text>
              <rect x="1028" y="284" width="76" height="28" rx="5" fill="#1D4ED8" />
              <text x="1066" y="302" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
                Create
              </text>
            </g>

            {/* NODE 6: LEVEL 2 - SINGLE UNIVERSE DETAIL */}
            <g
              className={`mdb-ia-node${selectedNode === 'universe' ? ' is-selected' : ''}`}
              opacity={isDimmed('level2') ? 0.3 : 1}
              filter={selectedNode === 'universe' ? 'url(#mdb-card-active)' : 'url(#mdb-card-shadow)'}
              onClick={() => handleSelectNode('universe')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('universe')}
            >
              <rect
                x="672"
                y="472"
                width="224"
                height="148"
                rx="10"
                fill={selectedNode === 'universe' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'universe' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'universe' ? '2.6' : '1.5'}
              />
              <rect x="672" y="472" width="224" height="32" rx="10" fill="#3F475A" />
              <rect x="672" y="492" width="224" height="12" fill="#3F475A" />
              <text x="686" y="493" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">
                Universe Detail View
              </text>
              <text x="884" y="492" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#CBD5E1">
                ↗
              </text>
              <rect x="684" y="514" width="200" height="22" rx="4" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="784" y="528" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.8" fontWeight="600" fill="#334155">
                Overview · Metrics · Cost · Conn
              </text>
              <rect x="684" y="544" width="92" height="62" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x="692" y="560" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fontWeight="600" fill="#334155">
                Node Spec
              </text>
              <text x="692" y="575" fontFamily="IBM Plex Sans, sans-serif" fontSize="8.5" fill="#64748B">
                Rep. factor,
              </text>
              <text x="692" y="589" fontFamily="IBM Plex Sans, sans-serif" fontSize="8.5" fill="#64748B">
                conn. string
              </text>
              <rect x="784" y="544" width="100" height="62" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
              <path d="M 792 596 L 810 572 L 832 580 L 854 558 L 876 568 L 876 600 L 792 600 Z" fill="#93C5FD" opacity="0.65" />
              <text x="792" y="558" fontFamily="IBM Plex Sans, sans-serif" fontSize="8.5" fontWeight="600" fill="#334155">
                Cluster Telemetry
              </text>
            </g>

            {/* NODE 7: LEVEL 2 - CONFIRM DELETION */}
            <g
              className={`mdb-ia-node${selectedNode === 'delete' ? ' is-selected' : ''}`}
              opacity={isDimmed('level2') ? 0.3 : 1}
              filter={selectedNode === 'delete' ? 'url(#mdb-card-active)' : 'url(#mdb-card-shadow)'}
              onClick={() => handleSelectNode('delete')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('delete')}
            >
              <rect
                x="950"
                y="500"
                width="170"
                height="120"
                rx="10"
                fill={selectedNode === 'delete' ? '#FEF2F2' : '#FFFFFF'}
                stroke={selectedNode === 'delete' ? '#DC2626' : '#FCA5A5'}
                strokeWidth={selectedNode === 'delete' ? '2.5' : '1.5'}
              />
              <text x="966" y="524" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#0F172A">
                Confirm Deletion
              </text>
              <text x="1108" y="523" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#DC2626">
                ↗
              </text>
              <text x="966" y="548" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fill="#475569">
                Are you sure? This stops
              </text>
              <text x="966" y="563" fontFamily="IBM Plex Sans, sans-serif" fontSize="10.5" fill="#475569">
                all nodes in this universe.
              </text>
              <rect x="996" y="582" width="54" height="24" rx="4" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="1023" y="598" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#475569">
                Cancel
              </text>
              <rect x="1058" y="582" width="46" height="24" rx="4" fill="#DC2626" />
              <text x="1081" y="598" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#FFFFFF">
                Yes
              </text>
            </g>
          </svg>
        </div>

        {/* Selected Node & Active Level Footer Inspector */}
        <div className="mdb-ia-inspector" aria-live="polite">
          <div className="mdb-ia-inspector__scope">
            <span
              className={`mdb-ia-scope-tag mdb-ia-scope-tag--${
                focusLevel === 'all' ? activeNote.level : focusLevel
              }`}
            >
              {focusLevel === 'level1'
                ? 'Level 1 · All Universes'
                : focusLevel === 'level2'
                  ? 'Level 2 · One Universe'
                  : activeNote.levelLabel}
            </span>
            <span className="mdb-ia-scope-note">{LEVEL_SUMMARIES[focusLevel]}</span>
          </div>

          <div className="mdb-ia-inspector__grid">
            <div className="mdb-ia-inspector__head">
              <span className="mdb-ia-inspector__kicker">{activeNote.subtitle}</span>
              <h3 className="mdb-ia-inspector__title">{activeNote.title}</h3>
            </div>
            <ul className="mdb-ia-inspector__list">
              {activeNote.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
