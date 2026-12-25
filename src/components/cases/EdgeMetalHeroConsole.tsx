import React, { useMemo, useState } from 'react';

interface ServerRow {
  id: string;
  name: string;
  location: string;
  serverType: string;
  osType: string;
  tags: string[];
  quantity: number;
  status: 'Running' | 'Stopped';
}

const INITIAL_SERVERS: ServerRow[] = [
  {
    id: 'srv-1',
    name: 'sv1-edge-01.equinix.com',
    location: 'SV1',
    serverType: 't1.small.x86',
    osType: 'CentOS 7',
    tags: ['Millennium', 'Project1'],
    quantity: 3,
    status: 'Running',
  },
  {
    id: 'srv-2',
    name: 'sv1-edge-02.equinix.com',
    location: 'SV1',
    serverType: 't1.small.x86',
    osType: 'CentOS 7',
    tags: ['Millennium'],
    quantity: 3,
    status: 'Running',
  },
  {
    id: 'srv-3',
    name: 'sv1-edge-03.equinix.com',
    location: 'SV1',
    serverType: 't1.small.x86',
    osType: 'Ubuntu LTS',
    tags: ['Project2'],
    quantity: 3,
    status: 'Running',
  },
  {
    id: 'srv-4',
    name: 'sv1-edge-04.equinix.com',
    location: 'SV1',
    serverType: 't1.small.x86',
    osType: 'Windows Server',
    tags: [],
    quantity: 3,
    status: 'Running',
  },
];

const PROJECT_TABS = ['All', 'Millennium', 'Project1'] as const;
const SUB_TABS = ['Overview', 'Network', 'IPs', 'Storage', 'Settings'] as const;

