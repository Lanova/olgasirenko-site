import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

interface StaticRouteMeta {
  route: string;
  title: string;
  description: string;
  ogType: 'website' | 'profile' | 'article';
  image?: string;
}

const SITE_ORIGIN = 'https://olgasirenko.com';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/images/portrait-about.jpg`;

const STATIC_ROUTES: StaticRouteMeta[] = [
  {
    route: '/about',
    title: 'About · Olga Sirenko · Product Design Leader (Seattle, PNW)',
    description:
      'Principal Product Designer & Design Leader in Seattle–Portland (PNW) with a Computer Programming degree and 12+ yrs in enterprise SaaS, AI architecture & DesignOps.',
    ogType: 'profile',
  },
  {
    route: '/advisory',
    title: 'AI UX Advisory & 48-Hour Audit · Olga Sirenko',
    description:
      '48-hour asynchronous AI UX architecture audits ($1,500 flat) and fractional product design leadership in Seattle, PNW & globally for SaaS and AI teams.',
    ogType: 'website',
  },
  {
    route: '/writing',
    title: 'Writing on Agentic UX & AI Systems · Olga Sirenko',
    description:
      'Technical essays by Principal Product Designer Olga Sirenko on agentic UX, non-deterministic state design, dual-audience UI, and enterprise SaaS.',
    ogType: 'website',
  },
  {
    route: '/work/equinix/equinix-millenniumdb',
    title: 'MillenniumDB Distributed Edge Database · Equinix · Olga Sirenko',
    description:
      '0-to-1 geography-first edge database console, stepwise prefilled cloud connection flow, interactive console IA, Equinix UI style guide & CSS, marketing site, and Beta brand.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/equinix-millenniumdb.webp`,
  },
  {
    route: '/work/vividly/vividly-hub-ai-agents',
    title: 'Vividly Hub AI Agent · Vividly · Olga Sirenko',
    description:
      '6-phase modular hub (27 tiles, 5 personal tabs) with an embedded human-in-the-loop AI agent computing answers from a shared metric catalog and previewing actions.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/vividly-hub-ai-agent-hq.webp`,
  },
  {
    route: '/work/vividly/promotion-lifecycle-consolidation',
    title: 'Promotion Lifecycle Consolidation · Vividly · Olga Sirenko',
    description:
      'Unified 7 promotion approval pages into 1 derived-state timeline, cutting approval time from ~15 seconds to 1–3 seconds (5–15x faster) and retiring 6 legacy surfaces.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/vividly-promotions-hq.webp`,
  },
  {
    route: '/work/vividly/bulk-data-ingestion-diff-engine',
    title: 'Bulk Data Ingestion & Editing · Vividly · Olga Sirenko',
    description:
      'Inline spreadsheet editing and diff grid supporting up to 20,000 rows, eliminating silent data loss and defining per-cell validation rules across REST and MCP endpoints.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/vividly-bulk-editing-hq.webp`,
  },
  {
    route: '/work/quantum-metric/unified-genai-digital-analyst',
    title: 'Unified Gen AI Digital Analyst (Felix AI) · Quantum Metric · Olga Sirenko',
    description:
      'Cross-platform generative AI digital analyst achieving 80% faster root-cause analysis (<7 min vs. 37 min), 98% user testing success, and +40% AI feature opt-in.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/qm-felix-ai-hq.webp`,
  },
  {
    route: '/work/quantum-metric/admin-space-auto-pii',
    title: 'Admin Space: Automated PII Governance · Quantum Metric · Olga Sirenko',
    description:
      'Multi-platform AI privacy and SDK capture governance across Web, iOS, and Android delivering >91% faster setup (3 hrs to 15 min) and $550K+ in CSE time savings.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/qm-ai-privacy-hq.webp`,
  },
  {
    route: '/work/quantum-metric/interactions-and-visible',
    title: 'Interactions & Visible Behavioral Analytics · Quantum Metric · Olga Sirenko',
    description:
      'Redesigned real-time browser overlays (Visible), heatmaps, A/B comparison, impression confidence histograms, and 3-tier progressive disclosure with AI-suggested zones.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/qm-heatmaps-studio-hq.webp`,
  },
  {
    route: '/work/equinix/equinix-unified-edge-portal',
    title: 'Unified Edge Services Portal · Equinix · Olga Sirenko',
    description:
      'Consolidated Equinix cloud and edge infrastructure products into one unified developer portal with shared navigation, permissions, and UI patterns.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/equinix-edge-portal.webp`,
  },
  {
    route: '/work/equinix/equinix-edge-metal',
    title: 'Edge Metal Bare-Metal Provisioning · Equinix · Olga Sirenko',
    description:
      '0-to-1 self-serve provisioning for deploying automated physical bare-metal servers and private subnets across global data centers; funded in 3 weeks from code prototypes.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/equinix-edge-metal-combo3.webp`,
  },
  {
    route: '/work/equinix/equinix-precision-time',
    title: 'Edge Precision Time-as-a-Service · Equinix · Olga Sirenko',
    description:
      '0-to-1 enterprise telemetry and setup interface for nanosecond/microsecond network timing used by financial and trading platforms.',
    ogType: 'article',
    image: `${SITE_ORIGIN}/images/case/equinix-precision-time.webp`,
  },
  {
    route: '/writing/death-of-hierarchical-navigation',
    title: 'The Death of Hierarchical Navigation · Olga Sirenko',
    description:
      'AI lets people state the outcome they want and get only the controls that job needs. The sitemap moves from the front door to the fallback.',
    ogType: 'article',
  },
  {
    route: '/writing/death-of-passive-dashboard',
    title: 'The death of the passive dashboard · Olga Sirenko',
    description:
      "Computers are good at spotting patterns. People are good at trade-offs. Most dashboards hand each of them the other's job.",
    ogType: 'article',
  },
  {
    route: '/writing/dual-audience-ui',
    title: 'Dual-audience UI · Olga Sirenko',
    description:
      'Designing for machine users first. The interface an agent can use and the interface a screen reader can use turn out to be the same interface.',
    ogType: 'article',
  },
  {
    route: '/writing/death-of-double-diamond',
    title: 'The death of the Double Diamond · Olga Sirenko',
    description:
      'When building is cheap, working code is the fastest way to learn, as long as you still check that the problem is worth solving.',
    ogType: 'article',
  },
  {
    route: '/writing/chatbots-fail-enterprise',
    title: 'Why chatbots fail enterprise software · Olga Sirenko',
    description:
      'For dense, high-stakes enterprise work a chat drawer makes the product slower and harder to trust. Put intelligence inside the screens where work already happens.',
    ogType: 'article',
  },
  {
    route: '/writing/non-deterministic-state-design',
    title: 'Designing for non-deterministic states · Olga Sirenko',
    description:
      "Design systems promised predictability. AI features need a different promise: that the product stays dependable even when the engine underneath isn't.",
    ogType: 'article',
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function staticRouteHtmlPlugin(): Plugin {
  return {
    name: 'static-route-html-prerender',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');

      // Generate a 404.html fallback for static hosts (GitHub Pages / Cloudflare / S3).
      fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

      // Generate per-route static HTML entrypoints with exact canonical, title, description, OG & Twitter tags.
      for (const meta of STATIC_ROUTES) {
        const canonical = `${SITE_ORIGIN}${meta.route}`;
        const image = meta.image ?? DEFAULT_IMAGE;
        const safeTitle = escapeHtml(meta.title);
        const safeDesc = escapeHtml(meta.description);

        const routeHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta name="description" content="[^"]*">/,
            `<meta name="description" content="${safeDesc}">`
          )
          .replace(
            /<link rel="canonical" href="[^"]*">/,
            `<link rel="canonical" href="${canonical}">`
          )
          .replace(
            /<meta property="og:type" content="[^"]*">/,
            `<meta property="og:type" content="${meta.ogType}">`
          )
          .replace(
            /<meta property="og:url" content="[^"]*">/,
            `<meta property="og:url" content="${canonical}">`
          )
          .replace(
            /<meta property="og:title" content="[^"]*">/,
            `<meta property="og:title" content="${safeTitle}">`
          )
          .replace(
            /<meta property="og:description" content="[^"]*">/,
            `<meta property="og:description" content="${safeDesc}">`
          )
          .replace(
            /<meta property="og:image" content="[^"]*">/,
            `<meta property="og:image" content="${image}">`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*">/,
            `<meta name="twitter:title" content="${safeTitle}">`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*">/,
            `<meta name="twitter:description" content="${safeDesc}">`
          )
          .replace(
            /<meta name="twitter:image" content="[^"]*">/,
            `<meta name="twitter:image" content="${image}">`
          );

        const routeDir = path.join(distDir, meta.route.replace(/^\//, ''));
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), staticRouteHtmlPlugin()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: process.env.DISABLE_HMR !== 'true'
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true
  }
});
