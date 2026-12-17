import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { RoutePath } from '../types';

interface RouterContextValue {
  currentPath: RoutePath;
  queryParams: URLSearchParams;
  navigate: (path: RoutePath, params?: Record<string, string>) => void;
}

const VALID_PATHS: RoutePath[] = [
  '/',
  '/services',
  '/catalogue',
  '/realisations',
  '/a-propos',
  '/devis',
  '/contact',
  '/mentions-legales',
  '/politique-de-confidentialite',
];

function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_PATHS.includes(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return '/';
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );
  const [queryParams, setQueryParams] = useState<URLSearchParams>(
    () => new URLSearchParams(window.location.search)
  );

  const updateHeadMetadata = useCallback((path: RoutePath) => {
    const seo = SITE_CONFIG.seoByRoute[path] || SITE_CONFIG.seoByRoute['/'];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', seo.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', seo.description);
    }
  }, []);

  useEffect(() => {
    updateHeadMetadata(currentPath);
  }, [currentPath, updateHeadMetadata]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setQueryParams(new URLSearchParams(window.location.search));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: RoutePath, params?: Record<string, string>) => {
    const search = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) search.set(key, value);
      });
    }
    const queryString = search.toString();
    const fullUrl = queryString ? `${path}?${queryString}` : path;
    window.history.pushState({}, '', fullUrl);
    setCurrentPath(path);
    setQueryParams(search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, queryParams, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter doit être utilisé dans un RouterProvider.');
  }
  return ctx;
}
