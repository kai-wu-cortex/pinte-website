import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { getGeneratedGuide, getPublishedGuideSummaries, loadGeneratedGuide } from '../data/guideContent';
import type { GuideLang } from '../data/geoGuides';
import GeoGuide from './GeoGuide';
import LongFormGuide from './LongFormGuide';

// A suspended first render can discard useMemo before the route is mounted.
const articles = new Map<string, React.LazyExoticComponent<React.FC>>();

function articleComponent(slug: string, lang: GuideLang) {
  const key = lang + '/' + slug;
  let Article = articles.get(key);
  if (!Article) {
    Article = React.lazy<React.FC>(async () => {
      const { default: guide } = await loadGeneratedGuide(slug, lang);
      return { default: () => <LongFormGuide guide={guide} lang={lang} summaries={getPublishedGuideSummaries(lang)} /> };
    });
    articles.set(key, Article);
  }
  return Article;
}

const GuideRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const englishGeneratedGuide = lang === 'vi' ? getGeneratedGuide(slug, 'en') : undefined;
  const generatedLang: GuideLang | undefined = lang === 'en' || lang === 'cn' ? lang : undefined;
  const generatedGuide = generatedLang ? getGeneratedGuide(slug, generatedLang) : undefined;

  const Article = generatedGuide && generatedLang ? articleComponent(generatedGuide.slug, generatedLang) : null;

  if (englishGeneratedGuide) {
    return <Navigate replace to={`/en/guides/${englishGeneratedGuide.slug}/`} />;
  }

  return Article ? <Article /> : <GeoGuide />;
};

export default GuideRoute;
