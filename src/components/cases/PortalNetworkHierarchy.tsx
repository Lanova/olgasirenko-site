import React, { useState } from 'react';

type FocusLevel = 'all' | 'services' | 'connection' | 'setup';

interface HierarchyNode {
  id: string;
  group: 'services' | 'connection' | 'setup';
  levelTag: string;
  title: string;
  subtitle: string;
  items: string[];
}

const NODE_NOTES: Record<string, HierarchyNode> = {
  root: {
    id: 'root',
    group: 'services',
    levelTag: 'Level 0 · Entry Point',
    title: 'Network Settings',
    subtitle: 'Single front door for all edge connections',
    items: [
      'Unifies four previously separate network configuration consoles under one hierarchy',
      'Keeps flow direction consistent from top-level account down to provider-specific setup',
      'Allows future Equinix edge services to plug in as a new Level 1 branch',
    ],
  },
  mdb: {
    id: 'mdb',
    group: 'services',
    levelTag: 'Level 1 · Service 1',
    title: 'MillenniumDB',
    subtitle: 'Distributed edge database connections',
    items: [
      'Branches cleanly into Public Cloud peering or Equinix Colocation (Colo)',
      'Feeds into provider-specific 2-step wizards (AWS, Google Cloud, and additional clouds)',
      'Reuses the same step progression and prefilled fields across every provider',
    ],
  },
  smartkey: {
    id: 'smartkey',
    group: 'services',
    levelTag: 'Level 1 · Service 2',
    title: 'SmartKey',
    subtitle: 'Cloud-neutral encryption & HSM service',
    items: [
      'Sits alongside MillenniumDB, Edge Metal, and Precision Time as a peer branch',
      'Shares account-level identity, subscription status, and portal navigation shell',
      'Inherits unified confirmation and settings patterns without a separate console',
    ],
  },
  metal: {
    id: 'metal',
    group: 'services',
    levelTag: 'Level 1 · Service 3',
    title: 'Edge Metal',
    subtitle: 'On-demand bare metal networking',
    items: [
      'Plugs into the Level 2–4 connection hierarchy for private L2/L3 subnets and cloud links',
      'Keeps bare-metal network setup consistent with database and timing services',
      'Extensible branch (3.1) designed so new network topologies slot directly underneath',
    ],
  },
  time: {
    id: 'time',
    group: 'services',
    levelTag: 'Level 1 · Service 4',
    title: 'Precision Time',
    subtitle: 'PTP & NTP Fabric time delivery',
    items: [
      'Plugs into the shared Network Settings tree via branch 4.1 for Equinix Fabric delivery',
      'Follows the same stepwise navigation direction as every other Edge service',
      'Eliminates needing to relearn network setup when adding time sync to an existing account',
    ],
  },
  cloud: {
    id: 'cloud',
    group: 'connection',
    levelTag: 'Level 2 · Path 1.1',
    title: 'Public Cloud Connection',
    subtitle: 'Low-latency private links to hyperscalers',
    items: [
      'Routes customers directly to provider choice (AWS, Google Cloud, and extensible providers)',
      'Groups decisions by destination type before showing technical peering fields',
      'Ensures every cloud provider ends in the same predictable two-step setup',
    ],
  },
  colo: {
    id: 'colo',
    group: 'connection',
    levelTag: 'Level 2 · Path 1.2',
    title: 'Equinix Colocation (Colo)',
    subtitle: 'Direct IBX cage & cabinet interconnection',
    items: [
      'Separates on-premise IBX colocation paths from public cloud peering cleanly',
      'Routes directly to Equinix IBX provider configuration (1.2.1)',
      'Avoids mixing cloud account IDs with physical cross-connect fields on one screen',
    ],
  },
  aws: {
    id: 'aws',
    group: 'setup',
    levelTag: 'Level 3 · Provider 1.1.1',
    title: 'AWS Provider Path',
    subtitle: 'Direct Connect over Equinix Fabric',
    items: [
      'Captures AWS-specific peering details inside the shared portal shell',
      'Flows directly into the standardized 2-step configuration (1.1.1.1)',
      'Prefills known Equinix metro values to reduce network typing errors',
    ],
  },
  gc: {
    id: 'gc',
    group: 'setup',
    levelTag: 'Level 3 · Provider 1.1.2',
    title: 'Google Cloud (GC) Path',
    subtitle: 'Partner Interconnect over Equinix Fabric',
    items: [
      'Mirrors the exact structure of the AWS path so multicloud teams never relearn setup',
      'Flows into the standardized 2-step configuration (1.1.2.1)',
      'Supports adding Azure or other cloud providers (1.1.3) using the same template',
    ],
  },
  equinix: {
    id: 'equinix',
    group: 'setup',
    levelTag: 'Level 3 · Provider 1.2.1',
    title: 'Equinix IBX Interconnection',
    subtitle: 'In-facility colocation routing',
    items: [
      'Connects MillenniumDB universes directly to customer cages inside Equinix IBX data centers',
      'Eliminates public internet hops for latency-sensitive and GDPR-bound workloads',
      'Lives cleanly under Colo (1.2) rather than cluttering public cloud options',
    ],
  },
  twostep: {
    id: 'twostep',
    group: 'setup',
    levelTag: 'Level 4 · User Info for Setups',
    title: 'Standardized 2-Step Configuration',
    subtitle: 'One consistent setup pattern across providers',
    items: [
      'Step 1: Connection & ECX peering details with known defaults prefilled',
      'Step 2: Router / network confirmation and preview before submission',
      'Proves that different cloud providers do not require different UI architectures',
    ],
  },
};

