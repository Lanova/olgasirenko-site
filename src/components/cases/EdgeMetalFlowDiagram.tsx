import React, { useState } from 'react';

type FocusStage = 'all' | 'deploy' | 'manage';

interface MetalNode {
  id: string;
  stage: 'deploy' | 'manage';
  stageLabel: string;
  title: string;
  subtitle: string;
  items: string[];
}

const NODE_NOTES: Record<string, MetalNode> = {
  billing: {
    id: 'billing',
    stage: 'deploy',
    stageLabel: 'Level 0 · First-Time Setup',
    title: 'Ask for Billing Info',
    subtitle: 'One-time onboarding gate',
    items: [
      'Triggered automatically if the account has no billing details on file',
      'Asks for billing details and credentials once with a clear reason why',
      'Prevents empty dashboards or dead ends before launching physical hardware',
    ],
  },
  popup: {
    id: 'popup',
    stage: 'deploy',
    stageLabel: 'Confirmation Gate',
    title: 'Action Confirmation Modal',
    subtitle: 'Safeguard for provisioning & fleet actions',
    items: [
      'Opens after setup confirmation or destructive/bulk toolbar actions',
      'Explicitly confirms duplicating or deleting physical servers across projects',
      'Prevents costly mistakes on live bare-metal infrastructure',
    ],
  },
  deploy: {
    id: 'deploy',
    stage: 'deploy',
    stageLabel: 'Level 2 · Required Deployment',
    title: 'Deploy Server (Required Info)',
    subtitle: 'Minimal fast-path configuration',
    items: [
      'Captures only what is truly required: hostname, location, server type, size, and quantity',
      'Keeps first-time deployment focused without overwhelming beginners',
      'Reached from first-time entry, "+ New Server", or the Server Detail create loop',
    ],
  },
  additional: {
    id: 'additional',
    stage: 'deploy',
    stageLabel: 'Optional · Unfolded on Demand',
    title: 'Additional Information Unfolded',
    subtitle: 'Advanced deployment settings',
    items: [
      'Folded away by default so the primary deployment path stays short',
      'Exposes startup scripts, SSH keys, firewall policies, and optional fields on request',
      'Every setting remains editable later from the server detail page',
    ],
  },
  overview: {
    id: 'overview',
    stage: 'manage',
    stageLabel: 'Fleet Operations',
    title: 'Servers Overview',
    subtitle: 'Information first, then the fleet table',
    items: [
      'Top summary cards for Current Billing, Used Storage, and Warnings',
      'Bulk action toolbar (copy, restart, stop, edit, delete) with confirmation modals',
      'Multi-select server table filtered by project tabs, tags, and SSH key access',
    ],
  },
  ips: {
    id: 'ips',
    stage: 'manage',
    stageLabel: 'Fleet Operations',
    title: 'IPs & Networks',
    subtitle: 'Private network & cloud peering',
    items: [
      'Configure L2/L3 private networks across metros (NY, SV, DC)',
      'Assign management and elastic IPs across clusters and projects',
      'Directly reachable from both fleet overview and single-server views',
    ],
  },
  storage: {
    id: 'storage',
    stage: 'manage',
    stageLabel: 'Fleet Operations',
    title: 'Block Storage',
    subtitle: 'Attached storage volumes',
    items: [
      'Provision and attach block storage volumes across physical servers',
      'Inspect utilization and reallocate capacity across projects',
      'Cross-linked with both Overview and Firewall configuration',
    ],
  },
  firewall: {
    id: 'firewall',
    stage: 'manage',
    stageLabel: 'Fleet Operations',
    title: 'Firewall Policies',
    subtitle: 'Edge security rules',
    items: [
      'Define ingress/egress security policies at the fleet or server level',
      'Optional during initial deployment; configurable anytime after launch',
      'Consistent rule structure shared across Equinix Edge services',
    ],
  },
  detail: {
    id: 'detail',
    stage: 'manage',
    stageLabel: 'Single-Server Drill-Down',
    title: 'Detailed Server Overview',
    subtitle: 'Individual bare-metal machine view',
    items: [
      'Top cards for Current Charge, Bandwidth Usage, and Processor spec',
      'Full hardware metadata (location, IP, CPU, RAM, SSD, OS, console & SSH access)',
      'Supports launching another server directly (loops back to Deploy) or closing the task',
    ],
  },
  usage: {
    id: 'usage',
    stage: 'manage',
    stageLabel: 'Single-Server Drill-Down',
    title: 'Usage Graphs',
    subtitle: 'Inbound & outbound bandwidth telemetry',
    items: [
      'Average outbound and inbound transfer rates over selectable time windows',
      'Interactive time-series bandwidth graph for spotting traffic spikes',
      'Consistent tabbed navigation alongside Overview and Settings',
    ],
  },
  settings: {
    id: 'settings',
    stage: 'manage',
    stageLabel: 'Single-Server Drill-Down',
    title: 'Server Settings',
    subtitle: 'Post-deployment configuration',
    items: [
      'Edit optional deployment attributes (tags, startup scripts, SSH keys, credentials)',
      'Keeps advanced controls one click away without slowing initial deployment',
      'Direct jump available from Server Detail or Usage Graphs',
    ],
  },
};

