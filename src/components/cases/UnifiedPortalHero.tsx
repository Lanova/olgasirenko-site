import React, { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, Geometry } from 'geojson';
import worldCountries from 'world-atlas/countries-110m.json';

type NavTheme = 'dark' | 'light';
type ViewportMode = 'desktop' | 'laptop' | 'tablet';
type ServiceFilter = 'all' | 'millenniumdb' | 'smartkey' | 'metal' | 'time';
type QuickActionId = 'try' | 'universe' | 'docs';

interface PortalService {
  id: Exclude<ServiceFilter, 'all'>;
  name: string;
  brandRed?: boolean;
  badge?: string;
  statusTone: 'expired' | 'trial' | 'active';
  statusLabel: string;
  countValue: string;
  countUnitTop: string;
  countUnitBottom: string;
  color: string;
  metros: string;
}

const SERVICES: PortalService[] = [
  {
    id: 'millenniumdb',
    name: 'MillenniumDB',
    badge: 'Beta',
    statusTone: 'expired',
    statusLabel: 'Your trial has expired',
    countValue: '0',
    countUnitTop: 'days',
    countUnitBottom: 'remaining',
    color: '#ED1C24',
    metros: 'SV5 · DC11 · FR5 · SG3',
  },
  {
    id: 'smartkey',
    name: 'SMARTKEY™',
    brandRed: true,
    badge: 'GA',
    statusTone: 'trial',
    statusLabel: 'You are in Free Trial',
    countValue: '10',
    countUnitTop: 'days',
    countUnitBottom: 'remaining',
    color: '#2A9DF4',
    metros: 'NY5 · LD5 · FR5 · TY8',
  },
  {
    id: 'metal',
    name: 'Edge Metal',
    badge: 'Preview',
    statusTone: 'trial',
    statusLabel: 'You are in Free Trial',
    countValue: '10',
    countUnitTop: 'days',
    countUnitBottom: 'remaining',
    color: '#E85D04',
    metros: 'SV1 · NY5 · DC11',
  },
  {
    id: 'time',
    name: 'Precision Time',
    badge: 'GA',
    statusTone: 'active',
    statusLabel: 'Active subscription',
    countValue: '12',
    countUnitTop: 'nodes',
    countUnitBottom: 'synced',
    color: '#0D9488',
    metros: 'NY5 · LD5 · FR5 · TY8',
  },
];

interface QuickAction {
  id: QuickActionId;
  title: string;
  subtitle: string;
  detail: string;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'try',
    title: 'Try It On',
    subtitle: '14-day sandbox',
    detail: 'Launch a 14-day guided trial across SmartKey, Edge Metal, or Precision Time without opening a support ticket.',
  },
  {
    id: 'universe',
    title: 'Create Universe',
    subtitle: 'New deployment',
    detail: 'Provision a new multi-region Edge deployment and connect it to AWS, Google Cloud, or Equinix colocation.',
  },
  {
    id: 'docs',
    title: 'Documentation',
    subtitle: 'Guides & APIs',
    detail: 'Open Getting Started guides, private cloud peering instructions, and service-specific API references.',
  },
];

interface MapPin {
  id: string;
  city: string;
  metro: string;
  lon: number;
  lat: number;
  service: Exclude<ServiceFilter, 'all'>;
  color: string;
}

