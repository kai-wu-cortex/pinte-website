import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, Outlet, useParams } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { trackSalesEvent } from './services/salesEvents';
import NavBar from './components/NavBar';
import Footer from './components/Footer';

// Lazy load all page components for better performance
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const ProductCatalog = React.lazy(() => import('./pages/ProductCatalog'));
const ProductCategory = React.lazy(() => import('./pages/ProductCategory'));
const ProductItem = React.lazy(() => import('./pages/ProductItem'));
const SolutionDetail = React.lazy(() => import('./pages/SolutionDetail'));
const Culture = React.lazy(() => import('./pages/Culture'));
const Quote = React.lazy(() => import('./pages/Quote'));
const FactoryTour = React.lazy(() => import('./pages/FactoryTour'));
const FactoryTourEmbed = React.lazy(() => import('./pages/FactoryTourEmbed'));
const BlogCatalog = React.lazy(() => import('./pages/BlogCatalog'));
const BlogItem = React.lazy(() => import('./pages/BlogItem'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const Terms = React.lazy(() => import('./pages/Terms'));
const PinteFoils = React.lazy(() => import('./pages/PinteFoils'));
const SeoGeoSop = React.lazy(() => import('./pages/SeoGeoSop'));
const GeoGuideCatalog = React.lazy(async () => {
  const [{ default: Catalog }, { summaries }] = await Promise.all([
    import('./pages/GeoGuideCatalog'), import('virtual:pinte-guides'),
  ]);
  return { default: () => <Catalog summaries={summaries} /> };
});
const GuideRoute = React.lazy(() => import('./pages/GuideRoute'));

// Loading spinner component for Suspense
const PageLoader = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="w-12 h-12 border-4 border-pinte-blue/20 border-t-pinte-blue rounded-full animate-spin"></div>
  </div>
);

// Leave the static document usable until the route chunk actually commits.
const shell = document.getElementById('root')!;
let snapshot = shell.childElementCount ? document.createElement('div') : null;
if (snapshot) {
  snapshot.append(...shell.childNodes);
  shell.before(snapshot);
}
const originalHead = document.head.querySelectorAll(
  'title,meta[name="description"],meta[name="keywords"],meta[name="author"],meta[name="robots"],meta[name="googlebot"],meta[name="served-markets"],meta[name^="geo."],meta[property^="og:"],meta[property^="article:"],meta[name^="twitter:"],link[rel="canonical"],link[hreflang]'
);
const staticSchemas = document.head.querySelectorAll('script[type="application/ld+json"]');
const entryPath = window.location.pathname;
let firstPage = true;
const RouteReady = () => {
  const { pathname, hash } = useLocation();
  React.useLayoutEffect(() => {
    snapshot?.remove();
    snapshot = null;
    originalHead.forEach(tag => tag.remove());
    const types = new Set(Array.from(shell.querySelectorAll('script[type="application/ld+json"]'),
      tag => JSON.parse(tag.textContent!)['@type']));
    staticSchemas.forEach(tag => {
      const type = JSON.parse(tag.textContent!)['@type'];
      if (type === 'Organization' || type === 'WebSite') return;
      if (pathname !== entryPath || types.has(type)) tag.remove();
    });
    document.documentElement.lang = pathname.startsWith('/en') ? 'en' : 'zh-CN';
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else if (!firstPage) window.scrollTo(0, 0);
    firstPage = false;
  }, [pathname, hash]);
  return null;
};

// Only send fixed event names, never contact details or form values.
function trackContact(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const anchor = event.target.closest('a, [data-quote-click]');
  if (anchor?.hasAttribute('data-quote-click')) return trackSalesEvent('quote_click');
  if (!(anchor instanceof HTMLAnchorElement)) return;
  if (anchor.protocol === 'tel:') trackSalesEvent('sales_phone_click');
  else if (anchor.protocol === 'mailto:') trackSalesEvent('sales_email_click');
  else if (anchor.origin !== window.location.origin) return;
  else if (/^\/resources\/foil-cost-trial-(cn|en)\.xlsx$/.test(anchor.pathname)) trackSalesEvent('foil_cost_sheet_click');
  else if (/^\/resources\/uv-cold-foil-trial-(cn|en)\.pdf$/.test(anchor.pathname)) trackSalesEvent('cold_trial_pdf_click');
  else if (/^\/resources\/cap-foil-trial-(cn|en)\.pdf$/.test(anchor.pathname)) trackSalesEvent('cap_trial_pdf_click');
  else if (/^\/resources\/hot-stamping-trial-(cn|en)\.pdf$/.test(anchor.pathname)) trackSalesEvent('hot_trial_pdf_click');
  else if (/^\/(cn|en)\/quote\/?$/.test(anchor.pathname)) trackSalesEvent('quote_click');
}

const LanguageLayout = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white font-sans text-neutral-900 selection:bg-pinte-blue selection:text-white flex flex-col">
        {/* NavBar is inside to use language context */}
        <NavBar />

        <div className="flex-1"><Outlet /></div>

        <Footer />
      </div>
  </LanguageProvider>
  );
};

