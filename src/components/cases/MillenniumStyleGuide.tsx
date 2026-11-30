import React, { useState } from 'react';

interface ColorToken {
  name: string;
  hex: string;
  usage: string;
  lightText?: boolean;
}

const COLOR_TOKENS: ColorToken[] = [
  { name: 'Gun Powder', hex: '#3F475A', usage: 'Sidebar & menu background', lightText: true },
  { name: 'Black Rock', hex: '#2A303C', usage: 'Primary text & selected nav', lightText: true },
  { name: 'Slate', hex: '#708096', usage: 'Page labels, table headers & pop-ups', lightText: true },
  { name: 'Link Water', hex: '#CBD0D8', usage: 'Inactive states & hairline surfaces' },
  { name: 'Edwin Blue', hex: '#3F95F8', usage: 'Primary actions, buttons & selections', lightText: true },
  { name: 'Mantis', hex: '#7AC558', usage: 'Active status & success states', lightText: true },
  { name: 'Buckthorn', hex: '#F69F2A', usage: 'Pending states & caution alerts', lightText: true },
  { name: 'Equinix Red', hex: '#ED1C24', usage: 'Destructive actions & warnings', lightText: true },
];

interface IconSpec {
  name: string;
  path: string;
  stroke?: string;
}

interface IconGroup {
  label: string;
  color: string;
  icons: IconSpec[];
}

