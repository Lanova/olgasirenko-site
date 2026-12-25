import React, { useMemo, useState } from 'react';

type WizardStep = 1 | 2 | 3;
type EngineType = 'postgresql' | 'cassandra';
type ReplicationFactor = 1 | 3 | 5 | 7;

interface MetroOption {
  code: string;
  city: string;
  zones: { id: string; label: string }[];
}

interface AzRow {
  uid: string;
  zoneId: string;
  nodes: number;
  preferred: boolean;
}

interface NodeTier {
  id: 'small' | 'medium' | 'large';
  label: string;
  monthlyPerNode: number;
}

const METROS: MetroOption[] = [
  {
    code: 'NY',
    city: 'New York',
    zones: [
      { id: 'NY1', label: 'New York 1 (NY1)' },
      { id: 'NY2', label: 'New York 2 (NY2)' },
    ],
  },
  {
    code: 'DC',
    city: 'Washington D.C.',
    zones: [
      { id: 'DC1', label: 'Washington D.C. 1 (DC1)' },
      { id: 'DC2', label: 'Washington D.C. 2 (DC2)' },
    ],
  },
  {
    code: 'SV',
    city: 'Silicon Valley',
    zones: [
      { id: 'SV1', label: 'Silicon Valley 1 (SV1)' },
      { id: 'SV2', label: 'Silicon Valley 2 (SV2)' },
    ],
  },
  {
    code: 'FR',
    city: 'Frankfurt',
    zones: [
      { id: 'FR1', label: 'Frankfurt 1 (FR1)' },
      { id: 'FR2', label: 'Frankfurt 2 (FR2)' },
    ],
  },
  {
    code: 'SG',
    city: 'Singapore',
    zones: [
      { id: 'SG1', label: 'Singapore 1 (SG1)' },
      { id: 'SG2', label: 'Singapore 2 (SG2)' },
    ],
  },
];

const NODE_TIERS: NodeTier[] = [
  { id: 'small', label: 'Small (4 cores, 7.5GB RAM)', monthlyPerNode: 42 },
  { id: 'medium', label: 'Medium (8 cores, 15GB RAM)', monthlyPerNode: 84 },
  { id: 'large', label: 'Large (16 cores, 30GB RAM)', monthlyPerNode: 168 },
];

const RF_OPTIONS: ReplicationFactor[] = [1, 3, 5, 7];
const NODE_COUNT_OPTIONS = [1, 3, 5, 7, 9];
const VOLUME_OPTIONS = [1, 2, 3, 4];

const INITIAL_AZ_ROWS: AzRow[] = [
  { uid: 'az-1', zoneId: 'NY1', nodes: 2, preferred: true },
  { uid: 'az-2', zoneId: 'DC1', nodes: 1, preferred: false },
  { uid: 'az-3', zoneId: 'SV1', nodes: 1, preferred: false },
  { uid: 'az-4', zoneId: 'SV2', nodes: 1, preferred: false },
];

const EquinixMiniLogo: React.FC = () => (
  <svg width="24" height="15" viewBox="0 0 36 22" fill="none" aria-hidden="true">
    <path
      d="M2 19V5.5l4-2.5v16H2Zm6.5 0V3l4 2.5V19h-4ZM16 19V5.5L20 3v16h-4Zm6.5 0V3l4 2.5V19h-4ZM30 19V5.5L34 3v16h-4Z"
      fill="#ED1C24"
    />
  </svg>
);

const EditPencilIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M11.3 2.3a1.4 1.4 0 0 1 2 2L5.6 12l-2.9.8.8-2.9 7.8-7.6Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function getZoneDisplayName(zoneId: string): string {
  for (const metro of METROS) {
    const found = metro.zones.find((z) => z.id === zoneId);
    if (found) return found.label;
  }
  return zoneId;
}

