import { useEffect, useState } from 'react';

export type Route =
  | { page: 'work' }
  | { page: 'case'; company?: string; slug: string }
  | { page: 'about' }
  | { page: 'advisory' }
  | { page: 'writing' }
  | { page: 'article'; slug: string };

const NAV_EVENT = 'os-site:navigate';

function parsePath(rawPath: string): Route | null {
  const path = rawPath.replace(/\/+$/, '') || '/';
  if (path === '/') return { page: 'work' };

  const workCompanyMatch = path.match(/^\/work\/([^/]+)\/([^/]+)$/);
  if (workCompanyMatch) {
    return {
      page: 'case',
      company: decodeURIComponent(workCompanyMatch[1]),
      slug: decodeURIComponent(workCompanyMatch[2]),
    };
  }

  const workMatch = path.match(/^\/work\/([^/]+)$/);
  if (workMatch) {
    return { page: 'case', slug: decodeURIComponent(workMatch[1]) };
  }

  if (path === '/about') return { page: 'about' };
  if (path === '/advisory') return { page: 'advisory' };

  const writingMatch = path.match(/^\/writing(?:\/([^/]+))?$/);
  if (writingMatch) {
    return writingMatch[1]
      ? { page: 'article', slug: decodeURIComponent(writingMatch[1]) }
      : { page: 'writing' };
  }

  return null;
}

function parseLegacyHash(hash: string): Route | null {
  if (!hash.startsWith('#/')) return null;
  return parsePath(hash.slice(1));
}

function parseCurrentLocation(): Route {
  if (typeof window === 'undefined') return { page: 'work' };
  const fromHash = parseLegacyHash(window.location.hash);
  if (fromHash) return fromHash;
  return parsePath(window.location.pathname) ?? { page: 'work' };
}

export const hrefFor = (route: Route): string =>
  route.page === 'work'
    ? '/'
    : route.page === 'case'
    ? route.company
      ? `/work/${encodeURIComponent(route.company)}/${encodeURIComponent(route.slug)}`
      : `/work/${encodeURIComponent(route.slug)}`
    : route.page === 'about'
    ? '/about'
    : route.page === 'advisory'
    ? '/advisory'
    : route.page === 'writing'
    ? '/writing'
    : `/writing/${encodeURIComponent(route.slug)}`;

export function navigateTo(route: Route, options?: { replace?: boolean }): void {
  if (typeof window === 'undefined') return;
  const nextUrl = hrefFor(route);
  const currentUrl = window.location.pathname + window.location.search + window.location.hash;
  if (currentUrl !== nextUrl) {
    if (options?.replace) {
      window.history.replaceState({}, '', nextUrl);
    } else {
      window.history.pushState({}, '', nextUrl);
    }
  }
  window.dispatchEvent(new Event(NAV_EVENT));
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseCurrentLocation());

  useEffect(() => {
    // Seamlessly upgrade any legacy #/... links to clean canonical path URLs.
    const legacy = parseLegacyHash(window.location.hash);
    if (legacy) {
      window.history.replaceState({}, '', hrefFor(legacy));
      setRoute(legacy);
    }

    const sync = () => {
      const fromHash = parseLegacyHash(window.location.hash);
      if (fromHash) {
        window.history.replaceState({}, '', hrefFor(fromHash));
        setRoute(fromHash);
        return;
      }
      setRoute(parsePath(window.location.pathname) ?? { page: 'work' });
    };

    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }
      if (parsedUrl.origin !== window.location.origin) return;

      // Ignore direct static file downloads (PDF, XML, TXT, JSON, images)
      if (/\.(pdf|xml|txt|json|png|jpe?g|webp|svg)$/i.test(parsedUrl.pathname)) return;

      const matched = parsePath(parsedUrl.pathname);
      if (!matched) return;

      e.preventDefault();
      navigateTo(matched);
    };

    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    window.addEventListener(NAV_EVENT, sync);
    document.addEventListener('click', onDocumentClick);

    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
      window.removeEventListener(NAV_EVENT, sync);
      document.removeEventListener('click', onDocumentClick);
    };
  }, []);

  return route;
}
