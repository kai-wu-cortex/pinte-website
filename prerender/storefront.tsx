import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Routes, Route } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server';
import { DomUtils, parseDocument } from 'htmlparser2';
import { LanguageProvider } from '../contexts/LanguageContext';
import Home from '../pages/Home';
import About from '../pages/About';
import Culture from '../pages/Culture';
import PinteFoils from '../pages/PinteFoils';
import GeoGuide from '../pages/GeoGuide';
import GeoGuideCatalog from '../pages/GeoGuideCatalog';
import LongFormGuide from '../pages/LongFormGuide';
import publishedGuides from '../data/generatedGuides';
import type { GeneratedGuideRecord } from '../data/guideContent';
import BlogItem from '../pages/BlogItem';
import type { BlogArticle } from '../services/notionBlog';
import ProductItem from '../pages/ProductItem';
import ProductCatalog from '../pages/ProductCatalog';
import ProductCategory from '../pages/ProductCategory';
import SolutionDetail from '../pages/SolutionDetail';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import type { Lang } from './i18n';

// Render the same catalog components as the browser. React hoists document
// metadata; extract it here so the static shell has only one set of head tags.
export function renderStorefront(route: string, lang: Lang, blog?: { article: BlogArticle; html: string }) {
  const path = '/' + lang + '/' + route;
  const guide: GeneratedGuideRecord | undefined = route.startsWith('guides/')
    ? publishedGuides.find(row => row.lang === lang && row.slug === route.slice('guides/'.length))
    : undefined;
  const markup = renderToStaticMarkup(
    <StaticRouter location={path.replace(/\/?$/, '/')}>
      <Routes>
        <Route path="/:lang/pintefoils" element={<PinteFoils />} />
        <Route path="/:lang/*" element={<LanguageProvider>
          <NavBar />
          <Routes>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="culture" element={<main><Culture /></main>} />
            <Route path="products/foils" element={<main><ProductCatalog /></main>} />
            <Route path="guides" element={<GeoGuideCatalog summaries={publishedGuides} />} />
            <Route path="guides/:slug" element={guide
              ? <LongFormGuide guide={guide} lang={lang} summaries={publishedGuides} />
              : <GeoGuide />} />
            {blog && <Route path="blog/:slug" element={<BlogItem initialArticle={blog.article} staticBody={blog.html} />} />}
            <Route path="products" element={<main><ProductCatalog /></main>} />
            <Route path="products/item/:id" element={<main><ProductItem /></main>} />
            <Route path="products/category/:id" element={<main><ProductCategory /></main>} />
            <Route path="solutions/:id" element={<main><SolutionDetail /></main>} />
          </Routes>
          <Footer />
        </LanguageProvider>} />
      </Routes>
    </StaticRouter>
  );
  const doc = parseDocument(markup);
  const elements = DomUtils.findAll(() => true, doc.children);
  const main = elements.find(el => el.name === 'main');
  if (!main) throw new Error('Missing storefront page ' + path);
  main.attribs['data-route'] = path;
  const meta = (key: string) => elements.find(el =>
    el.name === 'meta' && (el.attribs.name || el.attribs.property) === key)?.attribs.content || '';
  const title = meta('og:title');
  const description = meta('description');
  const image = meta('og:image');
  const jsonLd: Record<string, unknown>[] = [];
  for (const el of elements) {
    if (el.name === 'script' && el.attribs.type === 'application/ld+json') {
      jsonLd.push(JSON.parse(DomUtils.textContent(el)));
      DomUtils.removeElement(el);
    }
    if (['title', 'meta', 'link'].includes(el.name)) DomUtils.removeElement(el);
  }
  const keywords = meta('keywords').split(',').map(word => word.trim()).filter(Boolean);
  const publishedTime = meta('article:published_time') || undefined;
  return { title, description, image, keywords, publishedTime, jsonLd, html: DomUtils.getOuterHTML(doc, { encodeEntities: 'utf8' }) };
}
