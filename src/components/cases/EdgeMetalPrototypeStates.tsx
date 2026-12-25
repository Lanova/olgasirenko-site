import React, { useState } from 'react';

export interface EdgeMetalStateItem {
  id:
    | 'empty-state'
    | 'server-setup'
    | 'optional-drawer'
    | 'provisioning'
    | 'bulk-actions'
    | 'subnet-connection';
  label: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

const PROTOTYPE_STATES: EdgeMetalStateItem[] = [
  {
    id: 'empty-state',
    label: 'Empty State',
    src: '/assets/aistudio/1.0_Empty_State_d754ff57.png',
    alt: 'Edge Metal first-time empty state inside the Equinix Edge Services shell with bare-metal illustration and a single Create a Server action.',
    title: 'Level 0: no empty dashboard, no dead ends.',
    caption:
      'First-time visitors land on a clear starting point inside the shared Edge Services shell (Compute, Data, Security) with a single Create a Server path instead of an empty table.',
  },
  {
    id: 'server-setup',
    label: 'Server Setup',
    src: '/assets/aistudio/2.1_On-Boarding_Flow_-_Two_Servers_3e95f1a0.png',
    alt: 'Edge Metal Step 1 Server Configuration with two server rows (qa-01 and qa-02 in Silicon Valley AZ1 and AZ2, EQ.Large, CentOS 7), Optional Settings buttons, and dual Deploy with Default Network vs Continue to Network Configuration actions.',
    title: 'Level 2: required fields now, network shortcut built in.',
    caption:
      'Each server row asks only for what deployment requires (quantity, hostname, location, AZ, hardware type, OS), with a Deploy with Default Network shortcut for fast launches.',
  },
  {
    id: 'optional-drawer',
    label: 'Optional Drawer',
    src: '/assets/aistudio/2.0b_On-Boarding_Flow_-_Sidebar_5ab51339.png',
    alt: 'Edge Metal Optional Settings slide-out drawer holding SSH Keys, Startup Scripts, and Tags without crowding the primary server configuration step.',
    title: 'Progressive disclosure for advanced settings.',
    caption:
      'SSH keys, startup scripts, and environment tags live inside a slide-out drawer so power users can attach them on day one without overwhelming first-time deployments.',
  },
  {
    id: 'provisioning',
    label: 'Provisioning',
    src: '/assets/aistudio/3.2_Servers_-_Progress_153d0440.png',
    alt: 'Edge Metal Servers table with Deployment Progress slide-out drawer for qa-01.equinix.com showing 5 minutes remaining and a 5-stage bare metal provisioning checklist.',
    title: 'Transparent bare-metal hardware provisioning.',
    caption:
      'Because physical servers take minutes rather than seconds to bring online, a slide-out progress tracker exposes each hardware milestone—from install connection to interface setup and reboot.',
  },
  {
    id: 'bulk-actions',
    label: 'Bulk Actions',
    src: '/assets/aistudio/3.3_Servers_-_Multi_Select_65a481f1.png',
    alt: 'Edge Metal Servers table with three servers selected and the bulk Actions dropdown open showing Change Subnet, Power Off Servers, Restart Servers, Reinstall Servers, and Delete Servers.',
    title: 'Fleet-scale actions as first-class controls.',
    caption:
      'Multi-selecting servers across environments unlocks one bulk Actions menu for Change Subnet, Power Off, Restart, Reinstall, and Delete without opening servers one by one.',
  },
  {
    id: 'subnet-connection',
    label: 'Subnet Link',
    src: '/assets/aistudio/4.3a_Networks_-_New_Connection_Selected_feb1f5a8.png',
    alt: 'Edge Metal New Connection builder showing a live visual link between Subnet-Two (Washington DC) and Subnet-Four (Silicon Valley) at 10Mb bandwidth.',
    title: 'Visualizing private cross-metro networking.',
    caption:
      'Selecting subnets across Washington DC and Silicon Valley populates a live topology preview (Subnet-Two — 10Mb — Subnet-Four) so operators confirm both endpoints before saving.',
  },
];

interface EdgeMetalPrototypeStatesProps {
  onZoom: (item: { src: string; alt: string; caption: string }) => void;
}

export const EdgeMetalPrototypeStates: React.FC<EdgeMetalPrototypeStatesProps> = ({ onZoom }) => {
  const [activeId, setActiveId] = useState<EdgeMetalStateItem['id']>('empty-state');
  const active = PROTOTYPE_STATES.find((s) => s.id === activeId) ?? PROTOTYPE_STATES[0];

  return (
    <figure className="mdb-states">
      <div className="mdb-figure-bar">
        <div className="mdb-figure-meta">
          <span className="mdb-figure-label">Prototype Walkthrough</span>
          <span className="mdb-figure-cue">
            Switch screens to inspect onboarding, fleet actions, and networking · click to zoom
          </span>
        </div>

        <div className="mdb-segmented" role="tablist" aria-label="Edge Metal prototype screens">
          {PROTOTYPE_STATES.map((state) => (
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
