import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useRoute, Route } from './hooks/useRoute';
import { portfolioData } from './data/portfolioData';
import { articles, essays } from './data/essays';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { AboutPage } from './pages/AboutPage';
import { AdvisoryPage } from './pages/AdvisoryPage';
import { WritingPage } from './pages/WritingPage';
import { ArticlePage } from './pages/ArticlePage';
import { ALL_CASES, getCaseByRoute } from './data/work';

import { FAQS, TRACKS } from './data/advisory';

const SITE_ORIGIN = 'https://olgasirenko.com';
const PORTRAIT_URL = `${SITE_ORIGIN}/images/portrait-about.jpg`;
const PORTRAIT_ALT =
  'Portrait of Olga Sirenko, Principal Product Designer and AI Systems Architect in the Seattle and Portland Pacific Northwest area';

const SITE_TITLE = 'Olga Sirenko · Principal Product Designer | Seattle–Portland';
const SITE_DESCRIPTION =
  'Principal Product Designer in Seattle & Portland building complex portals, cloud consoles, B2B SaaS & AI systems at Equinix, Quantum Metric & Vividly.';
const ABOUT_TITLE = 'About · Olga Sirenko · Principal Product Designer (Seattle–Portland)';
const ABOUT_DESCRIPTION =
  'Principal Product Designer & Systems Architect in Seattle & Portland with a Computer Programming degree and 12+ yrs in complex portals, enterprise SaaS & AI.';
const ADVISORY_TITLE = 'Enterprise Portal & AI UX Advisory · Olga Sirenko (Seattle–Portland)';
const ADVISORY_DESCRIPTION =
  '48-hour asynchronous enterprise portal & AI UX architecture audits ($1,500 flat) and fractional principal design leadership in Seattle, Portland & remotely.';
const WRITING_TITLE = 'Writing on Enterprise Portals & Agentic UX · Olga Sirenko';
const WRITING_DESCRIPTION =
  'Technical essays by Principal Product Designer Olga Sirenko on enterprise portal architecture, agentic UX, dual-audience UI & non-deterministic states.';