const LEVEL_SUMMARIES: Record<FocusLevel, string> = {
  all: 'Showing all 5 levels — from Network Settings down through Services, Cloud/Colo, Provider, and standardized 2-step setup',
  services: 'Filtered to Levels 0–1 — Network Settings root and the four Edge services plugged into one shared tree',
  connection: 'Filtered to Level 2 — Separating Public Cloud vs. Equinix Colocation (plus extensible service branches)',
  setup: 'Filtered to Levels 3–4 — Provider selection (AWS, Google Cloud, Equinix) converging on a uniform 2-step configuration',
};

export const PortalNetworkHierarchy: React.FC = () => {
  const [focusLevel, setFocusLevel] = useState<FocusLevel>('all');
  const [selectedNode, setSelectedNode] = useState<string>('mdb');

  const isDimmed = (group: 'services' | 'connection' | 'setup') =>
    focusLevel !== 'all' && focusLevel !== group;

  const handleSelect = (id: string) => {
    setSelectedNode(id);
    const node = NODE_NOTES[id];
    if (node && focusLevel !== 'all' && focusLevel !== node.group) {
      setFocusLevel(node.group);
    }
  };

  const activeNote = NODE_NOTES[selectedNode] ?? NODE_NOTES.mdb;
  const activeScopeClass =
    (focusLevel === 'all' ? activeNote.group : focusLevel) === 'setup'
      ? 'level2'
      : 'level1';

  return (
    <div className="mdb-ia">
      <div className="mdb-figure-bar">
        <div className="mdb-figure-meta">
          <span className="mdb-figure-label">Unified network settings hierarchy</span>
          <span className="mdb-figure-cue">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 3l14 9-6.5 1.5L10 20 5 3z" />
            </svg>
            Click any node below to inspect
          </span>
        </div>

        <div className="mdb-segmented" role="group" aria-label="Filter network hierarchy level">
          <button
            type="button"
            className={`mdb-segmented__btn${focusLevel === 'all' ? ' is-active' : ''}`}
            onClick={() => setFocusLevel('all')}
          >
            All levels
          </button>
          <button
            type="button"
            className={`mdb-segmented__btn${focusLevel === 'services' ? ' is-active' : ''}`}
            onClick={() => {
              setFocusLevel('services');
              if (NODE_NOTES[selectedNode]?.group !== 'services') setSelectedNode('root');
            }}
          >
            L0–1 · Services
          </button>
          <button
            type="button"
            className={`mdb-segmented__btn${focusLevel === 'connection' ? ' is-active' : ''}`}
            onClick={() => {
              setFocusLevel('connection');
              if (NODE_NOTES[selectedNode]?.group !== 'connection') setSelectedNode('cloud');
            }}
          >
            L2 · Cloud / Colo
          </button>
          <button
            type="button"
            className={`mdb-segmented__btn${focusLevel === 'setup' ? ' is-active' : ''}`}
            onClick={() => {
              setFocusLevel('setup');
              if (NODE_NOTES[selectedNode]?.group !== 'setup') setSelectedNode('twostep');
            }}
          >
            L3–4 · Provider &amp; Setup
          </button>
        </div>
      </div>

      <div className="mdb-ia-frame">
        <div className="mdb-ia-canvas">
          <svg
            viewBox="0 0 1160 660"
            className="mdb-ia-svg"
            role="img"
            aria-label="Equinix Edge Services Network Settings hierarchy showing Level 0 Network Settings, Level 1 Services (MillenniumDB, SmartKey, Edge Metal, Precision Time), Level 2 Cloud or Colo, Level 3 Provider (AWS, Google Cloud, Equinix), and Level 4 2-step setup configuration"
          >
            <defs>
              <linearGradient id="ep-node-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#4338CA" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
              <filter id="ep-shadow" x="-6%" y="-6%" width="112%" height="118%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0F172A" floodOpacity="0.08" />
              </filter>
              <filter id="ep-active" x="-8%" y="-8%" width="116%" height="122%">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#2563EB" floodOpacity="0.22" />
              </filter>
              <marker id="ep-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="ep-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#2563EB" />
              </marker>
            </defs>

            <rect x="0" y="0" width="1160" height="660" rx="14" fill="#F8FAFC" />

            {/* Left Level Labels Rail */}
            <g>
              <line x1="186" y1="26" x2="186" y2="634" stroke="#E2E8F0" strokeWidth="1.25" />

              <g opacity={isDimmed('services') ? 0.3 : 1}>
                <text x="32" y="52" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" letterSpacing="0.1em" fill="#0A6B84">
                  LEVEL 0
                </text>
                <text x="32" y="72" fontFamily="IBM Plex Sans, sans-serif" fontSize="15" fontWeight="600" fill="#0F172A">
                  Entry
                </text>

                <text x="32" y="176" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" letterSpacing="0.1em" fill="#0A6B84">
                  LEVEL 1
                </text>
                <text x="32" y="198" fontFamily="IBM Plex Sans, sans-serif" fontSize="16" fontWeight="600" fill="#0F172A">
                  Services
                </text>
              </g>

              <g opacity={isDimmed('connection') ? 0.3 : 1}>
                <text x="32" y="308" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" letterSpacing="0.1em" fill="#0A6B84">
                  LEVEL 2
                </text>
                <text x="32" y="330" fontFamily="IBM Plex Sans, sans-serif" fontSize="16" fontWeight="600" fill="#0F172A">
                  Cloud or Colo
                </text>
              </g>

              <g opacity={isDimmed('setup') ? 0.3 : 1}>
                <text x="32" y="438" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" letterSpacing="0.1em" fill="#1D4ED8">
                  LEVEL 3
                </text>
                <text x="32" y="460" fontFamily="IBM Plex Sans, sans-serif" fontSize="16" fontWeight="600" fill="#0F172A">
                  Provider
                </text>

                <text x="32" y="556" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" letterSpacing="0.1em" fill="#1D4ED8">
                  LEVEL 4
                </text>
                <text x="32" y="578" fontFamily="IBM Plex Sans, sans-serif" fontSize="15" fontWeight="600" fill="#0F172A">
                  User Info
                </text>
                <text x="32" y="598" fontFamily="IBM Plex Sans, sans-serif" fontSize="15" fontWeight="600" fill="#0F172A">
                  for Setups
                </text>
              </g>
            </g>

            {/* Subtle Horizontal Band Separators */}
            <g stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4">
              <line x1="204" y1="130" x2="1132" y2="130" />
              <line x1="204" y1="260" x2="1132" y2="260" />
              <line x1="204" y1="392" x2="1132" y2="392" />
              <line x1="204" y1="518" x2="1132" y2="518" />
            </g>

            {/* CONNECTORS: Level 0 -> Level 1 */}
            <g opacity={isDimmed('services') ? 0.25 : 1}>
              <path d="M 668 106 L 668 134" stroke="#475569" strokeWidth="1.75" fill="none" />
              <path d="M 326 134 L 1018 134" stroke="#475569" strokeWidth="1.75" fill="none" />
              <path d="M 326 134 L 326 152" stroke="#475569" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow)" />
              <path d="M 556 134 L 556 152" stroke="#475569" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow)" />
              <path d="M 786 134 L 786 152" stroke="#475569" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow)" />
              <path d="M 1018 134 L 1018 152" stroke="#475569" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow)" />
            </g>

            {/* CONNECTORS: Level 1 -> Level 2 */}
            <g opacity={isDimmed('connection') ? 0.25 : 1}>
              <path d="M 304 236 L 288 282" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow-blue)" />
              <path d="M 360 236 L 464 282" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow-blue)" />
              <path d="M 786 236 L 786 282" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" fill="none" markerEnd="url(#ep-arrow)" />
              <path d="M 1018 236 L 1018 282" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" fill="none" markerEnd="url(#ep-arrow)" />
            </g>

            {/* CONNECTORS: Level 2 -> Level 3 */}
            <g opacity={isDimmed('setup') ? 0.25 : 1}>
              <path d="M 276 364 L 246 410" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow-blue)" />
              <path d="M 306 364 L 346 410" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow-blue)" />
              <path d="M 338 364 L 434 410" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" fill="none" markerEnd="url(#ep-arrow)" />
              <path d="M 520 364 L 560 410" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow-blue)" />
              {/* Level 3 -> Level 4 */}
              <path d="M 248 494 L 248 536" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow-blue)" />
              <path d="M 348 494 L 348 536" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#ep-arrow-blue)" />
            </g>

            {/* LEVEL 0: NETWORK SETTINGS ROOT */}
            <g
              className={`mdb-ia-node${selectedNode === 'root' ? ' is-selected' : ''}`}
              opacity={isDimmed('services') ? 0.3 : 1}
              filter={selectedNode === 'root' ? 'url(#ep-active)' : 'url(#ep-shadow)'}
              onClick={() => handleSelect('root')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('root')}
            >
              <rect
                x="546"
                y="26"
                width="244"
                height="80"
                rx="10"
                fill={selectedNode === 'root' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'root' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'root' ? '2.5' : '1.5'}
              />
              <rect x="546" y="26" width="244" height="24" rx="10" fill="url(#ep-node-grad)" />
              <rect x="546" y="40" width="244" height="10" fill="url(#ep-node-grad)" />
              <text x="560" y="42" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#E0F2FE">
                LEVEL 0
              </text>
              <text x="778" y="42" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="668" y="83" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="15" fontWeight="600" fill="#0F172A">
                Network Settings
              </text>
            </g>

            {/* LEVEL 1: FOUR SERVICES */}
            {[
              { id: 'mdb', num: '1', label: 'MillenniumDB', sub: 'Database at the Edge', x: 222 },
              { id: 'smartkey', num: '2', label: 'SmartKey', sub: 'Encryption & HSM', x: 452 },
              { id: 'metal', num: '3', label: 'Edge Metal', sub: 'Bare-Metal Cloud', x: 682 },
              { id: 'time', num: '4', label: 'Precision Time', sub: 'PTP / NTP Timing', x: 914 },
            ].map((svc) => (
              <g
                key={svc.id}
                className={`mdb-ia-node${selectedNode === svc.id ? ' is-selected' : ''}`}
                opacity={isDimmed('services') ? 0.3 : 1}
                filter={selectedNode === svc.id ? 'url(#ep-active)' : 'url(#ep-shadow)'}
                onClick={() => handleSelect(svc.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect(svc.id)}
              >
                <rect
                  x={svc.x}
                  y="156"
                  width="208"
                  height="80"
                  rx="10"
                  fill={selectedNode === svc.id ? '#EFF6FF' : '#FFFFFF'}
                  stroke={selectedNode === svc.id ? '#2563EB' : '#CBD5E1'}
                  strokeWidth={selectedNode === svc.id ? '2.5' : '1.3'}
                />
                <rect x={svc.x} y="156" width="208" height="22" rx="10" fill="url(#ep-node-grad)" />
                <rect x={svc.x} y="168" width="208" height="10" fill="url(#ep-node-grad)" />
                <text x={svc.x + 12} y="171" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#FFFFFF">
                  {svc.num}
                </text>
                <text x={svc.x + 196} y="171" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                  ↗
                </text>
                <text x={svc.x + 104} y="206" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="14" fontWeight="600" fill="#0F172A">
                  {svc.label}
                </text>
                <text x={svc.x + 104} y="224" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#64748B">
                  {svc.sub}
                </text>
              </g>
            ))}

            {/* LEVEL 2: CLOUD OR COLO + EXTENSIBLE SERVICE PATHS */}
            <g
              className={`mdb-ia-node${selectedNode === 'cloud' ? ' is-selected' : ''}`}
              opacity={isDimmed('connection') ? 0.3 : 1}
              filter={selectedNode === 'cloud' ? 'url(#ep-active)' : 'url(#ep-shadow)'}
              onClick={() => handleSelect('cloud')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('cloud')}
            >
              <rect
                x="222"
                y="286"
                width="172"
                height="78"
                rx="10"
                fill={selectedNode === 'cloud' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'cloud' ? '#2563EB' : '#CBD5E1'}
                strokeWidth={selectedNode === 'cloud' ? '2.5' : '1.3'}
              />
              <rect x="222" y="286" width="172" height="22" rx="10" fill="url(#ep-node-grad)" />
              <rect x="222" y="298" width="172" height="10" fill="url(#ep-node-grad)" />
              <text x="234" y="301" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#FFFFFF">
                1.1
              </text>
              <text x="382" y="301" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="308" y="335" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="14" fontWeight="600" fill="#0F172A">
                Cloud
              </text>
              <text x="308" y="352" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.8" fill="#64748B">
                Public cloud peering
              </text>
            </g>

            <g
              className={`mdb-ia-node${selectedNode === 'colo' ? ' is-selected' : ''}`}
              opacity={isDimmed('connection') ? 0.3 : 1}
              filter={selectedNode === 'colo' ? 'url(#ep-active)' : 'url(#ep-shadow)'}
              onClick={() => handleSelect('colo')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('colo')}
            >
              <rect
                x="418"
                y="286"
                width="172"
                height="78"
                rx="10"
                fill={selectedNode === 'colo' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'colo' ? '#2563EB' : '#CBD5E1'}
                strokeWidth={selectedNode === 'colo' ? '2.5' : '1.3'}
              />
              <rect x="418" y="286" width="172" height="22" rx="10" fill="url(#ep-node-grad)" />
              <rect x="418" y="298" width="172" height="10" fill="url(#ep-node-grad)" />
              <text x="430" y="301" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#FFFFFF">
                1.2
              </text>
              <text x="578" y="301" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="504" y="335" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="14" fontWeight="600" fill="#0F172A">
                Colo
              </text>
              <text x="504" y="352" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.8" fill="#64748B">
                IBX colocation link
              </text>
            </g>

            {/* Extensible Level 2 slots for Edge Metal (3.1) and Precision Time (4.1) */}
            <g
              className={`mdb-ia-node${selectedNode === 'metal' ? ' is-selected' : ''}`}
              opacity={isDimmed('connection') ? 0.3 : 0.92}
              onClick={() => handleSelect('metal')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('metal')}
            >
              <rect x="682" y="286" width="208" height="78" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="5 4" />
              <rect x="682" y="286" width="208" height="22" rx="10" fill="#334155" />
              <rect x="682" y="298" width="208" height="10" fill="#334155" />
              <text x="694" y="301" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#E2E8F0">
                3.1 · EXTENSIBLE
              </text>
              <text x="786" y="334" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#334155">
                Metal Network Path
              </text>
              <text x="786" y="350" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fill="#64748B">
                L2/L3 subnets &amp; Fabric
              </text>
            </g>

            <g
              className={`mdb-ia-node${selectedNode === 'time' ? ' is-selected' : ''}`}
              opacity={isDimmed('connection') ? 0.3 : 0.92}
              onClick={() => handleSelect('time')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('time')}
            >
              <rect x="914" y="286" width="208" height="78" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="5 4" />
              <rect x="914" y="286" width="208" height="22" rx="10" fill="#334155" />
              <rect x="914" y="298" width="208" height="10" fill="#334155" />
              <text x="926" y="301" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#E2E8F0">
                4.1 · EXTENSIBLE
              </text>
              <text x="1018" y="334" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#334155">
                Fabric Timing Path
              </text>
              <text x="1018" y="350" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fill="#64748B">
                PTP / NTP endpoints
              </text>
            </g>

            {/* LEVEL 3: PROVIDERS */}
            <g
              className={`mdb-ia-node${selectedNode === 'aws' ? ' is-selected' : ''}`}
              opacity={isDimmed('setup') ? 0.3 : 1}
              filter={selectedNode === 'aws' ? 'url(#ep-active)' : 'url(#ep-shadow)'}
              onClick={() => handleSelect('aws')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('aws')}
            >
              <rect
                x="206"
                y="414"
                width="84"
                height="80"
                rx="10"
                fill={selectedNode === 'aws' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'aws' ? '#2563EB' : '#CBD5E1'}
                strokeWidth={selectedNode === 'aws' ? '2.5' : '1.3'}
              />
              <rect x="206" y="414" width="84" height="20" rx="10" fill="url(#ep-node-grad)" />
              <rect x="206" y="424" width="84" height="10" fill="url(#ep-node-grad)" />
              <text x="216" y="428" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
                1.1.1
              </text>
              <text x="248" y="468" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="14" fontWeight="600" fill="#0F172A">
                AWS
              </text>
            </g>

            <g
              className={`mdb-ia-node${selectedNode === 'gc' ? ' is-selected' : ''}`}
              opacity={isDimmed('setup') ? 0.3 : 1}
              filter={selectedNode === 'gc' ? 'url(#ep-active)' : 'url(#ep-shadow)'}
              onClick={() => handleSelect('gc')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('gc')}
            >
              <rect
                x="304"
                y="414"
                width="88"
                height="80"
                rx="10"
                fill={selectedNode === 'gc' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'gc' ? '#2563EB' : '#CBD5E1'}
                strokeWidth={selectedNode === 'gc' ? '2.5' : '1.3'}
              />
              <rect x="304" y="414" width="88" height="20" rx="10" fill="url(#ep-node-grad)" />
              <rect x="304" y="424" width="88" height="10" fill="url(#ep-node-grad)" />
              <text x="314" y="428" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
                1.1.2
              </text>
              <text x="348" y="464" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="13.5" fontWeight="600" fill="#0F172A">
                Google
              </text>
              <text x="348" y="480" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11" fill="#64748B">
                Cloud
              </text>
            </g>

            {/* 1.1.3 More Clouds */}
            <g opacity={isDimmed('setup') ? 0.3 : 0.9}>
              <rect x="406" y="414" width="68" height="80" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="4 3" />
              <rect x="406" y="414" width="68" height="20" rx="10" fill="#64748B" />
              <rect x="406" y="424" width="68" height="10" fill="#64748B" />
              <text x="415" y="428" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
                1.1.3
              </text>
              <text x="440" y="468" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="16" fontWeight="700" fill="#64748B">
                •••
              </text>
            </g>

            {/* 1.2.1 Equinix */}
            <g
              className={`mdb-ia-node${selectedNode === 'equinix' ? ' is-selected' : ''}`}
              opacity={isDimmed('setup') ? 0.3 : 1}
              filter={selectedNode === 'equinix' ? 'url(#ep-active)' : 'url(#ep-shadow)'}
              onClick={() => handleSelect('equinix')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('equinix')}
            >
              <rect
                x="496"
                y="414"
                width="148"
                height="80"
                rx="10"
                fill={selectedNode === 'equinix' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'equinix' ? '#2563EB' : '#CBD5E1'}
                strokeWidth={selectedNode === 'equinix' ? '2.5' : '1.3'}
              />
              <rect x="496" y="414" width="148" height="20" rx="10" fill="url(#ep-node-grad)" />
              <rect x="496" y="424" width="148" height="10" fill="url(#ep-node-grad)" />
              <text x="508" y="428" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
                1.2.1
              </text>
              <text x="632" y="428" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#E0F2FE">
                ↗
              </text>
              <text x="570" y="464" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="14" fontWeight="600" fill="#0F172A">
                Equinix
              </text>
              <text x="570" y="481" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.8" fill="#64748B">
                IBX Direct Link
              </text>
            </g>

            {/* LEVEL 4: UNIFIED 2-STEP CONFIGURATION */}
            <g
              className={`mdb-ia-node${selectedNode === 'twostep' ? ' is-selected' : ''}`}
              opacity={isDimmed('setup') ? 0.3 : 1}
              filter={selectedNode === 'twostep' ? 'url(#ep-active)' : 'url(#ep-shadow)'}
              onClick={() => handleSelect('twostep')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelect('twostep')}
            >
              <rect
                x="206"
                y="540"
                width="84"
                height="96"
                rx="10"
                fill={selectedNode === 'twostep' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'twostep' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'twostep' ? '2.5' : '1.5'}
              />
              <rect x="206" y="540" width="84" height="20" rx="10" fill="url(#ep-node-grad)" />
              <rect x="206" y="550" width="84" height="10" fill="url(#ep-node-grad)" />
              <text x="214" y="554" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600" fill="#FFFFFF">
                1.1.1.1
              </text>
              <text x="248" y="586" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#0F172A">
                2-Step
              </text>
              <text x="248" y="603" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11" fontWeight="500" fill="#334155">
                Setup
              </text>
              <text x="248" y="622" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.2" fill="#2563EB">
                Unified Flow
              </text>

              <rect
                x="304"
                y="540"
                width="88"
                height="96"
                rx="10"
                fill={selectedNode === 'twostep' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'twostep' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'twostep' ? '2.5' : '1.5'}
              />
              <rect x="304" y="540" width="88" height="20" rx="10" fill="url(#ep-node-grad)" />
              <rect x="304" y="550" width="88" height="10" fill="url(#ep-node-grad)" />
              <text x="312" y="554" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600" fill="#FFFFFF">
                1.1.2.1
              </text>
              <text x="348" y="586" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#0F172A">
                2-Step
              </text>
              <text x="348" y="603" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11" fontWeight="500" fill="#334155">
                Setup
              </text>
              <text x="348" y="622" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.2" fill="#2563EB">
                Unified Flow
              </text>
            </g>

            {/* Right-side Architectural Callout Box */}
            <g opacity={focusLevel === 'services' ? 0.35 : 1}>
              <rect x="682" y="424" width="440" height="170" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
              <text x="706" y="454" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" letterSpacing="0.12em" fill="#0A6B84">
                ONE CONNECTION MODEL
              </text>
              <text x="706" y="482" fontFamily="IBM Plex Sans, sans-serif" fontSize="14.5" fontWeight="600" fill="#0F172A">
                Same decision tree, every service
              </text>
              <text x="706" y="508" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fill="#475569">
                • Every service starts in Network Settings (Level 0)
              </text>
              <text x="706" y="530" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fill="#475569">
                • Cloud vs. Colocation splits cleanly at Level 2
              </text>
              <text x="706" y="552" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fill="#475569">
                • AWS &amp; Google Cloud converge on the exact same 2-step setup
              </text>
              <text x="706" y="574" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fill="#475569">
                • New Edge products plug in as a branch—never a new console
              </text>
            </g>
          </svg>
        </div>

        {/* Selected Node Footer Inspector */}
        <div className="mdb-ia-inspector" aria-live="polite">
          <div className="mdb-ia-inspector__scope">
            <span className={`mdb-ia-scope-tag mdb-ia-scope-tag--${activeScopeClass}`}>
              {activeNote.levelTag}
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