export const EdgeMetalHeroConsole: React.FC = () => {
  const [servers, setServers] = useState<ServerRow[]>(INITIAL_SERVERS);
  const [selectedIds, setSelectedIds] = useState<string[]>(['srv-2', 'srv-4']);
  const [activeProject, setActiveProject] = useState<(typeof PROJECT_TABS)[number]>('All');
  const [search, setSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [modalAction, setModalAction] = useState<'duplicate' | 'delete' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const visibleServers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return servers
      .filter((row) => {
        if (activeProject !== 'All' && !row.tags.includes(activeProject)) return false;
        if (!q) return true;
        return (
          row.name.toLowerCase().includes(q) ||
          row.location.toLowerCase().includes(q) ||
          row.serverType.toLowerCase().includes(q) ||
          row.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => (sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
  }, [servers, activeProject, search, sortAsc]);

  const selectedCount = selectedIds.filter((id) =>
    servers.some((row) => row.id === id)
  ).length;

  const allVisibleSelected =
    visibleServers.length > 0 &&
    visibleServers.every((row) => selectedIds.includes(row.id));

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      const visibleSet = new Set(visibleServers.map((r) => r.id));
      setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const next = new Set(selectedIds);
      visibleServers.forEach((r) => next.add(r.id));
      setSelectedIds(Array.from(next));
    }
  };

  const showToast = (msg: string) => {
    setFeedback(msg);
  };

  const handleConfirmAction = () => {
    if (modalAction === 'delete') {
      const toRemove = new Set(selectedIds);
      setServers((prev) => prev.filter((row) => !toRemove.has(row.id)));
      setSelectedIds([]);
      showToast(`Removed ${selectedCount} physical server group${selectedCount === 1 ? '' : 's'}.`);
    } else if (modalAction === 'duplicate') {
      const toClone = servers.filter((row) => selectedIds.includes(row.id));
      const clones: ServerRow[] = toClone.map((row, i) => ({
        ...row,
        id: `${row.id}-copy-${Date.now()}-${i}`,
        name: row.name.replace('.equinix.com', `-copy.equinix.com`),
      }));
      setServers((prev) => [...prev, ...clones]);
      showToast(`Duplicated ${clones.length} server configuration${clones.length === 1 ? '' : 's'} in SV1.`);
    }
    setModalAction(null);
  };

  const handleReset = () => {
    setServers(INITIAL_SERVERS);
    setSelectedIds(['srv-2', 'srv-4']);
    setActiveProject('All');
    setSearch('');
    setFeedback(null);
  };

  const isModified = servers.length !== INITIAL_SERVERS.length;

  return (
    <figure className="em-hero">
      <div className="em-console-frame" role="region" aria-label="Modernized Edge Metal Servers overview console">
        {/* Clean Modern Browser Chrome */}
        <div className="em-chrome">
          <div className="em-chrome__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="em-chrome__url">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span>edge.equinix.com/metal/servers</span>
          </div>
          <span className="em-chrome__hint">Interactive prototype</span>
        </div>

        {/* App Shell: Dark Left Nav Rail + Main Workspace */}
        <div className="em-shell">
          {/* Dark Equinix Edge Left Navigation */}
          <aside className="em-rail" aria-label="Edge Metal primary navigation">
            <div className="em-rail__brand" title="Equinix Edge Services">
              <svg width="20" height="16" viewBox="0 0 24 18" fill="none" aria-hidden="true">
                <path d="M2 14V4l3-2v12M8 15V3l3-1v13M14 14V2l3 1v12M20 14V4l2 1v9" stroke="#ED1C24" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="em-rail__icons">
              <span className="em-rail__icon" title="Overview">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z" />
                </svg>
              </span>
              <span className="em-rail__icon" title="Global Locations">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
              </span>
              <span className="em-rail__icon is-active" title="Servers" aria-current="page">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="6" rx="1.5" />
                  <rect x="3" y="14" width="18" height="6" rx="1.5" />
                  <circle cx="7" cy="7" r="1" fill="currentColor" />
                  <circle cx="7" cy="17" r="1" fill="currentColor" />
                </svg>
              </span>
              <span className="em-rail__icon" title="Cloud Connections">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17.5 19H9a5 5 0 1 1 1.4-9.8A6 6 0 0 1 21 13.5 4.5 4.5 0 0 1 17.5 19z" />
                </svg>
              </span>
              <span className="em-rail__icon" title="Settings">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </span>
            </div>
          </aside>

          {/* Main Console Canvas */}
          <div className="em-workspace">
            {/* Breadcrumb Bar */}
            <div className="em-topbar">
              <div className="em-crumbs">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 3L3 10.5V21h6.5v-6h5v6H21V10.5L12 3z" />
                </svg>
                <span className="em-crumbs__sep">›</span>
                <span>Edge Metal</span>
                <span className="em-crumbs__sep">›</span>
                <strong>Servers</strong>
              </div>
              <span className="em-metro-tag">SV1 · Silicon Valley</span>
            </div>

            {/* Section Title & Sub-Nav */}
            <div className="em-content">
              <div className="em-content__head">
                <h3 className="em-content__title">Servers</h3>
                <div className="em-content__head-actions">
                  {isModified && (
                    <button type="button" className="em-btn-subtle" onClick={handleReset}>
                      Reset demo
                    </button>
                  )}
                  <button
                    type="button"
                    className="em-ssh-btn"
                    onClick={() => showToast('SSH public key copied to clipboard (ed25519 · sv1-edge).')}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="7.5" cy="15.5" r="4.5" />
                      <path d="M11 12l9-9M17 6l3 3M14.5 8.5l2 2" />
                    </svg>
                    SSH Key
                  </button>
                </div>
              </div>

              <div className="em-subtabs" role="tablist" aria-label="Server views">
                {SUB_TABS.map((tab, idx) => (
                  <span
                    key={tab}
                    role="tab"
                    aria-selected={idx === 0}
                    className={`em-subtab${idx === 0 ? ' is-active' : ''}`}
                  >
                    {tab}
                  </span>
                ))}
              </div>

              {/* Information First: 3 Elevated Summary Cards */}
              <div className="em-kpis">
                <div className="em-kpi em-kpi--billing">
                  <span className="em-kpi__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </span>
                  <div className="em-kpi__body">
                    <span className="em-kpi__value">$7,350.00</span>
                    <span className="em-kpi__label">Current Billing</span>
                  </div>
                </div>

                <div className="em-kpi em-kpi--storage">
                  <span className="em-kpi__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="4.5" rx="1" />
                      <rect x="3" y="10" width="18" height="4.5" rx="1" />
                      <rect x="3" y="16" width="18" height="4.5" rx="1" />
                    </svg>
                  </span>
                  <div className="em-kpi__body">
                    <span className="em-kpi__value">90%</span>
                    <span className="em-kpi__label">Used Storage</span>
                  </div>
                  <div className="em-kpi__bar" aria-hidden="true">
                    <span style={{ width: '90%' }} />
                  </div>
                </div>

                <div className="em-kpi em-kpi--warnings">
                  <span className="em-kpi__icon em-kpi__icon--warn" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  </span>
                  <div className="em-kpi__body">
                    <span className="em-kpi__value">2</span>
                    <span className="em-kpi__label">Warnings</span>
                  </div>
                </div>
              </div>

              {/* Bulk Action Toolbar + Search */}
              <div className="em-toolbar">
                <div className="em-toolbar__actions" role="toolbar" aria-label="Bulk server actions">
                  <button
                    type="button"
                    className="em-icon-btn em-icon-btn--accent"
                    disabled={selectedCount === 0}
                    onClick={() => setModalAction('duplicate')}
                    title="Duplicate selected servers"
                    aria-label="Duplicate selected servers"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="em-icon-btn"
                    disabled={selectedCount === 0}
                    onClick={() => showToast(`Restart queued for ${selectedCount} selected server group${selectedCount === 1 ? '' : 's'}.`)}
                    title="Restart selected servers"
                    aria-label="Restart selected servers"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                      <polyline points="21 3 21 9 15 9" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="em-icon-btn"
                    disabled={selectedCount === 0}
                    onClick={() => showToast(`Stop signal sent to ${selectedCount} selected server group${selectedCount === 1 ? '' : 's'}.`)}
                    title="Stop selected servers"
                    aria-label="Stop selected servers"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="5" y="5" width="14" height="14" rx="2" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="em-icon-btn"
                    disabled={selectedCount === 0}
                    onClick={() => showToast(`Bulk edit drawer ready for ${selectedCount} server group${selectedCount === 1 ? '' : 's'}.`)}
                    title="Edit selected servers"
                    aria-label="Edit selected servers"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="em-icon-btn em-icon-btn--danger"
                    disabled={selectedCount === 0}
                    onClick={() => setModalAction('delete')}
                    title="Delete selected servers"
                    aria-label="Delete selected servers"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                  </button>
                  <span className="em-selection-count">
                    {selectedCount > 0 ? `${selectedCount} selected` : 'Select rows for bulk actions'}
                  </span>
                </div>

                <label className="em-search">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search hostname, tag..."
                    aria-label="Search servers"
                  />
                </label>
              </div>

              {/* Project Tabs + Fleet Table */}
              <div className="em-table-shell">
                <div className="em-project-tabs" role="tablist" aria-label="Filter by project">
                  {PROJECT_TABS.map((proj) => (
                    <button
                      key={proj}
                      type="button"
                      role="tab"
                      aria-selected={activeProject === proj}
                      className={`em-project-tab${activeProject === proj ? ' is-active' : ''}`}
                      onClick={() => setActiveProject(proj)}
                    >
                      {proj}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="em-project-tab em-project-tab--add"
                    onClick={() => showToast('New project view filter added.')}
                    aria-label="Add project tab"
                    title="Add project tab"
                  >
                    +
                  </button>
                </div>

                <div className="em-table-wrap">
                  <table className="em-table">
                    <thead>
                      <tr>
                        <th className="em-col-check">
                          <input
                            type="checkbox"
                            checked={allVisibleSelected}
                            onChange={toggleAllVisible}
                            aria-label="Select all visible servers"
                          />
                        </th>
                        <th>
                          <button
                            type="button"
                            className="em-sort-btn"
                            onClick={() => setSortAsc((s) => !s)}
                          >
                            Name <span aria-hidden="true">{sortAsc ? '↑' : '↓'}</span>
                          </button>
                        </th>
                        <th>Location</th>
                        <th>Server Type</th>
                        <th>OS Type</th>
                        <th>Tags</th>
                        <th className="em-col-qty">Quantity</th>
                        <th className="em-col-opt">Optional</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleServers.map((row) => {
                        const checked = selectedIds.includes(row.id);
                        return (
                          <tr key={row.id} className={checked ? 'is-checked' : ''}>
                            <td className="em-col-check">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleRow(row.id)}
                                aria-label={`Select ${row.name}`}
                              />
                            </td>
                            <td className="em-td-name">{row.name}</td>
                            <td>
                              <span className="em-loc-code">{row.location}</span>
                            </td>
                            <td className="em-td-mono">{row.serverType}</td>
                            <td>{row.osType}</td>
                            <td>
                              <div className="em-tags">
                                {row.tags.length > 0 ? (
                                  row.tags.map((tag) => (
                                    <span key={tag} className="em-tag">
                                      {tag}
                                    </span>
                                  ))
                                ) : (
                                  <span className="em-tag-empty">—</span>
                                )}
                              </div>
                            </td>
                            <td className="em-col-qty">{row.quantity}</td>
                            <td className="em-col-opt">
                              <span className="em-more" aria-hidden="true">•••</span>
                            </td>
                          </tr>
                        );
                      })}
                      {visibleServers.length === 0 && (
                        <tr>
                          <td colSpan={8} className="em-empty">
                            No servers match your current filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Action Feedback Strip */}
              {feedback && (
                <div className="em-toast" role="status">
                  <span>{feedback}</span>
                  <button type="button" onClick={() => setFeedback(null)} aria-label="Dismiss message">
                    ✕
                  </button>
                </div>
              )}
            </div>

            {/* Inline Destructive / Duplicate Confirmation Modal */}
            {modalAction && (
              <div className="em-modal-backdrop" role="dialog" aria-modal="true" aria-label="Confirm bulk server action">
                <div className="em-modal">
                  <div className="em-modal__head">
                    <span className={`em-modal__badge em-modal__badge--${modalAction}`}>
                      {modalAction === 'delete' ? '!' : '+'}
                    </span>
                    <h4>
                      {modalAction === 'delete'
                        ? `Delete ${selectedCount} server group${selectedCount === 1 ? '' : 's'}?`
                        : `Duplicate ${selectedCount} server group${selectedCount === 1 ? '' : 's'}?`}
                    </h4>
                  </div>
                  <p>
                    {modalAction === 'delete'
                      ? 'Removing physical servers across projects immediately releases the allocated hardware in SV1.'
                      : 'Clones hardware specs, OS image, and project tags into new physical server groups in SV1.'}
                  </p>
                  <div className="em-modal__actions">
                    <button type="button" className="em-modal__cancel" onClick={() => setModalAction(null)}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      className={`em-modal__confirm em-modal__confirm--${modalAction}`}
                      onClick={handleConfirmAction}
                    >
                      {modalAction === 'delete' ? 'Confirm Delete' : 'Confirm Duplicate'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <figcaption className="mdb-caption">
        <strong>Modernized Servers overview (interactive).</strong> Information-first billing, storage, and warning cards anchored above project tabs, live search, multi-select checkboxes, and confirmation-gated bulk actions. Try filtering projects or clicking Duplicate / Delete.
      </figcaption>
    </figure>
  );
};