const RedirectToCn = ({ buildPath }: { buildPath: (params: Record<string, string | undefined>) => string }) => {
  const params = useParams();
  return <Navigate replace to={buildPath(params)} />;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Redirect root to default language (Chinese) */}
      <Route path="/" element={<Navigate to="/cn" replace />} />

      {/* PinteFoils standalone page - no NavBar/Footer */}
      <Route path="/pintefoils" element={<PinteFoils />} />
      <Route path="/:lang/pintefoils" element={<PinteFoils />} />
      <Route path="/embed/factory-tour" element={
        <Suspense fallback={<PageLoader />}>
          <FactoryTourEmbed />
        </Suspense>
      } />

      {/* Redirect any non-language prefixed routes to default language (Chinese) */}
      <Route path="/about" element={<Navigate to="/cn/about" replace />} />
      <Route path="/solutions/:id" element={<RedirectToCn buildPath={(params) => `/cn/solutions/${params.id}`} />} />
      <Route path="/products" element={<Navigate to="/cn/products" replace />} />
      <Route path="/products/foils" element={<Navigate to="/cn/products/foils" replace />} />
      <Route path="/products/category/:id" element={<RedirectToCn buildPath={(params) => `/cn/products/category/${params.id}`} />} />
      <Route path="/products/item/:id" element={<RedirectToCn buildPath={(params) => `/cn/products/item/${params.id}`} />} />
      <Route path="/culture" element={<Navigate to="/cn/culture" replace />} />
      <Route path="/quote" element={<Navigate to="/cn/quote" replace />} />
      <Route path="/tour" element={<Navigate to="/cn/tour" replace />} />
      <Route path="/blog" element={<Navigate to="/cn/blog" replace />} />
      <Route path="/blog/:slug" element={<RedirectToCn buildPath={(params) => `/cn/blog/${params.slug}`} />} />
      <Route path="/guides" element={<Navigate to="/cn/guides" replace />} />
      <Route path="/guides/:slug" element={<RedirectToCn buildPath={(params) => `/cn/guides/${params.slug}`} />} />
      <Route path="/privacy" element={<Navigate to="/cn/privacy" replace />} />
      <Route path="/terms" element={<Navigate to="/cn/terms" replace />} />
      <Route path="/seo-geo-sop" element={<Navigate to="/cn/seo-geo-sop" replace />} />

      {/* All routes with language prefix - LanguageProvider reads lang from URL params */}
      <Route path="/:lang" element={<LanguageLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="solutions/:id" element={<main><SolutionDetail /></main>} />
        <Route path="products" element={<main><ProductCatalog /></main>} />
        <Route path="products/foils" element={<main><ProductCatalog /></main>} />
        <Route path="products/category/:id" element={<main><ProductCategory /></main>} />
        <Route path="products/item/:id" element={<main><ProductItem /></main>} />
        <Route path="culture" element={<main><Culture /></main>} />
        <Route path="quote" element={<main><Quote /></main>} />
        <Route path="tour" element={<main><FactoryTour /></main>} />
        <Route path="blog" element={<BlogCatalog />} />
        <Route path="blog/:slug" element={<BlogItem />} />
        <Route path="guides" element={<GeoGuideCatalog />} />
        <Route path="guides/:slug" element={<GuideRoute />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="seo-geo-sop" element={<SeoGeoSop />} />
      </Route>
    </Routes>
  );
};

const App: React.FC = () => {
  React.useEffect(() => {
    document.addEventListener('click', trackContact, true);
    return () => document.removeEventListener('click', trackContact, true);
  }, []);
  return (
    <Router>
      <Suspense fallback={snapshot?.isConnected ? null : <PageLoader />}>
        <RouteReady />
        <AppRoutes />
      </Suspense>
    </Router>
  );
};

export default App;