const MAP_PINS: MapPin[] = [
  { id: 'sv-mdb', city: 'Silicon Valley', metro: 'SV5', lon: -121.95, lat: 37.35, service: 'millenniumdb', color: '#ED1C24' },
  { id: 'sv-em', city: 'Los Angeles', metro: 'LA4', lon: -118.24, lat: 34.05, service: 'metal', color: '#E85D04' },
  { id: 'dc-mdb', city: 'Washington, D.C.', metro: 'DC11', lon: -77.49, lat: 39.04, service: 'millenniumdb', color: '#ED1C24' },
  { id: 'ny-sk', city: 'New York', metro: 'NY5', lon: -74.08, lat: 40.78, service: 'smartkey', color: '#2A9DF4' },
  { id: 'ny-pt', city: 'Toronto', metro: 'TR2', lon: -79.38, lat: 43.65, service: 'time', color: '#0D9488' },
  { id: 'ld-sk', city: 'London', metro: 'LD5', lon: -0.45, lat: 51.51, service: 'smartkey', color: '#2A9DF4' },
  { id: 'fr-mdb', city: 'Frankfurt', metro: 'FR5', lon: 8.68, lat: 50.11, service: 'millenniumdb', color: '#ED1C24' },
  { id: 'fr-pt', city: 'Zurich', metro: 'ZH4', lon: 8.54, lat: 47.37, service: 'time', color: '#0D9488' },
  { id: 'sg-mdb', city: 'Singapore', metro: 'SG3', lon: 103.82, lat: 1.35, service: 'millenniumdb', color: '#ED1C24' },
  { id: 'ty-sk', city: 'Tokyo', metro: 'TY8', lon: 139.69, lat: 35.69, service: 'smartkey', color: '#2A9DF4' },
  { id: 'sy-pt', city: 'Sydney', metro: 'SY4', lon: 151.21, lat: -33.87, service: 'time', color: '#0D9488' },
];

const MAP_WIDTH = 800;
const MAP_HEIGHT = 380;