function resolveAbsoluteAssetUrl(relativePath?: string): string {
  if (!relativePath) return PORTRAIT_URL;
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const cleaned = relativePath.replace(/^\.\//, '').replace(/^\//, '');
  const origin =
    typeof window !== 'undefined' && window.location.hostname !== 'olgasirenko.com'
      ? window.location.origin
      : SITE_ORIGIN;
  return `${origin}/${cleaned}`;
}

function updateMeta(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function updateCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function updateJsonLd(schema: Record<string, unknown>) {
  let script = document.getElementById('dynamic-seo-schema') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'dynamic-seo-schema';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

interface PageMetaOptions {
  title: string;
  description: string;
  ogType: 'website' | 'profile' | 'article';
  canonicalPath: string;
  schema: Record<string, unknown>;
  imageUrl?: string;
  imageAlt?: string;
  keywords?: string;
}

function updatePageMetadata({
  title,
  description,
  ogType,
  canonicalPath,
  schema,
  imageUrl = PORTRAIT_URL,
  imageAlt = PORTRAIT_ALT,
  keywords,
}: PageMetaOptions) {
  document.title = title;
  const baseOrigin =
    typeof window !== 'undefined' && window.location.hostname !== 'olgasirenko.com'
      ? window.location.origin + window.location.pathname.replace(/\/$/, '')
      : SITE_ORIGIN;
  const pageUrl =
    canonicalPath === '/'
      ? `${baseOrigin}/`
      : `${baseOrigin}${canonicalPath}`;

  // Primary meta description & keywords
  updateMeta('name', 'description', description);
  if (keywords) {
    updateMeta('name', 'keywords', keywords);
  }
  updateCanonical(pageUrl);

  // OpenGraph social tags
  updateMeta('property', 'og:title', title);
  updateMeta('property', 'og:description', description);
  updateMeta('property', 'og:type', ogType);
  updateMeta('property', 'og:url', pageUrl);
  updateMeta('property', 'og:image', imageUrl);
  updateMeta('property', 'og:image:alt', imageAlt);

  // Twitter / X card tags
  updateMeta('name', 'twitter:title', title);
  updateMeta('name', 'twitter:description', description);
  updateMeta('name', 'twitter:image', imageUrl);
  updateMeta('name', 'twitter:image:alt', imageAlt);

  // Dynamic Schema.org JSON-LD for search engines and AI agents
  updateJsonLd(schema);
}

const PERSON_REF = {
  '@id': `${SITE_ORIGIN}/#person`,
  '@type': 'Person',
  name: 'Olga Sirenko',
  url: `${SITE_ORIGIN}/`,
  email: 'mailto:hello@olgasirenko.com',
  jobTitle: 'Principal Product Designer, Product Design Leader & AI Systems Architect',
  sameAs: [
    'https://www.linkedin.com/in/olga-sirenko-840b08176/',
    `${SITE_ORIGIN}/llms.txt`,
    `${SITE_ORIGIN}/ai-profile.json`,
  ],
};

const ROUTE_RANK: Record<Route['page'], number> = {
  work: 0,
  case: 0.5,
  about: 1,
  writing: 2,
  article: 2.5,
  advisory: 3
};

function normalizeRoute(route: Route): Route {
  if (route.page === 'article') {
    const found = articles.find(a => a.slug === route.slug);
    if (!found || !essays[found.slug]) return { page: 'writing' };
  }
  if (route.page === 'case') {
    const found = getCaseByRoute(route.company, route.slug);
    if (!found) return { page: 'work' };
  }
  return route;
}

function getRouteKey(route: Route): string {
  if (route.page === 'article') return `article:${route.slug}`;
  if (route.page === 'case') return `case:${route.slug}`;
  return route.page;
}

function getTransitionDirection(from: Route, to: Route): 1 | -1 {
  if (from.page === 'article' && to.page === 'article') {
    const fromIdx = articles.findIndex(a => a.slug === from.slug);
    const toIdx = articles.findIndex(a => a.slug === to.slug);
    if (fromIdx !== -1 && toIdx !== -1) {
      if ((fromIdx + 1) % articles.length === toIdx) return 1;
      return toIdx > fromIdx ? 1 : -1;
    }
    return 1;
  }
  if (from.page === 'case' && to.page === 'case') {
    const fromIdx = ALL_CASES.findIndex(c => c.item.id === from.slug);
    const toIdx = ALL_CASES.findIndex(c => c.item.id === to.slug);
    if (fromIdx !== -1 && toIdx !== -1) {
      if ((fromIdx + 1) % ALL_CASES.length === toIdx) return 1;
      if ((fromIdx - 1 + ALL_CASES.length) % ALL_CASES.length === toIdx) return -1;
      return toIdx > fromIdx ? 1 : -1;
    }
    return 1;
  }
  return ROUTE_RANK[to.page] >= ROUTE_RANK[from.page] ? 1 : -1;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const route = useRoute();

  const target = normalizeRoute(route);
  const targetKey = getRouteKey(target);

  const [displayed, setDisplayed] = useState<Route>(target);
  const [transitionTick, setTransitionTick] = useState(0);
  const displayedKey = getRouteKey(displayed);

  const stageRef = useRef<HTMLDivElement>(null);
  const activeAnimRef = useRef<Animation | null>(null);
  const pendingDirRef = useRef<1 | -1 | null>(null);
  const targetRef = useRef<Route>(target);
  const displayedRef = useRef<Route>(displayed);
  targetRef.current = target;
  displayedRef.current = displayed;

  useEffect(() => {
    if (targetKey === displayedKey) return;

    const nextRoute = targetRef.current;
    const prevRoute = displayedRef.current;
    const el = stageRef.current;
    if (!el || !el.animate || prefersReducedMotion()) {
      activeAnimRef.current?.cancel();
      activeAnimRef.current = null;
      pendingDirRef.current = null;
      window.scrollTo({ top: 0, behavior: 'auto' });
      setDisplayed(nextRoute);
      return;
    }

    let cancelled = false;
    const dir = getTransitionDirection(prevRoute, nextRoute);
    const exitX = dir === 1 ? -32 : 32;

    activeAnimRef.current?.cancel();
    setTransitionTick(t => t + 1);

    const outAnim = el.animate(
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        { opacity: 0, transform: `translate3d(${exitX}px, 0, 0)` }
      ],
      {
        duration: 180,
        easing: 'cubic-bezier(0.4, 0, 1, 1)',
        fill: 'forwards'
      }
    );
    activeAnimRef.current = outAnim;

    outAnim.onfinish = () => {
      if (cancelled) return;
      pendingDirRef.current = dir;
      window.scrollTo({ top: 0, behavior: 'auto' });
      setDisplayed(nextRoute);
    };

    return () => {
      cancelled = true;
      outAnim.cancel();
    };
  }, [targetKey, displayedKey]);

  useLayoutEffect(() => {
    const dir = pendingDirRef.current;
    const el = stageRef.current;
    if (dir === null || !el || !el.animate) return;
    pendingDirRef.current = null;

    activeAnimRef.current?.cancel();
    const enterX = dir === 1 ? 44 : -44;
    const inAnim = el.animate(
      [
        { opacity: 0, transform: `translate3d(${enterX}px, 0, 0)` },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' }
      ],
      {
        duration: 420,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }
    );
    activeAnimRef.current = inAnim;
  }, [displayedKey]);

  const targetArticle = target.page === 'article' ? articles.find(a => a.slug === target.slug) : undefined;
  const displayedArticle = displayed.page === 'article' ? articles.find(a => a.slug === displayed.slug) : undefined;
  const displayedEssay = displayedArticle && essays[displayedArticle.slug];
  const targetCase = target.page === 'case' ? getCaseByRoute(target.company, target.slug) : undefined;
  const displayedCase = displayed.page === 'case' ? getCaseByRoute(displayed.company, displayed.slug) : undefined;
  const page = displayed.page;

  useEffect(() => {
    if (target.page === 'work') {
      updatePageMetadata({
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        ogType: 'website',
        canonicalPath: '/',
        keywords:
          'Olga Sirenko, Principal Product Designer Seattle, Principal Product Designer Portland, Complex Enterprise Portals UX, Developer Portal Designer, Multi-Service Cloud Console UX, B2B Enterprise SaaS, AI Systems Architect, Auto-PII Governance, Equinix, Quantum Metric, Vividly',
        schema: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          url: `${SITE_ORIGIN}/`,
          name: SITE_TITLE,
          description: SITE_DESCRIPTION,
          author: PERSON_REF,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: ALL_CASES.map((entry, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: `${entry.item.title} (${entry.group.company})`,
              description: entry.item.summary,
              url: `${SITE_ORIGIN}/work/${encodeURIComponent(entry.group.id)}/${encodeURIComponent(entry.item.id)}`,
            })),
          },
        },
      });
    } else if (target.page === 'case' && targetCase) {
      const isPrecisionTime = targetCase.item.id === 'equinix-precision-time';
      const isEdgeMetal = targetCase.item.id === 'equinix-edge-metal';
      const isUnifiedPortal = targetCase.item.id === 'equinix-unified-edge-portal';
      const caseTitle = isPrecisionTime
        ? 'Equinix Precision Time Portal | UX Case Study | Olga Sirenko'
        : isEdgeMetal
          ? 'Equinix Edge Metal Bare Metal Prototype | UX Case Study | Olga Sirenko'
          : isUnifiedPortal
            ? 'Equinix Edge Services Portal | UX Case Study | Olga Sirenko'
            : `${targetCase.item.title} · ${targetCase.group.company} · Olga Sirenko`;
      const caseDescription = isPrecisionTime
        ? "How I turned a single status page into Equinix's self-service Precision Time portal: dashboards, device management and setup, launched in 2021."
        : isEdgeMetal
          ? "How a 3-week interactive prototype made a complex bare metal service feel simple and got Equinix's Edge Metal project funded."
          : isUnifiedPortal
            ? 'How I unified four Equinix edge services into one portal with a shared dashboard and design system, reaching 85% user satisfaction in A/B testing.'
            : targetCase.item.summary;
      const casePath = `/work/${encodeURIComponent(targetCase.group.id)}/${encodeURIComponent(targetCase.item.id)}`;
      const caseImageUrl = resolveAbsoluteAssetUrl(targetCase.item.image?.src);
      const caseImageAlt = targetCase.item.image?.alt ?? `${targetCase.item.title} — ${targetCase.group.company} case study by Olga Sirenko`;
      updatePageMetadata({
        title: caseTitle,
        description: caseDescription,
        ogType: 'article',
        canonicalPath: casePath,
        imageUrl: caseImageUrl,
        imageAlt: caseImageAlt,
        keywords: [
          'Olga Sirenko',
          targetCase.group.company,
          targetCase.item.title,
          ...targetCase.item.highlights,
          'Complex Enterprise Portal UX',
          'Enterprise UX Case Study',
          'Product Designer Seattle Portland',
        ].join(', '),
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CreativeWork',
              name: targetCase.item.title,
              headline: targetCase.item.title,
              description: targetCase.item.summary,
              keywords: targetCase.item.highlights.join(', '),
              url: `${SITE_ORIGIN}${casePath}`,
              image: caseImageUrl,
              author: PERSON_REF,
              about: {
                '@type': 'Organization',
                name: targetCase.group.company,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Work', item: `${SITE_ORIGIN}/` },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: `${targetCase.group.company} · ${targetCase.item.title}`,
                  item: `${SITE_ORIGIN}${casePath}`,
                },
              ],
            },
          ],
        },
      });
    } else if (target.page === 'about') {
      updatePageMetadata({
        title: ABOUT_TITLE,
        description: ABOUT_DESCRIPTION,
        ogType: 'profile',
        canonicalPath: '/about',
        keywords:
          'Olga Sirenko About, Product Design Leader Seattle Portland, Computer Programming Product Designer, AI Systems Architect, DesignOps Leader',
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ProfilePage',
              url: `${SITE_ORIGIN}/about`,
              name: ABOUT_TITLE,
              description: ABOUT_DESCRIPTION,
              dateModified: '2026-12-24',
              mainEntity: { '@id': `${SITE_ORIGIN}/#person` },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_ORIGIN}/about` },
              ],
            },
          ],
        },
      });
    } else if (target.page === 'advisory') {
      updatePageMetadata({
        title: ADVISORY_TITLE,
        description: ADVISORY_DESCRIPTION,
        ogType: 'website',
        canonicalPath: '/advisory',
        keywords:
          'Enterprise Portal UX Audit, AI UX Architecture Audit, Fractional Principal Product Designer Seattle Portland, 48-Hour UX Audit, CEO CTO Design Partner, Non-Deterministic State Design Advisory',
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ProfessionalService',
              name: 'Olga Sirenko · AI Product Design & Architecture Advisory',
              url: `${SITE_ORIGIN}/advisory`,
              description: ADVISORY_DESCRIPTION,
              provider: PERSON_REF,
              areaServed: [
                { '@type': 'Place', name: 'Seattle, WA' },
                { '@type': 'Place', name: 'Portland, OR' },
                { '@type': 'Place', name: 'Pacific Northwest' },
                { '@type': 'Country', name: 'United States' },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Advisory Services',
                itemListElement: TRACKS.map((track) => ({
                  '@type': 'Offer',
                  name: track.title,
                  description: `${track.sub}. ${track.points.join('; ')}`,
                  ...(track.action === 'audit' ? { price: '1500', priceCurrency: 'USD' } : {}),
                })),
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: FAQS.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.a,
                },
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Advisory', item: `${SITE_ORIGIN}/advisory` },
              ],
            },
          ],
        },
      });
    } else if (target.page === 'writing') {
      updatePageMetadata({
        title: WRITING_TITLE,
        description: WRITING_DESCRIPTION,
        ogType: 'website',
        canonicalPath: '/writing',
        keywords:
          'Agentic UX Essays, Dual-Audience UI, Non-Deterministic State Design, Enterprise AI UX Writing, Olga Sirenko Essays',
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              name: WRITING_TITLE,
              description: WRITING_DESCRIPTION,
              url: `${SITE_ORIGIN}/writing`,
              author: PERSON_REF,
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: articles.map((item, idx) => ({
                  '@type': 'ListItem',
                  position: idx + 1,
                  url: `${SITE_ORIGIN}/writing/${encodeURIComponent(item.slug)}`,
                  name: item.title,
                  description: item.dek,
                })),
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Writing', item: `${SITE_ORIGIN}/writing` },
              ],
            },
          ],
        },
      });
    } else if (target.page === 'article' && targetArticle) {
      const articleTitle = `${targetArticle.title} · Olga Sirenko`;
      const articlePath = `/writing/${encodeURIComponent(targetArticle.slug)}`;
      updatePageMetadata({
        title: articleTitle,
        description: targetArticle.dek,
        ogType: 'article',
        canonicalPath: articlePath,
        keywords: ['Olga Sirenko', ...targetArticle.tags, 'Agentic AI UX', 'Enterprise SaaS'].join(', '),
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'TechArticle',
              headline: targetArticle.title,
              description: targetArticle.dek,
              keywords: targetArticle.tags.join(', '),
              url: `${SITE_ORIGIN}${articlePath}`,
              mainEntityOfPage: `${SITE_ORIGIN}${articlePath}`,
              image: PORTRAIT_URL,
              author: PERSON_REF,
              publisher: PERSON_REF,
              inLanguage: 'en-US',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Writing', item: `${SITE_ORIGIN}/writing` },
                { '@type': 'ListItem', position: 3, name: targetArticle.title, item: `${SITE_ORIGIN}${articlePath}` },
              ],
            },
          ],
        },
      });
    }
  }, [target.page, targetArticle, targetCase]);

  return (
    <div className="glow-wrap">
      {transitionTick > 0 && (
        <div key={transitionTick} className="page-transition-bar" aria-hidden="true" />
      )}
      <div className="glow-wrap__bg" aria-hidden="true" />

      <Header
        name={portfolioData.name}
        monogram={portfolioData.monogram}
        theme={theme}
        onToggleTheme={toggleTheme}
        route={target}
      />

      <main id="main">
        <div ref={stageRef} className="page-stage">
          {page === 'work' && <WorkPage />}
          {page === 'case' && displayedCase && <CaseStudyPage entry={displayedCase} />}
          {page === 'about' && <AboutPage />}
          {page === 'advisory' && <AdvisoryPage />}
          {page === 'writing' && <WritingPage />}
          {page === 'article' && displayedArticle && displayedEssay && (
            <ArticlePage article={displayedArticle} essay={displayedEssay} />
          )}
        </div>
      </main>

      <Footer
        monogram={portfolioData.monogram}
        copyright={portfolioData.footer.copyright}
        location={portfolioData.footer.location}
        email={portfolioData.contact.email}
        linkedinUrl={portfolioData.contact.linkedinUrl}
      />
    </div>
  );
}

export default App;