export const MillenniumCreateUniverse: React.FC = () => {
  const [step, setStep] = useState<WizardStep>(1);
  const [engine, setEngine] = useState<EngineType>('postgresql');
  const [universeName, setUniverseName] = useState('prod-us-core');
  const [targetNodes, setTargetNodes] = useState<number>(5);
  const [rf, setRf] = useState<ReplicationFactor>(5);
  const [selectedMetros, setSelectedMetros] = useState<string[]>(['NY', 'DC', 'SV']);
  const [azRows, setAzRows] = useState<AzRow[]>(INITIAL_AZ_ROWS);

  const [nodeTierId, setNodeTierId] = useState<NodeTier['id']>('small');
  const [volumesPerNode, setVolumesPerNode] = useState<number>(3);
  const [storageGb, setStorageGb] = useState<number>(150);
  const [enableApi, setEnableApi] = useState<boolean>(true);
  const [nodeTls, setNodeTls] = useState<boolean>(true);
  const [clientTls, setClientTls] = useState<boolean>(false);

  const [created, setCreated] = useState<boolean>(false);

  const availableZones = useMemo(
    () =>
      METROS.filter((m) => selectedMetros.includes(m.code)).flatMap((m) =>
        m.zones.map((z) => ({ ...z, metroCode: m.code }))
      ),
    [selectedMetros]
  );

  const allocatedNodes = useMemo(
    () => azRows.reduce((sum, row) => sum + row.nodes, 0),
    [azRows]
  );

  const selectedTier = useMemo(
    () => NODE_TIERS.find((t) => t.id === nodeTierId) ?? NODE_TIERS[0],
    [nodeTierId]
  );

  const pricing = useMemo(() => {
    const controlPlane = 30 + rf * 6;
    const metroInterconnect = selectedMetros.length * 18;
    const computeAndStorage =
      targetNodes * (selectedTier.monthlyPerNode + volumesPerNode * 4 + Math.round(storageGb * 0.12));
    return {
      universeSubtotal: controlPlane,
      locationSubtotal: metroInterconnect,
      nodeSubtotal: computeAndStorage,
      total: controlPlane + metroInterconnect + computeAndStorage,
    };
  }, [rf, selectedMetros.length, targetNodes, selectedTier, volumesPerNode, storageGb]);

  const handleSelectRf = (nextRf: ReplicationFactor) => {
    setRf(nextRf);
    if (targetNodes < nextRf) {
      setTargetNodes(nextRf);
    }
  };

  const handleSelectNodes = (nextNodes: number) => {
    setTargetNodes(nextNodes);
    if (rf > nextNodes) {
      const validRf = [...RF_OPTIONS].reverse().find((r) => r <= nextNodes) ?? 1;
      setRf(validRf);
    }
  };

  const handleToggleMetro = (code: string) => {
    const isSelected = selectedMetros.includes(code);
    if (isSelected) {
      if (selectedMetros.length === 1) return;
      const nextMetros = selectedMetros.filter((c) => c !== code);
      setSelectedMetros(nextMetros);
      const nextZones = METROS.filter((m) => nextMetros.includes(m.code)).flatMap((m) => m.zones);
      const remainingRows = azRows.filter((row) => !row.zoneId.startsWith(code));
      if (remainingRows.length === 0 && nextZones[0]) {
        setAzRows([{ uid: `az-${Date.now()}`, zoneId: nextZones[0].id, nodes: targetNodes, preferred: true }]);
      } else {
        const hasPreferred = remainingRows.some((r) => r.preferred);
        setAzRows(
          hasPreferred
            ? remainingRows
            : remainingRows.map((r, idx) => ({ ...r, preferred: idx === 0 }))
        );
      }
      return;
    }

    const nextMetros = [...selectedMetros, code];
    setSelectedMetros(nextMetros);
    const addedMetro = METROS.find((m) => m.code === code);
    if (addedMetro?.zones[0] && !azRows.some((r) => r.zoneId === addedMetro.zones[0].id)) {
      setAzRows((prev) => [
        ...prev,
        {
          uid: `az-${Date.now()}-${code}`,
          zoneId: addedMetro.zones[0].id,
          nodes: 1,
          preferred: false,
        },
      ]);
    }
  };

  const handleUpdateAzRow = (uid: string, patch: Partial<AzRow>) => {
    setAzRows((prev) =>
      prev.map((row) => {
        if (patch.preferred === true) {
          return row.uid === uid ? { ...row, ...patch, preferred: true } : { ...row, preferred: false };
        }
        return row.uid === uid ? { ...row, ...patch } : row;
      })
    );
  };

  const handleRemoveAzRow = (uid: string) => {
    if (azRows.length <= 1) return;
    setAzRows((prev) => {
      const next = prev.filter((r) => r.uid !== uid);
      if (!next.some((r) => r.preferred) && next[0]) {
        next[0] = { ...next[0], preferred: true };
      }
      return next;
    });
  };

  const handleAddAzRow = () => {
    const usedIds = new Set(azRows.map((r) => r.zoneId));
    const nextZone = availableZones.find((z) => !usedIds.has(z.id)) ?? availableZones[0];
    if (!nextZone) return;
    setAzRows((prev) => [
      ...prev,
      {
        uid: `az-${Date.now()}`,
        zoneId: nextZone.id,
        nodes: 1,
        preferred: false,
      },
    ]);
  };

  const handleAutoBalance = () => {
    if (azRows.length === 0) return;
    const base = Math.max(1, Math.floor(targetNodes / azRows.length));
    let remainder = Math.max(0, targetNodes - base * azRows.length);
    setAzRows((prev) =>
      prev.map((row, idx) => {
        if (idx >= targetNodes) {
          return { ...row, nodes: 1 };
        }
        const extra = remainder > 0 ? 1 : 0;
        if (remainder > 0) remainder -= 1;
        return { ...row, nodes: base + extra };
      })
    );
    if (azRows.length > targetNodes) {
      setTargetNodes(azRows.length);
    }
  };

  const handleReset = () => {
    setStep(1);
    setEngine('postgresql');
    setUniverseName('prod-us-core');
    setTargetNodes(5);
    setRf(5);
    setSelectedMetros(['NY', 'DC', 'SV']);
    setAzRows(INITIAL_AZ_ROWS);
    setNodeTierId('small');
    setVolumesPerNode(3);
    setStorageGb(150);
    setEnableApi(true);
    setNodeTls(true);
    setClientTls(false);
    setCreated(false);
  };

  const optionalSettingsSummary = useMemo(() => {
    const enabled: string[] = [];
    if (enableApi) enabled.push(engine === 'postgresql' ? 'YSQL Enabled' : 'YCQL Enabled');
    if (nodeTls) enabled.push('Node-to-Node TLS Enabled');
    if (clientTls) enabled.push('Client-to-Node TLS Enabled');
    return enabled.length > 0 ? enabled.join(', ') : 'Default unencrypted cluster';
  }, [enableApi, engine, nodeTls, clientTls]);

  const storagePercent = ((storageGb - 50) / (500 - 50)) * 100;

  return (
    <figure className="mcu-figure">
      <div className="mdb-figure-bar">
        <div className="mdb-figure-meta">
          <span className="mdb-figure-label">Create Universe Flow</span>
          <span className="mdb-figure-cue">
            Interactive 3-step setup · pick replication, metros, AZ placement, and node sizing
          </span>
        </div>

        <div className="mdb-segmented" role="tablist" aria-label="Create Universe wizard steps">
          <button
            type="button"
            role="tab"
            aria-selected={step === 1 && !created}
            className={`mdb-segmented__btn${step === 1 && !created ? ' is-active' : ''}`}
            onClick={() => {
              setCreated(false);
              setStep(1);
            }}
          >
            1. Universe
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={step === 2 && !created}
            className={`mdb-segmented__btn${step === 2 && !created ? ' is-active' : ''}`}
            onClick={() => {
              setCreated(false);
              setStep(2);
            }}
          >
            2. Nodes
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={step === 3 || created}
            className={`mdb-segmented__btn${step === 3 || created ? ' is-active' : ''}`}
            onClick={() => {
              setCreated(false);
              setStep(3);
            }}
          >
            3. Review
          </button>
        </div>
      </div>

      <div className="mcu-shell" role="region" aria-label="Equinix MillenniumDB Create Universe prototype">
        {/* Top Equinix Header Bar */}
        <div className="mcu-topbar">
          <div className="mcu-topbar__brand">
            <EquinixMiniLogo />
            <span className="mcu-topbar__wordmark">
              <strong>EQUINIX</strong> EDGE SERVICES
            </span>
            <span className="mcu-topbar__sep" aria-hidden="true" />
            <span className="mcu-topbar__project">Project One</span>
          </div>
          <span className="mcu-topbar__engine">
            {engine === 'postgresql' ? 'MillenniumDB for PostgreSQL' : 'MillenniumDB for Cassandra'}
          </span>
        </div>

        <div className="mcu-body">
          {/* Dark Slate Navigation Rail */}
          <aside className="mcu-sidebar" aria-label="Console navigation">
            <ul className="mcu-nav-top">
              <li>IAM</li>
              <li>Billing</li>
              <li>Project Settings</li>
              <li>Global Settings</li>
            </ul>

            <div className="mcu-nav-divider" />

            <div className="mcu-nav-group">
              <div className="mcu-nav-heading">Compute</div>
              <div className="mcu-nav-item">Edge Metal</div>
            </div>

            <div className="mcu-nav-group">
              <div className="mcu-nav-heading">Data</div>
              <button
                type="button"
                className={`mcu-nav-svc${engine === 'cassandra' ? ' is-active' : ''}`}
                onClick={() => setEngine('cassandra')}
              >
                <span className="mcu-nav-svc__name">MillenniumDB</span>
                <span className="mcu-nav-svc__sub">For Cassandra™</span>
              </button>
              <button
                type="button"
                className={`mcu-nav-svc${engine === 'postgresql' ? ' is-active' : ''}`}
                onClick={() => setEngine('postgresql')}
              >
                <span className="mcu-nav-svc__name">MillenniumDB</span>
                <span className="mcu-nav-svc__sub">For PostgreSQL™</span>
              </button>
              <ul className="mcu-nav-sublist">
                <li className="is-current">Dashboard</li>
                <li>Metrics</li>
                <li>History</li>
                <li>Settings</li>
              </ul>
            </div>

            <div className="mcu-nav-group">
              <div className="mcu-nav-heading">Security</div>
              <div className="mcu-nav-item">Smart Key</div>
            </div>
          </aside>

          {/* Main Wizard Canvas */}
          <div className="mcu-workspace">
            <div className="mcu-breadcrumb">
              <span>MillenniumDB</span>
              <span aria-hidden="true">›</span>
              <strong>Create Universe</strong>
            </div>

            <div className="mcu-canvas">
              {/* Stepper */}
              <nav className="mcu-stepper" aria-label="Wizard progress">
                {[
                  { num: 1 as WizardStep, label: 'Universe Configuration' },
                  { num: 2 as WizardStep, label: 'Node Configuration' },
                  { num: 3 as WizardStep, label: 'Review' },
                ].map((item, idx) => {
                  const isDone = created || step > item.num;
                  const isCurrent = !created && step === item.num;
                  return (
                    <React.Fragment key={item.num}>
                      {idx > 0 && <span className={`mcu-stepper__line${isDone || isCurrent ? ' is-reached' : ''}`} aria-hidden="true" />}
                      <button
                        type="button"
                        className={`mcu-stepper__step${isCurrent ? ' is-current' : ''}${isDone ? ' is-done' : ''}`}
                        onClick={() => {
                          setCreated(false);
                          setStep(item.num);
                        }}
                      >
                        <span className="mcu-stepper__circle">{isDone ? '✓' : item.num}</span>
                        <span className="mcu-stepper__label">{item.label}</span>
                      </button>
                    </React.Fragment>
                  );
                })}
              </nav>

              {created ? (
                <div className="mcu-created">
                  <div className="mcu-created__badge" aria-hidden="true">
                    ✓
                  </div>
                  <h3 className="mcu-step-title">Universe provisioning queued</h3>
                  <p className="mcu-step-sub">
                    <strong>{universeName.trim() || 'prod-us-core'}</strong> ({engine === 'postgresql' ? 'PostgreSQL' : 'Cassandra'}) is spinning up{' '}
                    <strong>{targetNodes} nodes</strong> (RF {rf}) across{' '}
                    <strong>{azRows.map((r) => r.zoneId).join(', ')}</strong> at{' '}
                    <span className="mcu-tabular">${pricing.total.toFixed(2)}/mo</span>.
                  </p>
                  <div className="mcu-created__actions">
                    <button
                      type="button"
                      className="mcu-btn-secondary"
                      onClick={() => {
                        setCreated(false);
                        setStep(3);
                      }}
                    >
                      Back to Review
                    </button>
                    <button type="button" className="mcu-btn-primary" onClick={handleReset}>
                      Configure Another Universe
                    </button>
                  </div>
                </div>
              ) : step === 1 ? (
                <div className="mcu-step-body">
                  <div className="mcu-step-head">
                    <h3 className="mcu-step-title">Universe Configuration</h3>
                    <p className="mcu-step-sub">
                      Name your universe, choose a replication factor for fault tolerance, and distribute nodes across Equinix metros.
                    </p>
                  </div>

                  <div className="mcu-form-narrow">
                    <div className="mcu-field">
                      <label htmlFor="mcu-name" className="mcu-label">
                        Name
                      </label>
                      <input
                        id="mcu-name"
                        type="text"
                        className="mcu-input"
                        value={universeName}
                        onChange={(e) => setUniverseName(e.target.value)}
                        placeholder="prod-us-core"
                      />
                    </div>

                    <div className="mcu-row-split">
                      <div className="mcu-field mcu-field--nodes">
                        <label htmlFor="mcu-nodes" className="mcu-label">
                          Nodes
                        </label>
                        <select
                          id="mcu-nodes"
                          className="mcu-select"
                          value={targetNodes}
                          onChange={(e) => handleSelectNodes(Number(e.target.value))}
                        >
                          {NODE_COUNT_OPTIONS.map((count) => (
                            <option key={count} value={count}>
                              {count}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mcu-field mcu-field--rf">
                        <span className="mcu-label">Replication Factor</span>
                        <div className="mcu-rf-group" role="group" aria-label="Replication Factor">
                          {RF_OPTIONS.map((val) => (
                            <button
                              key={val}
                              type="button"
                              className={`mcu-rf-btn${rf === val ? ' is-active' : ''}`}
                              onClick={() => handleSelectRf(val)}
                            >
                              {val}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mcu-field">
                      <span className="mcu-label">Locations</span>
                      <div className="mcu-chip-input">
                        <div className="mcu-chip-list">
                          {selectedMetros.map((code) => (
                            <span key={code} className="mcu-chip">
                              <span>{code}</span>
                              <button
                                type="button"
                                className="mcu-chip__remove"
                                onClick={() => handleToggleMetro(code)}
                                disabled={selectedMetros.length === 1}
                                aria-label={`Remove ${code}`}
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="mcu-metro-adds" aria-label="Add metro">
                          {METROS.filter((m) => !selectedMetros.includes(m.code)).map((m) => (
                            <button
                              key={m.code}
                              type="button"
                              className="mcu-metro-add"
                              onClick={() => handleToggleMetro(m.code)}
                            >
                              + {m.code}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Availability Zones Table */}
                  <div className="mcu-az-section">
                    <div className="mcu-az-head">
                      <span>Availability Zones</span>
                      <span>Nodes</span>
                      <span>Preferred</span>
                      <span />
                    </div>

                    <div className="mcu-az-rows">
                      {azRows.map((row) => (
                        <div key={row.uid} className="mcu-az-row">
                          <select
                            className="mcu-select"
                            aria-label="Availability zone"
                            value={row.zoneId}
                            onChange={(e) => handleUpdateAzRow(row.uid, { zoneId: e.target.value })}
                          >
                            {availableZones.map((z) => (
                              <option key={z.id} value={z.id}>
                                {z.id} — {z.label.replace(` (${z.id})`, '')}
                              </option>
                            ))}
                          </select>

                          <select
                            className="mcu-select mcu-tabular"
                            aria-label={`Nodes in ${row.zoneId}`}
                            value={row.nodes}
                            onChange={(e) => handleUpdateAzRow(row.uid, { nodes: Number(e.target.value) })}
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>

                          <label className="mcu-check-wrap">
                            <input
                              type="checkbox"
                              checked={row.preferred}
                              onChange={() => handleUpdateAzRow(row.uid, { preferred: true })}
                              aria-label={`Set ${row.zoneId} as preferred region`}
                            />
                          </label>

                          <button
                            type="button"
                            className="mcu-row-remove"
                            onClick={() => handleRemoveAzRow(row.uid)}
                            disabled={azRows.length <= 1}
                            aria-label={`Remove ${row.zoneId}`}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mcu-az-footer">
                      <button
                        type="button"
                        className="mcu-add-az"
                        onClick={handleAddAzRow}
                        disabled={azRows.length >= availableZones.length}
                      >
                        + Add Availability Zone
                      </button>

                      <div className="mcu-allocation-meta">
                        <span className={`mcu-tabular${allocatedNodes !== targetNodes ? ' is-warn' : ''}`}>
                          {allocatedNodes} of {targetNodes} nodes assigned
                        </span>
                        {allocatedNodes !== targetNodes && (
                          <button type="button" className="mcu-balance-btn" onClick={handleAutoBalance}>
                            Auto-balance
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : step === 2 ? (
                <div className="mcu-step-body">
                  <div className="mcu-step-head">
                    <h3 className="mcu-step-title">Node Configuration</h3>
                    <p className="mcu-step-sub">
                      Size compute, volumes, and persistent storage per node, then configure encryption for traffic inside and outside the cluster.
                    </p>
                  </div>

                  <div className="mcu-form-narrow">
                    <div className="mcu-row-split mcu-row-split--node">
                      <div className="mcu-field mcu-field--grow">
                        <label htmlFor="mcu-tier" className="mcu-label">
                          Type
                        </label>
                        <select
                          id="mcu-tier"
                          className="mcu-select"
                          value={nodeTierId}
                          onChange={(e) => setNodeTierId(e.target.value as NodeTier['id'])}
                        >
                          {NODE_TIERS.map((tier) => (
                            <option key={tier.id} value={tier.id}>
                              {tier.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mcu-field mcu-field--vol">
                        <label htmlFor="mcu-volumes" className="mcu-label">
                          Volumes/Node
                        </label>
                        <select
                          id="mcu-volumes"
                          className="mcu-select mcu-tabular"
                          value={volumesPerNode}
                          onChange={(e) => setVolumesPerNode(Number(e.target.value))}
                        >
                          {VOLUME_OPTIONS.map((v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mcu-field">
                      <div className="mcu-slider-head">
                        <label htmlFor="mcu-storage" className="mcu-label">
                          Storage/Node
                        </label>
                        <span className="mcu-slider-val mcu-tabular">{storageGb}GB</span>
                      </div>
                      <input
                        id="mcu-storage"
                        type="range"
                        min={50}
                        max={500}
                        step={50}
                        value={storageGb}
                        onChange={(e) => setStorageGb(Number(e.target.value))}
                        className="mcu-range"
                        style={{
                          background: `linear-gradient(to right, #0095FF 0%, #0095FF ${storagePercent}%, #DDE3EC ${storagePercent}%, #DDE3EC 100%)`,
                        }}
                      />
                      <div className="mcu-slider-scale mcu-tabular">
                        <span>50GB</span>
                        <span>500GB</span>
                      </div>
                    </div>

                    <div className="mcu-toggles">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enableApi}
                        className="mcu-toggle-row"
                        onClick={() => setEnableApi((v) => !v)}
                      >
                        <span className={`mcu-switch${enableApi ? ' is-on' : ''}`}>
                          <span className="mcu-switch__glyph">{enableApi ? '✓' : '×'}</span>
                          <span className="mcu-switch__thumb" />
                        </span>
                        <span className="mcu-toggle-text">
                          {engine === 'postgresql' ? 'Enable YSQL' : 'Enable YCQL'}
                        </span>
                      </button>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={nodeTls}
                        className="mcu-toggle-row"
                        onClick={() => setNodeTls((v) => !v)}
                      >
                        <span className={`mcu-switch${nodeTls ? ' is-on' : ''}`}>
                          <span className="mcu-switch__glyph">{nodeTls ? '✓' : '×'}</span>
                          <span className="mcu-switch__thumb" />
                        </span>
                        <span className="mcu-toggle-text">Enable Node-to-Node TLS</span>
                      </button>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={clientTls}
                        className="mcu-toggle-row"
                        onClick={() => setClientTls((v) => !v)}
                      >
                        <span className={`mcu-switch${clientTls ? ' is-on' : ''}`}>
                          <span className="mcu-switch__glyph">{clientTls ? '✓' : '×'}</span>
                          <span className="mcu-switch__thumb" />
                        </span>
                        <span className="mcu-toggle-text">Enable Client-to-Node TLS</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mcu-step-body mcu-step-body--review">
                  <div className="mcu-step-head">
                    <h3 className="mcu-step-title">Review</h3>
                    <p className="mcu-step-sub">
                      Confirm universe topology, availability zone placement, and estimated monthly cost before provisioning.
                    </p>
                  </div>

                  {/* Section 1: Universe Configuration */}
                  <div className="mcu-review-block">
                    <div className="mcu-review-head">
                      <div className="mcu-review-title-wrap">
                        <h4>Universe Configuration</h4>
                        <button
                          type="button"
                          className="mcu-edit-btn"
                          onClick={() => setStep(1)}
                          aria-label="Edit Universe Configuration"
                        >
                          <EditPencilIcon />
                        </button>
                      </div>
                      <span className="mcu-subtotal mcu-tabular">
                        Subtotal: ${pricing.universeSubtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="mcu-review-grid mcu-review-grid--4">
                      <div>
                        <span className="mcu-review-k">Name</span>
                        <span className="mcu-review-v">{universeName.trim() || 'prod-us-core'}</span>
                      </div>
                      <div>
                        <span className="mcu-review-k">Engine</span>
                        <span className="mcu-review-v">
                          {engine === 'postgresql' ? 'PostgreSQL' : 'Cassandra'}
                        </span>
                      </div>
                      <div>
                        <span className="mcu-review-k">Nodes</span>
                        <span className="mcu-review-v mcu-tabular">{targetNodes}</span>
                      </div>
                      <div>
                        <span className="mcu-review-k">Replication Factor</span>
                        <span className="mcu-review-v mcu-tabular">{rf}</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Location Configuration */}
                  <div className="mcu-review-block">
                    <div className="mcu-review-head">
                      <div className="mcu-review-title-wrap">
                        <h4>Location Configuration</h4>
                        <button
                          type="button"
                          className="mcu-edit-btn"
                          onClick={() => setStep(1)}
                          aria-label="Edit Location Configuration"
                        >
                          <EditPencilIcon />
                        </button>
                      </div>
                      <span className="mcu-subtotal mcu-tabular">
                        Subtotal: ${pricing.locationSubtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="mcu-review-table">
                      <div className="mcu-review-table__row mcu-review-table__row--head">
                        <span>Availability Zone</span>
                        <span>Nodes</span>
                        <span>Preferred</span>
                      </div>
                      {azRows.map((row) => (
                        <div key={row.uid} className="mcu-review-table__row">
                          <span>{getZoneDisplayName(row.zoneId)}</span>
                          <span className="mcu-tabular">{row.nodes}</span>
                          <span>{row.preferred ? 'Yes' : 'No'}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section 3: Node Configuration */}
                  <div className="mcu-review-block">
                    <div className="mcu-review-head">
                      <div className="mcu-review-title-wrap">
                        <h4>Node Configuration</h4>
                        <button
                          type="button"
                          className="mcu-edit-btn"
                          onClick={() => setStep(2)}
                          aria-label="Edit Node Configuration"
                        >
                          <EditPencilIcon />
                        </button>
                      </div>
                      <span className="mcu-subtotal mcu-tabular">
                        Subtotal: ${pricing.nodeSubtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="mcu-review-grid mcu-review-grid--3">
                      <div>
                        <span className="mcu-review-k">Type</span>
                        <span className="mcu-review-v">{selectedTier.label}</span>
                      </div>
                      <div>
                        <span className="mcu-review-k">Volumes/Node</span>
                        <span className="mcu-review-v mcu-tabular">{volumesPerNode}</span>
                      </div>
                      <div>
                        <span className="mcu-review-k">Storage per Node</span>
                        <span className="mcu-review-v mcu-tabular">{storageGb}GB</span>
                      </div>
                    </div>
                    <div className="mcu-review-opt">
                      <span className="mcu-review-k">Optional Settings</span>
                      <span className="mcu-review-v">{optionalSettingsSummary}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action & Cost Bar */}
            {!created && (
              <div className="mcu-footer">
                <div className="mcu-total mcu-tabular">
                  <span>Current Total:</span>{' '}
                  <strong>${pricing.total.toFixed(2)}/mo</strong>
                </div>
                <div className="mcu-footer-actions">
                  {step === 1 ? (
                    <button type="button" className="mcu-btn-text" onClick={handleReset}>
                      Reset
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="mcu-btn-text"
                      onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                    >
                      Back
                    </button>
                  )}

                  {step === 1 ? (
                    <button
                      type="button"
                      className="mcu-btn-primary"
                      onClick={() => setStep(2)}
                    >
                      Node Configuration
                    </button>
                  ) : step === 2 ? (
                    <button
                      type="button"
                      className="mcu-btn-primary"
                      onClick={() => setStep(3)}
                    >
                      Review
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="mcu-btn-primary"
                      onClick={() => setCreated(true)}
                    >
                      Create
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <figcaption className="mdb-caption">
        <strong>Create Universe flow.</strong> Breaks distributed database provisioning into three decisions—topology &amp; metro placement, per-node compute &amp; encryption, and an itemized review—keeping running cost visible from the first click.
      </figcaption>
    </figure>
  );
};