const STAGE_SUMMARIES: Record<FocusStage, string> = {
  all: 'Showing the complete Edge Metal user flow — onboarding, required vs. optional deployment, fleet management, and server drill-down',
  deploy: 'Filtered to Onboarding & Deploy — Level 0 billing gate, confirmation modal, minimal required server deploy, and optional unfolded settings',
  manage: 'Filtered to Fleet & Server Ops — Servers overview, IPs/Networks, Block Storage, Firewall, and single-server detail, usage graphs, and settings',
};

export const EdgeMetalFlowDiagram: React.FC = () => {
  const [focusStage, setFocusStage] = useState<FocusStage>('all');
  const [selectedNode, setSelectedNode] = useState<string>('deploy');

  const isDimmed = (stage: 'deploy' | 'manage') =>
    focusStage !== 'all' && focusStage !== stage;

  const handleSelectNode = (nodeId: string) => {
    setSelectedNode(nodeId);
    const node = NODE_NOTES[nodeId];
    if (node && focusStage !== 'all' && focusStage !== node.stage) {
      setFocusStage(node.stage);
    }
  };

  const activeNote = NODE_NOTES[selectedNode] ?? NODE_NOTES.deploy;
  const activeScopeClass =
    (focusStage === 'all' ? activeNote.stage : focusStage) === 'deploy'
      ? 'level1'
      : 'level2';

  return (
    <div className="mdb-ia">
      <div className="mdb-figure-bar">
        <div className="mdb-figure-meta">
          <span className="mdb-figure-label">Edge Metal user flow</span>
          <span className="mdb-figure-cue">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 3l14 9-6.5 1.5L10 20 5 3z" />
            </svg>
            Click any step below to inspect
          </span>
        </div>

        <div className="mdb-segmented" role="group" aria-label="Highlight flow stage">
          <button
            type="button"
            className={`mdb-segmented__btn${focusStage === 'all' ? ' is-active' : ''}`}
            onClick={() => setFocusStage('all')}
          >
            All stages
          </button>
          <button
            type="button"
            className={`mdb-segmented__btn${focusStage === 'deploy' ? ' is-active' : ''}`}
            onClick={() => {
              setFocusStage('deploy');
              if (NODE_NOTES[selectedNode]?.stage !== 'deploy') {
                setSelectedNode('deploy');
              }
            }}
          >
            Onboarding &amp; Deploy
          </button>
          <button
            type="button"
            className={`mdb-segmented__btn${focusStage === 'manage' ? ' is-active' : ''}`}
            onClick={() => {
              setFocusStage('manage');
              if (NODE_NOTES[selectedNode]?.stage !== 'manage') {
                setSelectedNode('overview');
              }
            }}
          >
            Fleet &amp; Server Ops
          </button>
        </div>
      </div>

      <div className="mdb-ia-frame">
        <div className="mdb-ia-canvas">
          <svg
            viewBox="0 0 1160 690"
            className="mdb-ia-svg"
            role="img"
            aria-label="Equinix Edge Metal User Flow showing onboarding billing gate, required and optional server deployment, fleet overview with IPs/Networks, Block Storage, and Firewall, and single-server drill-down with Usage Graphs and Settings"
          >
            <defs>
              <filter id="em-card-shadow" x="-6%" y="-6%" width="112%" height="116%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0F172A" floodOpacity="0.08" />
              </filter>
              <filter id="em-card-active" x="-8%" y="-8%" width="116%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#2563EB" floodOpacity="0.22" />
              </filter>
              <marker id="em-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#2563EB" />
              </marker>
              <marker id="em-arrow-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="em-arrow-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#EA580C" />
              </marker>
              <marker id="em-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#16A34A" />
              </marker>
              <marker id="em-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#9F1239" />
              </marker>
            </defs>

            {/* Clean Architectural Canvas */}
            <rect x="0" y="0" width="1160" height="690" rx="14" fill="#F8FAFC" />

            {/* Left Navigation Rail (Peer Edge Metal Menu Tabs) */}
            <rect x="20" y="20" width="146" height="650" rx="12" fill="#1E293B" />
            <text x="36" y="48" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" letterSpacing="0.14em" fill="#94A3B8">
              EDGE METAL NAV
            </text>

            {/* Active Servers Menu Tab */}
            <rect x="32" y="66" width="122" height="40" rx="8" fill="#2563EB" />
            <text x="93" y="90" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">
              Servers Tab
            </text>

            {/* Sibling Menu Tabs */}
            <rect x="32" y="132" width="122" height="36" rx="8" fill="#334155" />
            <text x="93" y="154" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="500" fill="#E2E8F0">
              Network Tab
            </text>
            <path d="M 93 168 L 93 186" stroke="#64748B" strokeWidth="1.25" fill="none" />

            <rect x="32" y="186" width="122" height="36" rx="8" fill="#334155" />
            <text x="93" y="208" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="500" fill="#E2E8F0">
              Storage Tab
            </text>
            <path d="M 93 222 L 93 240" stroke="#64748B" strokeWidth="1.25" fill="none" />

            <rect x="32" y="240" width="122" height="36" rx="8" fill="#334155" />
            <text x="93" y="262" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="500" fill="#E2E8F0">
              Miscellaneous
            </text>

            {/* Legend inside Sidebar */}
            <line x1="36" y1="538" x2="150" y2="538" stroke="#334155" strokeWidth="1" />
            <text x="36" y="560" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" letterSpacing="0.12em" fill="#94A3B8">
              FLOW LEGEND
            </text>
            <circle cx="42" cy="580" r="4" fill="#2563EB" />
            <text x="53" y="584" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#CBD5E1">
              Primary path
            </text>
            <circle cx="42" cy="602" r="4" fill="#EA580C" />
            <text x="53" y="606" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#CBD5E1">
              Confirmation
            </text>
            <circle cx="42" cy="624" r="4" fill="#16A34A" />
            <text x="53" y="628" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#CBD5E1">
              Create loop
            </text>
            <circle cx="42" cy="646" r="4" fill="#9F1239" />
            <text x="53" y="650" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#CBD5E1">
              Exit / End
            </text>

            {/* BAND 1: ONBOARDING & DEPLOYMENT (Levels 0-2) */}
            <rect
              x="184"
              y="20"
              width="956"
              height="244"
              rx="12"
              fill="#FFFFFF"
              stroke={focusStage === 'deploy' ? '#0A6B84' : '#E2E8F0'}
              strokeWidth={focusStage === 'deploy' ? '2' : '1.25'}
              opacity={isDimmed('deploy') ? 0.3 : 1}
            />
            <text
              x="204"
              y="46"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.14em"
              fill="#0A6B84"
              opacity={isDimmed('deploy') ? 0.3 : 1}
            >
              LEVELS 0–2 · FIRST-TIME BILLING &amp; PROGRESSIVE SERVER DEPLOYMENT
            </text>

            {/* BAND 2: FLEET OVERVIEW & SERVER DRILL-DOWN */}
            <rect
              x="184"
              y="282"
              width="956"
              height="388"
              rx="12"
              fill="#FFFFFF"
              stroke={focusStage === 'manage' ? '#1D4ED8' : '#E2E8F0'}
              strokeWidth={focusStage === 'manage' ? '2' : '1.25'}
              opacity={isDimmed('manage') ? 0.3 : 1}
            />
            <text
              x="204"
              y="308"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              fontWeight="600"
              letterSpacing="0.14em"
              fill="#1D4ED8"
              opacity={isDimmed('manage') ? 0.3 : 1}
            >
              FLEET OVERVIEW &amp; SINGLE-SERVER DRILL-DOWN
            </text>

            {/* ENTRY ROUTING FROM SERVERS TAB */}
            <g opacity={isDimmed('deploy') ? 0.25 : 1}>
              {/* Entry node: Servers Entry Point */}
              <rect x="524" y="36" width="166" height="32" rx="16" fill="#0F172A" />
              <text x="607" y="56" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Servers Menu Entry
              </text>
              {/* Connection from left sidebar Servers Tab to Entry pill */}
              <path d="M 154 86 L 172 86 L 172 52 L 518 52" stroke="#475569" strokeWidth="1.4" strokeDasharray="3 3" fill="none" markerEnd="url(#em-arrow-slate)" />

              {/* Branch 1: No billing info -> Billing Gate */}
              <path d="M 524 52 L 420 52 L 420 90 L 392 90" stroke="#DC2626" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-orange)" />
              <rect x="424" y="58" width="88" height="18" rx="4" fill="#FEF2F2" />
              <text x="468" y="70" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#B91C1C">
                No billing info
              </text>

              {/* Branch 2: No server created -> Deploy Server */}
              <path d="M 607 68 L 607 110" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#em-arrow-blue)" />
              <rect x="546" y="79" width="122" height="18" rx="4" fill="#EFF6FF" />
              <text x="607" y="91" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#1D4ED8">
                No servers created
              </text>

              {/* Billing Gate -> Confirmation Popup -> Deploy Server */}
              <path d="M 294 142 L 294 166" stroke="#EA580C" strokeWidth="1.5" fill="none" markerEnd="url(#em-arrow-orange)" />
              <path d="M 386 206 L 496 206 L 496 164 L 508 164" stroke="#EA580C" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-orange)" />

              {/* Deploy -> Optional Additional Info */}
              <path d="M 718 158 L 866 158" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="4 3" fill="none" markerEnd="url(#em-arrow-blue)" />
              <rect x="734" y="138" width="118" height="18" rx="4" fill="#EFF6FF" />
              <text x="793" y="150" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="500" fill="#1D4ED8">
                If optional unfolded
              </text>
            </g>

            {/* CROSS-BAND CONNECTORS */}
            <g opacity={focusStage === 'all' ? 1 : 0.45}>
              {/* Branch 3: Servers created -> directly to Fleet Overview */}
              <path d="M 690 52 L 800 52 L 800 250 L 352 250 L 352 326" stroke="#334155" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-slate)" />
              <rect x="706" y="34" width="96" height="18" rx="4" fill="#F1F5F9" />
              <text x="754" y="46" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#334155">
                Servers exist
              </text>

              {/* Deploy (fast path) -> Fleet Overview */}
              <path d="M 614 212 L 614 270 L 384 270 L 384 326" stroke="#2563EB" strokeWidth="1.75" fill="none" markerEnd="url(#em-arrow-blue)" />
              <text x="530" y="264" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="500" fill="#1D4ED8">
                Deploy complete → Overview
              </text>

              {/* Additional Info Unfolded -> Fleet Overview */}
              <path d="M 988 206 L 988 270 L 614 270" stroke="#2563EB" strokeWidth="1.4" strokeDasharray="4 3" fill="none" />

              {/* Fleet Overview action buttons -> Popup Confirmation */}
              <path d="M 244 332 L 244 252 L 294 252 L 294 246" stroke="#EA580C" strokeWidth="1.5" strokeDasharray="4 3" fill="none" markerEnd="url(#em-arrow-orange)" />
              <text x="200" y="294" fontFamily="IBM Plex Sans, sans-serif" fontSize="9" fontWeight="600" fill="#C2410C">
                Bulk action
              </text>
            </g>

            {/* FLEET & SERVER DRILL-DOWN CONNECTORS */}
            <g opacity={isDimmed('manage') ? 0.25 : 1}>
              {/* Fleet Overview -> IPs -> Block Storage -> Firewall */}
              <path d="M 464 388 L 510 388" stroke="#2563EB" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-blue)" />
              <path d="M 692 388 L 732 388" stroke="#2563EB" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-blue)" />
              <path d="M 906 388 L 946 388" stroke="#2563EB" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-blue)" />

              {/* Cross-tab return rail under IPs / Storage / Firewall */}
              <path d="M 600 444 L 600 462 L 1030 462 L 1030 444" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="3 3" fill="none" />
              <path d="M 818 444 L 818 462" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="3 3" fill="none" />

              {/* Fleet Overview -> Detailed Server View */}
              <path d="M 332 458 L 332 504" stroke="#2563EB" strokeWidth="1.8" fill="none" markerEnd="url(#em-arrow-blue)" />
              <text x="344" y="486" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fontWeight="600" fill="#1D4ED8">
                Select server row
              </text>

              {/* Server Detail -> Usage Graphs -> Settings */}
              <path d="M 464 562 L 510 562" stroke="#2563EB" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-blue)" />
              <path d="M 692 562 L 732 562" stroke="#2563EB" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-blue)" />

              {/* Direct jump Server Detail -> Settings */}
              <path d="M 412 618 L 412 642 L 818 642 L 818 624" stroke="#475569" strokeWidth="1.35" strokeDasharray="4 3" fill="none" markerEnd="url(#em-arrow-slate)" />

              {/* Create new server? YES -> Deploy Server */}
              <path d="M 464 532 L 486 532 L 486 184 L 508 184" stroke="#16A34A" strokeWidth="1.8" fill="none" markerEnd="url(#em-arrow-green)" />
              <rect x="466" y="466" width="114" height="20" rx="4" fill="#F0FDF4" stroke="#BBF7D0" />
              <text x="523" y="480" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#15803D">
                Create new? Yes ↑
              </text>

              {/* Create new server? NO -> End */}
              <path d="M 906 562 L 960 562" stroke="#9F1239" strokeWidth="1.6" fill="none" markerEnd="url(#em-arrow-red)" />
              <text x="933" y="553" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#9F1239">
                Done
              </text>
            </g>

            {/* NODE: LEVEL 0 BILLING GATE */}
            <g
              className={`mdb-ia-node${selectedNode === 'billing' ? ' is-selected' : ''}`}
              opacity={isDimmed('deploy') ? 0.3 : 1}
              filter={selectedNode === 'billing' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('billing')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('billing')}
            >
              <rect
                x="204"
                y="68"
                width="182"
                height="74"
                rx="10"
                fill={selectedNode === 'billing' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'billing' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'billing' ? '2.5' : '1.75'}
                strokeDasharray="6 4"
              />
              <text x="218" y="92" fontFamily="IBM Plex Mono, monospace" fontSize="8.8" fontWeight="600" fill="#0A6B84">
                LEVEL 0 · GATE
              </text>
              <text x="374" y="92" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#3F95F8">
                ↗
              </text>
              <text x="218" y="112" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="600" fill="#0F172A">
                Ask for Billing Info
              </text>
              <text x="218" y="129" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fill="#64748B">
                Credentials &amp; payment once
              </text>
            </g>

            {/* NODE: POP-UP CONFIRMATION */}
            <g
              className={`mdb-ia-node${selectedNode === 'popup' ? ' is-selected' : ''}`}
              opacity={isDimmed('deploy') ? 0.3 : 1}
              filter={selectedNode === 'popup' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('popup')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('popup')}
            >
              <rect
                x="204"
                y="172"
                width="182"
                height="68"
                rx="10"
                fill={selectedNode === 'popup' ? '#FFF7ED' : '#EA580C'}
                stroke={selectedNode === 'popup' ? '#EA580C' : '#C2410C'}
                strokeWidth={selectedNode === 'popup' ? '2.5' : '1.25'}
              />
              <text
                x="218"
                y="196"
                fontFamily="IBM Plex Sans, sans-serif"
                fontSize="11.5"
                fontWeight="600"
                fill={selectedNode === 'popup' ? '#9A3412' : '#FFFFFF'}
              >
                Action Confirmation
              </text>
              <text
                x="374"
                y="195"
                textAnchor="end"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
                fill={selectedNode === 'popup' ? '#EA580C' : '#FED7AA'}
              >
                ↗
              </text>
              <text
                x="218"
                y="214"
                fontFamily="IBM Plex Sans, sans-serif"
                fontSize="9.5"
                fill={selectedNode === 'popup' ? '#C2410C' : '#FFEDD5'}
              >
                Pop-up modal on action
              </text>
              <text
                x="218"
                y="228"
                fontFamily="IBM Plex Sans, sans-serif"
                fontSize="9.5"
                fill={selectedNode === 'popup' ? '#C2410C' : '#FFEDD5'}
              >
                button (duplicate / delete)
              </text>
            </g>

            {/* NODE: DEPLOY SERVER (REQUIRED INFO) */}
            <g
              className={`mdb-ia-node${selectedNode === 'deploy' ? ' is-selected' : ''}`}
              opacity={isDimmed('deploy') ? 0.3 : 1}
              filter={selectedNode === 'deploy' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('deploy')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('deploy')}
            >
              <rect
                x="514"
                y="114"
                width="204"
                height="98"
                rx="10"
                fill={selectedNode === 'deploy' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'deploy' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'deploy' ? '2.6' : '1.75'}
              />
              <rect x="514" y="114" width="204" height="32" rx="10" fill="#2563EB" />
              <rect x="514" y="134" width="204" height="12" fill="#2563EB" />
              <text x="528" y="135" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Deploy Server (Required)
              </text>
              <text x="706" y="134" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#DBEAFE">
                ↗
              </text>
              <text x="528" y="166" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • Hostname &amp; Location
              </text>
              <text x="528" y="182" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • Server type, size &amp; qty
              </text>
              <text x="528" y="198" fontFamily="IBM Plex Mono, monospace" fontSize="8.8" fill="#64748B">
                Optional fields folded ↓
              </text>
            </g>

            {/* NODE: ADDITIONAL INFORMATION UNFOLDED */}
            <g
              className={`mdb-ia-node${selectedNode === 'additional' ? ' is-selected' : ''}`}
              opacity={isDimmed('deploy') ? 0.3 : 1}
              filter={selectedNode === 'additional' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('additional')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('additional')}
            >
              <rect
                x="872"
                y="114"
                width="244"
                height="92"
                rx="10"
                fill={selectedNode === 'additional' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'additional' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'additional' ? '2.5' : '1.25'}
              />
              <rect x="872" y="114" width="244" height="30" rx="10" fill="#3F95F8" />
              <rect x="872" y="132" width="244" height="12" fill="#3F95F8" />
              <text x="886" y="134" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Additional Info (Unfolded)
              </text>
              <text x="1104" y="133" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="886" y="164" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • Startup scripts &amp; SSH keys
              </text>
              <text x="886" y="180" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • Firewall &amp; custom features
              </text>
              <text x="886" y="196" fontFamily="IBM Plex Sans, sans-serif" fontSize="9.5" fill="#64748B">
                Optional — can also be set later
              </text>
            </g>

            {/* NODE: FLEET OVERVIEW */}
            <g
              className={`mdb-ia-node${selectedNode === 'overview' ? ' is-selected' : ''}`}
              opacity={isDimmed('manage') ? 0.3 : 1}
              filter={selectedNode === 'overview' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('overview')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('overview')}
            >
              <rect
                x="204"
                y="332"
                width="260"
                height="126"
                rx="10"
                fill={selectedNode === 'overview' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'overview' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'overview' ? '2.6' : '1.75'}
              />
              <rect x="204" y="332" width="260" height="32" rx="10" fill="#1E293B" />
              <rect x="204" y="352" width="260" height="12" fill="#1E293B" />
              <text x="218" y="353" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">
                Servers Overview
              </text>
              <text x="452" y="352" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#93C5FD">
                ↗
              </text>
              <text x="218" y="383" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • Summary cards: Billing, Storage, Warnings
              </text>
              <text x="218" y="400" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • SSH Key shortcut &amp; project tag tabs
              </text>
              <text x="218" y="417" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • Bulk action toolbar (copy, stop, delete)
              </text>
              <text x="218" y="436" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#64748B">
                MULTI-SELECT FLEET TABLE
              </text>
            </g>

            {/* NODE: IPS / NETWORKS */}
            <g
              className={`mdb-ia-node${selectedNode === 'ips' ? ' is-selected' : ''}`}
              opacity={isDimmed('manage') ? 0.3 : 1}
              filter={selectedNode === 'ips' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('ips')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('ips')}
            >
              <rect
                x="516"
                y="344"
                width="176"
                height="98"
                rx="10"
                fill={selectedNode === 'ips' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'ips' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'ips' ? '2.5' : '1.25'}
              />
              <rect x="516" y="344" width="176" height="30" rx="10" fill="#3F95F8" />
              <rect x="516" y="362" width="176" height="12" fill="#3F95F8" />
              <text x="530" y="364" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                IPs / Networks
              </text>
              <text x="680" y="363" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="530" y="394" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                Private networks across
              </text>
              <text x="530" y="410" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                NY, SV, DC &amp; elastic IPs
              </text>
            </g>

            {/* NODE: BLOCK STORAGE */}
            <g
              className={`mdb-ia-node${selectedNode === 'storage' ? ' is-selected' : ''}`}
              opacity={isDimmed('manage') ? 0.3 : 1}
              filter={selectedNode === 'storage' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('storage')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('storage')}
            >
              <rect
                x="738"
                y="344"
                width="168"
                height="98"
                rx="10"
                fill={selectedNode === 'storage' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'storage' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'storage' ? '2.5' : '1.25'}
              />
              <rect x="738" y="344" width="168" height="30" rx="10" fill="#3F95F8" />
              <rect x="738" y="362" width="168" height="12" fill="#3F95F8" />
              <text x="752" y="364" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Block Storage
              </text>
              <text x="894" y="363" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="752" y="394" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                Attach &amp; distribute
              </text>
              <text x="752" y="410" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                volumes across servers
              </text>
            </g>

            {/* NODE: FIREWALL */}
            <g
              className={`mdb-ia-node${selectedNode === 'firewall' ? ' is-selected' : ''}`}
              opacity={isDimmed('manage') ? 0.3 : 1}
              filter={selectedNode === 'firewall' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('firewall')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('firewall')}
            >
              <rect
                x="952"
                y="344"
                width="164"
                height="98"
                rx="10"
                fill={selectedNode === 'firewall' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'firewall' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'firewall' ? '2.5' : '1.25'}
              />
              <rect x="952" y="344" width="164" height="30" rx="10" fill="#3F95F8" />
              <rect x="952" y="362" width="164" height="12" fill="#3F95F8" />
              <text x="966" y="364" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Firewall
              </text>
              <text x="1104" y="363" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="966" y="394" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                Ingress &amp; egress rules
              </text>
              <text x="966" y="410" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                for fleet security
              </text>
            </g>

            {/* NODE: SERVER DETAIL (OVERVIEW) */}
            <g
              className={`mdb-ia-node${selectedNode === 'detail' ? ' is-selected' : ''}`}
              opacity={isDimmed('manage') ? 0.3 : 1}
              filter={selectedNode === 'detail' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('detail')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('detail')}
            >
              <rect
                x="204"
                y="510"
                width="260"
                height="108"
                rx="10"
                fill={selectedNode === 'detail' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'detail' ? '#2563EB' : '#3F95F8'}
                strokeWidth={selectedNode === 'detail' ? '2.6' : '1.5'}
              />
              <rect x="204" y="510" width="260" height="32" rx="10" fill="#3F475A" />
              <rect x="204" y="530" width="260" height="12" fill="#3F475A" />
              <text x="218" y="531" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="600" fill="#FFFFFF">
                Server Detail · Overview
              </text>
              <text x="452" y="530" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#CBD5E1">
                ↗
              </text>
              <text x="218" y="562" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • Current charge, bandwidth &amp; CPU spec
              </text>
              <text x="218" y="579" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                • Console access, SSH key &amp; hardware info
              </text>
              <text x="218" y="596" fontFamily="IBM Plex Mono, monospace" fontSize="8.8" fill="#64748B">
                SINGLE-MACHINE WORKSPACE
              </text>
            </g>

            {/* NODE: USAGE GRAPHS */}
            <g
              className={`mdb-ia-node${selectedNode === 'usage' ? ' is-selected' : ''}`}
              opacity={isDimmed('manage') ? 0.3 : 1}
              filter={selectedNode === 'usage' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('usage')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('usage')}
            >
              <rect
                x="516"
                y="510"
                width="176"
                height="108"
                rx="10"
                fill={selectedNode === 'usage' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'usage' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'usage' ? '2.5' : '1.25'}
              />
              <rect x="516" y="510" width="176" height="30" rx="10" fill="#3F95F8" />
              <rect x="516" y="528" width="176" height="12" fill="#3F95F8" />
              <text x="530" y="530" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Usage Graphs
              </text>
              <text x="680" y="529" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <rect x="530" y="552" width="148" height="48" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
              <path d="M 536 594 L 560 594 L 578 564 L 628 564 L 648 594 L 672 594 L 672 598 L 536 598 Z" fill="#86EFAC" opacity="0.7" />
              <path d="M 536 594 L 580 584 L 620 588 L 656 582 L 672 592" stroke="#2563EB" strokeWidth="1.5" fill="none" />
            </g>

            {/* NODE: SETTINGS */}
            <g
              className={`mdb-ia-node${selectedNode === 'settings' ? ' is-selected' : ''}`}
              opacity={isDimmed('manage') ? 0.3 : 1}
              filter={selectedNode === 'settings' ? 'url(#em-card-active)' : 'url(#em-card-shadow)'}
              onClick={() => handleSelectNode('settings')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectNode('settings')}
            >
              <rect
                x="738"
                y="510"
                width="168"
                height="108"
                rx="10"
                fill={selectedNode === 'settings' ? '#EFF6FF' : '#FFFFFF'}
                stroke={selectedNode === 'settings' ? '#2563EB' : '#94A3B8'}
                strokeWidth={selectedNode === 'settings' ? '2.5' : '1.25'}
              />
              <rect x="738" y="510" width="168" height="30" rx="10" fill="#3F95F8" />
              <rect x="738" y="528" width="168" height="12" fill="#3F95F8" />
              <text x="752" y="530" fontFamily="IBM Plex Sans, sans-serif" fontSize="11.5" fontWeight="600" fill="#FFFFFF">
                Settings
              </text>
              <text x="894" y="529" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#E0F2FE">
                ↗
              </text>
              <text x="752" y="562" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                Deferred optional config,
              </text>
              <text x="752" y="578" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" fill="#334155">
                tags, scripts &amp; keys
              </text>
            </g>

            {/* TERMINAL END PILL */}
            <g opacity={isDimmed('manage') ? 0.3 : 1}>
              <rect x="968" y="540" width="132" height="44" rx="22" fill="#6B102E" />
              <text x="1034" y="567" textAnchor="middle" fontFamily="IBM Plex Sans, sans-serif" fontSize="13" fontWeight="600" fill="#FFFFFF">
                End Flow
              </text>
            </g>
          </svg>
        </div>

        {/* Selected Node & Active Stage Footer Inspector */}
        <div className="mdb-ia-inspector" aria-live="polite">
          <div className="mdb-ia-inspector__scope">
            <span className={`mdb-ia-scope-tag mdb-ia-scope-tag--${activeScopeClass}`}>
              {focusStage === 'deploy'
                ? 'Onboarding & Deploy'
                : focusStage === 'manage'
                  ? 'Fleet & Server Ops'
                  : activeNote.stageLabel}
            </span>
            <span className="mdb-ia-scope-note">{STAGE_SUMMARIES[focusStage]}</span>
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