const ServiceLogo: React.FC<{ id: PortalService['id'] }> = ({ id }) => {
  if (id === 'millenniumdb') {
    return (
      <svg width="36" height="32" viewBox="0 0 40 36" fill="none" aria-hidden="true">
        <circle cx="15" cy="18" r="11.5" stroke="#ED1C24" strokeWidth="1.7" />
        <ellipse cx="15" cy="18" rx="5.5" ry="11.5" stroke="#ED1C24" strokeWidth="1.2" />
        <path d="M4 14h22M4 22h22" stroke="#ED1C24" strokeWidth="1.2" />
        <rect x="21" y="13" width="14" height="16" rx="2.5" fill="#FFFFFF" stroke="#ED1C24" strokeWidth="1.7" />
        <ellipse cx="28" cy="15.5" rx="7" ry="2.4" fill="#FFFFFF" stroke="#ED1C24" strokeWidth="1.5" />
        <path d="M21 20.5c0 1.4 3.1 2.4 7 2.4s7-1 7-2.4M21 25.5c0 1.4 3.1 2.4 7 2.4s7-1 7-2.4" stroke="#ED1C24" strokeWidth="1.4" />
      </svg>
    );
  }
  if (id === 'smartkey') {
    return (
      <svg width="42" height="32" viewBox="0 0 46 34" fill="none" aria-hidden="true">
        <path
          d="M34 25H12a6.5 6.5 0 0 1-1.3-12.87A8.5 8.5 0 0 1 27.3 9.5a7 7 0 0 1 6.7 15.5Z"
          stroke="#ED1C24"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="18" r="2.7" stroke="#ED1C24" strokeWidth="1.8" />
        <path d="M21.8 18H31M27.5 18v3M30.5 18v2.2" stroke="#ED1C24" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'metal') {
    return (
      <svg width="38" height="32" viewBox="0 0 40 34" fill="none" aria-hidden="true">
        <path
          d="M29 24H12a5.5 5.5 0 0 1-1.2-10.88A7.2 7.2 0 0 1 24.8 11a5.8 5.8 0 0 1 4.2 13Z"
          fill="#ED1C24"
        />
        <path d="M9 10l22 16M31 10L9 26" stroke="#ED1C24" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="9" cy="10" r="2.2" fill="#ED1C24" />
        <circle cx="31" cy="10" r="2.2" fill="#ED1C24" />
        <circle cx="9" cy="26" r="2.2" fill="#ED1C24" />
        <circle cx="31" cy="26" r="2.2" fill="#ED1C24" />
        <path d="M16 18h8M20 14v8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="34" height="32" viewBox="0 0 36 34" fill="none" aria-hidden="true">
      <circle cx="18" cy="17" r="11" stroke="#ED1C24" strokeWidth="2" />
      <circle cx="18" cy="17" r="7.5" stroke="#ED1C24" strokeWidth="1.1" strokeDasharray="2 2" />
      <path d="M18 10.5V17l4.8 2.8" stroke="#ED1C24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const QuickActionIcon: React.FC<{ id: QuickActionId }> = ({ id }) => {
  if (id === 'try') {
    return (
      <svg width="34" height="34" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <circle cx="17" cy="21" r="11.5" stroke="#475569" strokeWidth="1.8" />
        <circle cx="17" cy="21" r="7" stroke="#475569" strokeWidth="1.6" />
        <circle cx="17" cy="21" r="2.5" fill="#2484DA" />
        <path d="M19 19L31 7M25.5 7H31v5.5" stroke="#2484DA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 'universe') {
    return (
      <svg width="34" height="34" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <ellipse cx="19" cy="19" rx="13.5" ry="5.5" transform="rotate(30 19 19)" stroke="#475569" strokeWidth="1.6" />
        <ellipse cx="19" cy="19" rx="13.5" ry="5.5" transform="rotate(-30 19 19)" stroke="#475569" strokeWidth="1.6" />
        <ellipse cx="19" cy="19" rx="13.5" ry="5.5" transform="rotate(90 19 19)" stroke="#475569" strokeWidth="1.6" />
        <circle cx="19" cy="19" r="3" fill="#2484DA" />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 38 38" fill="none" aria-hidden="true">
      <path d="M9 6h14l6 6v19H9V6z" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M23 6v6h6" stroke="#475569" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M13 15h10M13 19.5h8M13 24h5" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="24.5" cy="24.5" r="4.5" fill="#FFFFFF" stroke="#2484DA" strokeWidth="1.9" />
      <path d="M28 28l3.5 3.5" stroke="#2484DA" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const UnifiedPortalHero: React.FC = () => {
  const [navTheme, setNavTheme] = useState<NavTheme>('dark');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');
  const [selectedService, setSelectedService] = useState<PortalService | null>(null);
  const [activeAction, setActiveAction] = useState<QuickAction | null>(null);
  const [activePin, setActivePin] = useState<MapPin | null>(null);

  // Real Natural Earth 110m cartography rendered via D3-Geo (excluding Antarctica)
  const { countryPaths, projectedPins } = useMemo(() => {
    const topo = worldCountries as unknown as Topology<{ countries: GeometryCollection }>;
    const raw = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry>;
    const filtered: FeatureCollection<Geometry> = {
      type: 'FeatureCollection',
      features: raw.features.filter((f) => String(f.id) !== '010'),
    };

    const projection = geoNaturalEarth1().fitExtent(
      [
        [10, 12],
        [MAP_WIDTH - 10, MAP_HEIGHT - 12],
      ],
      filtered
    );
    const pathGen = geoPath(projection);

    const paths = filtered.features
      .map((feat, idx) => ({
        key: String(feat.id ?? idx),
        d: pathGen(feat) ?? '',
      }))
      .filter((item) => item.d.length > 0);

    const pins = MAP_PINS.map((pin) => {
      const coords = projection([pin.lon, pin.lat]) ?? [0, 0];
      return { ...pin, x: coords[0], y: coords[1] };
    });

    return { countryPaths: paths, projectedPins: pins };
  }, []);

  const visiblePins =
    serviceFilter === 'all'
      ? projectedPins
      : projectedPins.filter((pin) => pin.service === serviceFilter);

  return (
    <figure className="em-hero">
      {/* Interactive Controls Bar above Hero */}
      <div className="ep-controls-bar">
        <div className="ep-control-group">
          <span className="ep-control-label">A/B Test Shell</span>
          <div className="mdb-segmented" role="group" aria-label="Compare dark and light portal shell">
            <button
              type="button"
              className={`mdb-segmented__btn${navTheme === 'dark' ? ' is-active' : ''}`}
              onClick={() => setNavTheme('dark')}
            >
              Dark theme · 85% winner
            </button>
            <button
              type="button"
              className={`mdb-segmented__btn${navTheme === 'light' ? ' is-active' : ''}`}
              onClick={() => setNavTheme('light')}
            >
              Light theme · earlier
            </button>
          </div>
        </div>

        <div className="ep-control-group">
          <span className="ep-control-label">Responsive</span>
          <div className="mdb-segmented" role="group" aria-label="Preview responsive breakpoint">
            <button
              type="button"
              className={`mdb-segmented__btn${viewport === 'desktop' ? ' is-active' : ''}`}
              onClick={() => setViewport('desktop')}
            >
              Desktop
            </button>
            <button
              type="button"
              className={`mdb-segmented__btn${viewport === 'laptop' ? ' is-active' : ''}`}
              onClick={() => setViewport('laptop')}
            >
              Laptop
            </button>
            <button
              type="button"
              className={`mdb-segmented__btn${viewport === 'tablet' ? ' is-active' : ''}`}
              onClick={() => setViewport('tablet')}
            >
              Tablet
            </button>
          </div>
        </div>
      </div>

      {/* Viewport Stage */}
      <div className={`ep-stage ep-stage--${viewport}`}>
        <div
          className={`em-console-frame ep-frame ep-frame--${viewport} ep-theme--${navTheme}`}
          role="region"
          aria-label="Equinix Edge Services Portal Dashboard"
        >
          {/* Clean Browser Chrome */}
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
              <span>edge.equinix.com/portal</span>
            </div>
            <span className="em-chrome__hint">
              {navTheme === 'dark' ? 'Dark theme · 85% satisfaction' : 'Light theme · earlier version'}
            </span>
          </div>

          {/* White Equinix Top Bar */}
          <div className="ep-header">
            <div className="ep-header__left">
              <span className="ep-burger" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <svg className="ep-eq-mark" width="22" height="16" viewBox="0 0 24 18" fill="none" aria-hidden="true">
                <path
                  d="M2 14V4l3-2v12M8 15V3l3-1v13M14 14V2l3 1v12M20 14V4l2 1v9"
                  stroke="#ED1C24"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="ep-header__brand">
                <strong>EQUINIX</strong> <span>EDGE SERVICES</span>
              </span>
            </div>
            <div className="ep-header__user">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="1.9" aria-hidden="true">
                <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="ep-header__uname">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="1.9" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
                </svg>
                User Name
              </span>
            </div>
          </div>

          {/* Portal Shell Body */}
          <div className={`ep-shell ep-shell--${viewport}`}>
            {/* Left Navigation Rail */}
            <aside
              className={`ep-rail ep-rail--${navTheme}`}
              aria-label="Edge Services Portal primary navigation"
            >
              <div className="ep-rail__items">
                <span className="ep-rail__item is-active" title="Dashboard">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z" />
                  </svg>
                </span>
                <span className="ep-rail__item" title="Services">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M12 3L2 8.5l10 5.5 10-5.5L12 3z" />
                    <path d="M2 13.5l10 5.5 10-5.5" />
                  </svg>
                </span>
                <span className="ep-rail__item" title="Refresh / Sync">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                    <path d="M21 3v6h-6" />
                  </svg>
                </span>
                <span className="ep-rail__item" title="Support">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
                    <rect x="2" y="13" width="4" height="6" rx="1.5" />
                    <rect x="18" y="13" width="4" height="6" rx="1.5" />
                  </svg>
                </span>
                <span className="ep-rail__item" title="Settings">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </span>
                <span className="ep-rail__item" title="Documentation">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
                    <path d="M14 3v5h5M9 13h6M9 17h4" />
                  </svg>
                </span>
              </div>
            </aside>

            {/* Main Account Workspace */}
            <div className="ep-workspace">
              {/* 1. What I have: Top Account Summary Strip */}
              <div className={`ep-summary-band ep-summary-band--${navTheme}`}>
                <div className="ep-kpis">
                  <div className={`ep-kpi ep-kpi--projects ep-kpi--${navTheme}`}>
                    <svg className="ep-kpi__icon" width="32" height="32" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <rect x="5" y="6" width="20" height="22" rx="1.5" />
                      <path d="M9 12h12M9 17h12M9 22h7" />
                      <circle cx="25" cy="24" r="6" fill={navTheme === 'dark' ? '#65758B' : '#18A0E0'} stroke="currentColor" />
                      <path d="M22.5 24l1.7 1.8 3.3-3.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="ep-kpi__text">
                      <span className="ep-kpi__val">5</span>
                      <span className="ep-kpi__lbl">Your Projects</span>
                    </div>
                  </div>

                  <div className={`ep-kpi ep-kpi--billing ep-kpi--${navTheme}`}>
                    <span className="ep-kpi__dollar" aria-hidden="true">$</span>
                    <div className="ep-kpi__text">
                      <span className="ep-kpi__val">$7,350.00</span>
                      <span className="ep-kpi__lbl">Current Billing</span>
                    </div>
                  </div>

                  <div className={`ep-kpi ep-kpi--storage ep-kpi--${navTheme}`}>
                    <svg className="ep-kpi__icon" width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                      <rect x="4" y="4" width="24" height="6.5" rx="1" fill="currentColor" />
                      <rect x="4" y="12.8" width="24" height="6.5" rx="1" fill="currentColor" />
                      <rect x="4" y="21.5" width="24" height="6.5" rx="1" fill="currentColor" />
                      <circle cx="8.5" cy="7.25" r="1.4" fill={navTheme === 'dark' ? '#65758B' : '#24B4C2'} />
                      <circle cx="8.5" cy="16.05" r="1.4" fill={navTheme === 'dark' ? '#65758B' : '#24B4C2'} />
                      <circle cx="8.5" cy="24.75" r="1.4" fill={navTheme === 'dark' ? '#65758B' : '#24B4C2'} />
                    </svg>
                    <div className="ep-kpi__text">
                      <span className="ep-kpi__val">90%</span>
                      <span className="ep-kpi__lbl">Used Storage</span>
                    </div>
                  </div>

                  <div className={`ep-kpi ep-kpi--nodes ep-kpi--${navTheme}`}>
                    <svg className="ep-kpi__icon" width="32" height="32" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <circle cx="11" cy="11" r="3" />
                      <circle cx="25" cy="9" r="3" />
                      <circle cx="24" cy="25" r="3" />
                      <circle cx="9" cy="23" r="3" />
                      <circle cx="18" cy="17" r="3.2" />
                      <path d="M13.5 12.8l2.2 2M22.5 11.2l-2.5 3.4M20.5 19.2l2 3.5M11.6 21.4l4-2.8M11 14v6" />
                    </svg>
                    <div className="ep-kpi__text">
                      <span className="ep-kpi__val">8</span>
                      <span className="ep-kpi__lbl">Nodes in use</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard Body */}
              <div className="ep-body">
                {/* 2. My Services + 3a. Get Started */}
                <div className="ep-row-top">
                  <div className="ep-panel">
                    <div className="ep-panel__head">
                      <h4>My Services</h4>
                      <span className="ep-panel__link">All (6)</span>
                    </div>
                    <div className="ep-services-grid">
                      {SERVICES.map((svc) => {
                        const isSelected = selectedService?.id === svc.id;
                        return (
                          <div
                            key={svc.id}
                            className={`ep-svc-card${isSelected ? ' is-selected' : ''}`}
                          >
                            {svc.badge && <span className="ep-svc-card__badge">{svc.badge}</span>}
                            <div className="ep-svc-card__logo">
                              <ServiceLogo id={svc.id} />
                            </div>
                            <div className={`ep-svc-card__name${svc.brandRed ? ' is-red' : ''}`}>
                              {svc.name}
                            </div>
                            <div className={`ep-svc-card__status ep-svc-card__status--${svc.statusTone}`}>
                              {svc.statusLabel}
                            </div>
                            <div className="ep-svc-card__metric">
                              <span className="ep-svc-card__num">{svc.countValue}</span>
                              <span className="ep-svc-card__unit">
                                <span>{svc.countUnitTop}</span>
                                <span>{svc.countUnitBottom}</span>
                              </span>
                            </div>
                            <button
                              type="button"
                              className="ep-svc-card__btn"
                              onClick={() => {
                                setActiveAction(null);
                                setActivePin(null);
                                setSelectedService(isSelected ? null : svc);
                                setServiceFilter(isSelected ? 'all' : svc.id);
                              }}
                            >
                              {isSelected ? 'SHOWING ON MAP' : 'VIEW SUBSCRIPTION'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Improved, spacious, interactive Get Started Panel */}
                  <div className="ep-panel ep-panel--get-started">
                    <div className="ep-panel__head">
                      <h4>Get Started</h4>
                    </div>
                    <div className="ep-start-grid">
                      {QUICK_ACTIONS.map((action) => {
                        const isSelected = activeAction?.id === action.id;
                        return (
                          <button
                            key={action.id}
                            type="button"
                            className={`ep-start-card${isSelected ? ' is-active' : ''}`}
                            onClick={() => {
                              setSelectedService(null);
                              setActivePin(null);
                              setActiveAction(isSelected ? null : action);
                            }}
                          >
                            <span className="ep-start-card__icon">
                              <QuickActionIcon id={action.id} />
                            </span>
                            <span className="ep-start-card__title">{action.title}</span>
                            <span className="ep-start-card__sub">{action.subtitle}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Contextual Detail Strip (Service, Quick Action, or Map Metro) */}
                {(selectedService || activeAction || activePin) && (
                  <div className="ep-sub-strip" role="status">
                    {selectedService ? (
                      <span>
                        <strong>{selectedService.name}</strong> · Active IBX metros: {selectedService.metros}
                      </span>
                    ) : activeAction ? (
                      <span>
                        <strong>{activeAction.title}</strong> · {activeAction.detail}
                      </span>
                    ) : activePin ? (
                      <span>
                        <strong>{activePin.city} ({activePin.metro})</strong> · Running{' '}
                        {SERVICES.find((s) => s.id === activePin.service)?.name}
                      </span>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedService(null);
                        setActiveAction(null);
                        setActivePin(null);
                        setServiceFilter('all');
                      }}
                    >
                      Clear selection
                    </button>
                  </div>
                )}

                {/* 3b. Recommended to Use + 4. Real Natural Earth Edge Services Map */}
                <div className="ep-row-bottom">
                  <div className="ep-panel ep-panel--recommended">
                    <div className="ep-panel__head">
                      <h4>Recommended to Use</h4>
                    </div>
                    <div className="ep-rec-grid">
                      <div className={`ep-rec-card ep-rec-card--${navTheme}`}>
                        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke={navTheme === 'dark' ? '#475569' : '#ED1C24'} strokeWidth="1.7" aria-hidden="true">
                          <circle cx="14" cy="14" r="3" />
                          <circle cx="6" cy="8" r="2.2" />
                          <circle cx="22" cy="8" r="2.2" />
                          <circle cx="6" cy="20" r="2.2" />
                          <circle cx="22" cy="20" r="2.2" />
                          <path d="M8 9.5l3.8 2.8M20 9.5l-3.8 2.8M8 18.5l3.8-2.8M20 18.5l-3.8-2.8" />
                        </svg>
                        <strong>Cloud Exchange Fabric</strong>
                        <span>Securely and dynamically connects distributed infrastructure globally on Platform Equinix®.</span>
                      </div>

                      <div className={`ep-rec-card ep-rec-card--${navTheme}`}>
                        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke={navTheme === 'dark' ? '#475569' : '#ED1C24'} strokeWidth="1.7" aria-hidden="true">
                          <ellipse cx="13" cy="8" rx="7" ry="3" />
                          <path d="M6 8v10c0 1.66 3.13 3 7 3M20 8v5" />
                          <circle cx="19" cy="19" r="4.5" fill="#FFFFFF" />
                          <path d="M19 17.5v3" strokeLinecap="round" />
                        </svg>
                        <strong>IBX SmartView</strong>
                        <span>Real-time operational telemetry for power, cooling, and environmental sensors across IBX sites.</span>
                      </div>

                      <div className={`ep-rec-card ep-rec-card--${navTheme}`}>
                        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke={navTheme === 'dark' ? '#475569' : '#ED1C24'} strokeWidth="1.7" aria-hidden="true">
                          <path d="M21 19H9a4 4 0 0 1-.8-7.9A5.2 5.2 0 0 1 18.4 9.5a4.3 4.3 0 0 1 2.6 9.5Z" />
                          <circle cx="12.5" cy="14.5" r="1.5" />
                          <path d="M14 14.5h4.5M17 14.5v1.8" />
                        </svg>
                        <strong>SmartKey</strong>
                        <span>Global SaaS-based hardware security module and encryption key management across clouds.</span>
                      </div>

                      <div className={`ep-rec-card ep-rec-card--${navTheme}`}>
                        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                          <polygon points="14,4 19,7 19,13 14,16 9,13 9,7" fill={navTheme === 'dark' ? '#475569' : '#ED1C24'} opacity="0.9" />
                          <polygon points="9,13 14,16 14,22 9,25 4,22 4,16" fill={navTheme === 'dark' ? '#64748B' : '#ED1C24'} opacity="0.68" />
                          <polygon points="19,13 24,16 24,22 19,25 14,22 14,16" fill={navTheme === 'dark' ? '#334155' : '#ED1C24'} opacity="0.82" />
                        </svg>
                        <strong>Network Edge</strong>
                        <span>Deploy virtual network services and multi-cloud routers in minutes with zero hardware.</span>
                      </div>
                    </div>
                    <div className="ep-rec-more">› More Products</div>
                  </div>

                  <div className="ep-panel ep-panel--map">
                    <div className="ep-panel__head ep-panel__head--map">
                      <h4>Edge Services Map</h4>
                      <div className="ep-map-legend" role="group" aria-label="Filter map by service">
                        <button
                          type="button"
                          className={`ep-legend-chip${serviceFilter === 'all' ? ' is-active' : ''}`}
                          onClick={() => {
                            setServiceFilter('all');
                            setSelectedService(null);
                            setActivePin(null);
                          }}
                        >
                          All
                        </button>
                        {SERVICES.map((svc) => (
                          <button
                            key={svc.id}
                            type="button"
                            className={`ep-legend-chip${serviceFilter === svc.id ? ' is-active' : ''}`}
                            onClick={() => {
                              setActiveAction(null);
                              setActivePin(null);
                              setServiceFilter(svc.id);
                              setSelectedService(svc);
                            }}
                          >
                            <i style={{ background: svc.color }} />
                            {svc.id === 'smartkey' ? 'SmartKey' : svc.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="ep-map-canvas">
                      <svg
                        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                        className="ep-map-svg"
                        role="img"
                        aria-label="Global Edge Services map powered by Natural Earth cartography showing Equinix IBX deployments across North America, Europe, and Asia-Pacific"
                      >
                        <rect
                          width={MAP_WIDTH}
                          height={MAP_HEIGHT}
                          fill={navTheme === 'dark' ? '#CBE8F6' : '#F3F6FA'}
                        />

                        {/* Real Natural Earth 110m World Countries */}
                        <g
                          fill={navTheme === 'dark' ? '#F3F5F8' : '#D5DCE5'}
                          stroke={navTheme === 'dark' ? '#D6E2EC' : '#FFFFFF'}
                          strokeWidth="0.7"
                          strokeLinejoin="round"
                        >
                          {countryPaths.map((c) => (
                            <path key={c.key} d={c.d} />
                          ))}
                        </g>

                        {/* Accurate Lat/Lng Teardrop Location Pins */}
                        {visiblePins.map((pin) => {
                          const isPinActive = activePin?.id === pin.id;
                          return (
                            <g
                              key={pin.id}
                              transform={`translate(${pin.x}, ${pin.y})`}
                              className={`ep-map-pin${isPinActive ? ' is-active' : ''}`}
                              onClick={() => {
                                setActiveAction(null);
                                setSelectedService(null);
                                setActivePin(isPinActive ? null : pin);
                              }}
                              role="button"
                              tabIndex={0}
                              aria-label={`${pin.city} (${pin.metro})`}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setActiveAction(null);
                                  setSelectedService(null);
                                  setActivePin(isPinActive ? null : pin);
                                }
                              }}
                            >
                              <circle cx="0" cy="-14" r={isPinActive ? 15 : 11} fill={pin.color} opacity={isPinActive ? 0.25 : 0.14} />
                              <path
                                d="M 0 0 C -5 -6.5 -8.5 -10.5 -8.5 -15.5 A 8.5 8.5 0 1 1 8.5 -15.5 C 8.5 -10.5 5 -6.5 0 0 Z"
                                fill={pin.color}
                                stroke="#FFFFFF"
                                strokeWidth="1.6"
                              >
                                <title>{`${pin.city} (${pin.metro})`}</title>
                              </path>
                              <circle cx="0" cy="-15.5" r="2.8" fill="#FFFFFF" />
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mdb-caption">
        <strong>Equinix Edge Services Portal Dashboard (interactive).</strong> Toggle between the winning dark theme (85% user satisfaction) and the earlier light version, preview Desktop/Laptop/Tablet layouts, or click any service card, Get Started action, or map pin.
      </figcaption>
    </figure>
  );
};
