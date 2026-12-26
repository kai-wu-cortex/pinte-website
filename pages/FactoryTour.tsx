
import React, { Suspense } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { contactPages } from '../data/contactPages';
import SEOMeta from '../components/SEOMeta';

// Lazy load heavy 3D component
const FactoryTour360 = React.lazy(() => import('../components/FactoryTour360'));

const FactoryTour: React.FC = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();

  return (
    <>
      <SEOMeta
        {...contactPages.tour[lang === 'cn' ? 'cn' : 'en']}
        type="website"
        locale={lang === 'cn' ? 'zh_CN' : 'en_US'}
        canonicalUrl={`/${lang}/tour`}
      />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-pinte-blue/20 border-t-pinte-blue rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-neutral-600">Loading 360° Factory Tour...</p>
          </div>
        </div>
      }>
        <FactoryTour360 onClose={() => navigate(`/${lang}`)} />
      </Suspense>
    </>
  );
};

export default FactoryTour;