const ICON_GROUPS: IconGroup[] = [
  {
    label: 'Navigation & Workspace',
    color: '#3F95F8',
    icons: [
      { name: 'Dashboard', path: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z' },
      { name: 'Metrics', path: 'M4 19h16M7 16V9m5 7V5m5 11v-4' },
      { name: 'Calendar', path: 'M4 7h16v13H4V7Zm4-3v3m8-3v3M4 11h16' },
      { name: 'Notifications', path: 'M6 16h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v3.5L6 16Zm4.5 3a1.5 1.5 0 0 0 3 0' },
      { name: 'Search', path: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4.35-4.35' },
      { name: 'Settings', path: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-3a7.4 7.4 0 0 0-.1-1l2-1.5-2-3.4-2.3.9a7.6 7.6 0 0 0-1.8-1L14.8 3h-4l-.4 2.5a7.6 7.6 0 0 0-1.8 1l-2.3-.9-2 3.4 2 1.5a7.4 7.4 0 0 0 0 2l-2 1.5 2 3.4 2.3-.9c.5.4 1.1.8 1.8 1l.4 2.5h4l.4-2.5c.7-.2 1.3-.6 1.8-1l2.3.9 2-3.4-2-1.5c.1-.3.1-.7.1-1Z' },
      { name: 'Visibility', path: 'M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z' },
      { name: 'Clock', path: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2' },
    ],
  },
  {
    label: 'Status & Governance',
    color: '#7AC558',
    icons: [
      { name: 'Ready', path: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-3.5-9 2.4 2.4L15.8 9.5', stroke: '#7AC558' },
      { name: 'Warning', path: 'M12 4 3 19h18L12 4Zm0 6v4m0 3h.01', stroke: '#F69F2A' },
      { name: 'Error', path: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-3-12 6 6m0-6-6 6', stroke: '#ED1C24' },
      { name: 'Info', path: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-10v5m0-8h.01', stroke: '#3F95F8' },
      { name: 'Locked', path: 'M6 11h12v9H6v-9Zm3 0V8a3 3 0 0 1 6 0v3', stroke: '#ED1C24' },
      { name: 'Unlocked', path: 'M6 11h12v9H6v-9Zm3 0V8a3 3 0 0 1 5.6-1.5', stroke: '#F69F2A' },
      { name: 'Add Node', path: 'M12 5v14M5 12h14', stroke: '#7AC558' },
      { name: 'Block', path: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM5.7 5.7l12.6 12.6', stroke: '#708096' },
    ],
  },
  {
    label: 'Cluster & Data Actions',
    color: '#3F475A',
    icons: [
      { name: 'Cloud Upload', path: 'M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 8.4 3.5 3.5 0 0 0 7 18Zm5-7v6m-2.5-3.5L12 11l2.5 2.5', stroke: '#3F95F8' },
      { name: 'Download', path: 'M12 4v11m-4-4 4 4 4-4M5 19h14', stroke: '#3F95F8' },
      { name: 'Edit', path: 'M4 20h4l10.5-10.5-4-4L4 16v4Zm8.5-12.5 4 4', stroke: '#3F95F8' },
      { name: 'Copy', path: 'M9 9h10v11H9V9ZM5 15H4V4h11v1', stroke: '#3F95F8' },
      { name: 'Delete', path: 'M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13', stroke: '#ED1C24' },
      { name: 'Sync', path: 'M20 11a8 8 0 0 0-14.5-4.5M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5M20 20v-4h-4', stroke: '#3F95F8' },
      { name: 'Share', path: 'M15 5l5 5-5 5M20 10H9a5 5 0 0 0-5 5v4', stroke: '#3F95F8' },
      { name: 'Mail', path: 'M4 6h16v12H4V6Zm0 1 8 6 8-6', stroke: '#3F95F8' },
    ],
  },
];

const DROPDOWN_OPTIONS = [
  'Silicon Valley (SV5)',
  'Ashburn (DC11)',
  'New York (NY5)',
  'Frankfurt (FR5)',
  'Singapore (SG3)',
];

export const MillenniumStyleGuide: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [radioChoice, setRadioChoice] = useState<'yes' | 'no'>('yes');
  const [checks, setChecks] = useState({ primary: true, secondary: false });
  const [toggleOn, setToggleOn] = useState(true);
  const [sliderVal, setSliderVal] = useState(64);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('Silicon Valley (SV5)');
  const [activeSeg, setActiveSeg] = useState(0);
  const [tags, setTags] = useState(['PostgreSQL 1.3', 'Replication ×3', 'Edge IBX']);

  const handleCopy = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1500);
  };

  return (
    <div className="mdb-ds">
      {/* Authentic Light-Surface Equinix Specimen Board */}
      <div className="mdb-ds-board">
        {/* 1. COLORS */}
        <div className="mdb-ds-block">
          <div className="mdb-ds-block__head">
            <h3 className="mdb-ds-block__title">Colors</h3>
            <span className="mdb-ds-block__hint">Click any swatch to copy hex</span>
          </div>
          <div className="mdb-ds-swatches">
            {COLOR_TOKENS.map((token) => (
              <button
                key={token.hex}
                type="button"
                className="mdb-ds-swatch"
                onClick={() => handleCopy(token.hex)}
                aria-label={`Copy ${token.name} ${token.hex}`}
              >
                <span
                  className="mdb-ds-swatch__circle"
                  style={{ backgroundColor: token.hex }}
                >
                  {copiedHex === token.hex && (
                    <span
                      className="mdb-ds-swatch__copied"
                      style={{ color: token.lightText ? '#FFFFFF' : '#2A303C' }}
                    >
                      Copied
                    </span>
                  )}
                </span>
                <span className="mdb-ds-swatch__name">{token.name}</span>
                <span className="mdb-ds-swatch__hex">{token.hex}</span>
                <span className="mdb-ds-swatch__usage">{token.usage}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. ICONOGRAPHY */}
        <div className="mdb-ds-block">
          <div className="mdb-ds-block__head">
            <h3 className="mdb-ds-block__title">Icons</h3>
            <span className="mdb-ds-block__hint">24px optical grid · 1.8px stroke</span>
          </div>
          <div className="mdb-ds-icon-groups">
            {ICON_GROUPS.map((group) => (
              <div key={group.label} className="mdb-ds-icon-group">
                <span className="mdb-ds-icon-group__label">{group.label}</span>
                <div className="mdb-ds-icon-row">
                  {group.icons.map((ic) => (
                    <div key={ic.name} className="mdb-ds-icon-cell" title={ic.name}>
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={ic.stroke ?? group.color}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={ic.path} />
                      </svg>
                      <span>{ic.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. LIVE COMPONENTS */}
        <div className="mdb-ds-block">
          <div className="mdb-ds-block__head">
            <h3 className="mdb-ds-block__title">Components</h3>
            <span className="mdb-ds-block__hint">Interactive specimen controls</span>
          </div>

          <div className="mdb-ds-comp-grid">
            {/* Column 1: Selection & Dropdown */}
            <div className="mdb-ds-comp-col">
              <span className="mdb-ds-subhead">Selection &amp; Inputs</span>

              <div className="mdb-ds-controls-row">
                <label className="mdb-ds-choice">
                  <input
                    type="radio"
                    name="mdb-demo-radio"
                    checked={radioChoice === 'yes'}
                    onChange={() => setRadioChoice('yes')}
                  />
                  <span>Auto-failover</span>
                </label>
                <label className="mdb-ds-choice">
                  <input
                    type="radio"
                    name="mdb-demo-radio"
                    checked={radioChoice === 'no'}
                    onChange={() => setRadioChoice('no')}
                  />
                  <span>Manual</span>
                </label>
              </div>

              <div className="mdb-ds-controls-row">
                <label className="mdb-ds-choice">
                  <input
                    type="checkbox"
                    checked={checks.primary}
                    onChange={(e) => setChecks((c) => ({ ...c, primary: e.target.checked }))}
                  />
                  <span>Encryption at rest</span>
                </label>
                <label className="mdb-ds-choice">
                  <input
                    type="checkbox"
                    checked={checks.secondary}
                    onChange={(e) => setChecks((c) => ({ ...c, secondary: e.target.checked }))}
                  />
                  <span>GDPR zone lock</span>
                </label>
              </div>

              <div className="mdb-ds-dropdown">
                <span className="mdb-ds-field-label">Primary IBX Region</span>
                <button
                  type="button"
                  className="mdb-ds-select-btn"
                  aria-expanded={dropdownOpen}
                  onClick={() => setDropdownOpen((o) => !o)}
                >
                  <span>{selectedRegion}</span>
                  <span aria-hidden="true">{dropdownOpen ? '▴' : '▾'}</span>
                </button>
                {dropdownOpen && (
                  <ul className="mdb-ds-select-menu" role="listbox">
                    {DROPDOWN_OPTIONS.map((opt) => (
                      <li key={opt}>
                        <button
                          type="button"
                          className={opt === selectedRegion ? 'is-selected' : ''}
                          onClick={() => {
                            setSelectedRegion(opt);
                            setDropdownOpen(false);
                          }}
                        >
                          {opt}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Column 2: Toggles, Slider & Tags */}
            <div className="mdb-ds-comp-col">
              <span className="mdb-ds-subhead">Toggles, Range &amp; Tags</span>

              <div className="mdb-ds-toggle-row">
                <button
                  type="button"
                  role="switch"
                  aria-checked={toggleOn}
                  className={`mdb-ds-switch${toggleOn ? ' is-on' : ''}`}
                  onClick={() => setToggleOn((v) => !v)}
                >
                  <span className="mdb-ds-switch__thumb" />
                </button>
                <span className="mdb-ds-toggle-label">
                  Cross-region sync: <strong>{toggleOn ? 'Enabled' : 'Paused'}</strong>
                </span>
              </div>

              <div className="mdb-ds-slider-wrap">
                <div className="mdb-ds-slider-head">
                  <span>Replication throughput</span>
                  <span className="mdb-ds-mono-val">{sliderVal} Gbps</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={sliderVal}
                  onChange={(e) => setSliderVal(Number(e.target.value))}
                  className="mdb-ds-range"
                  aria-label="Replication throughput in Gbps"
                />
              </div>

              <div className="mdb-ds-tags-area">
                <div className="mdb-ds-counters">
                  <span className="mdb-ds-badge mdb-ds-badge--solid">Ready</span>
                  <span className="mdb-ds-badge mdb-ds-badge--outline">Beta</span>
                  <span className="mdb-ds-count mdb-ds-count--blue">3</span>
                  <span className="mdb-ds-count mdb-ds-count--slate">9+</span>
                  <span className="mdb-ds-count mdb-ds-count--red">2</span>
                </div>

                <div className="mdb-ds-tag-list">
                  {tags.map((tag) => (
                    <span key={tag} className="mdb-ds-tag">
                      <span>{tag}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${tag}`}
                        onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {tags.length < 3 && (
                    <button
                      type="button"
                      className="mdb-ds-tag-reset"
                      onClick={() => setTags(['PostgreSQL 1.3', 'Replication ×3', 'Edge IBX'])}
                    >
                      Reset tags
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Column 3: Buttons & Segmented Bar */}
            <div className="mdb-ds-comp-col">
              <span className="mdb-ds-subhead">Buttons &amp; Action Hierarchy</span>

              <div className="mdb-ds-btn-matrix">
                <button type="button" className="mdb-eq-btn mdb-eq-btn--primary mdb-eq-btn--lg">
                  Create Universe
                </button>
                <button type="button" className="mdb-eq-btn mdb-eq-btn--primary">
                  Deploy Node
                </button>
                <button type="button" className="mdb-eq-btn mdb-eq-btn--outline">
                  Copy String
                </button>
                <button type="button" className="mdb-eq-btn mdb-eq-btn--subtle" disabled>
                  Provisioning…
                </button>
              </div>

              <div className="mdb-eq-seg" role="group" aria-label="Time range specimen">
                {['24h', '7 Days', '30 Days'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    className={activeSeg === idx ? 'is-active' : ''}
                    onClick={() => setActiveSeg(idx)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
