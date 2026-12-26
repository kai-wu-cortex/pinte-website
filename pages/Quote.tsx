
import React from 'react';
import QuoteRequest from '../components/QuoteRequest';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { contactPages } from '../data/contactPages';
import SEOMeta from '../components/SEOMeta';

const Quote: React.FC = () => {
  const { ui, lang } = useLanguage();
  const navigate = useNavigate();

  return (
    <>
      <SEOMeta
        {...contactPages.quote[lang === 'cn' ? 'cn' : 'en']}
        type="website"
        locale={lang === 'cn' ? 'zh_CN' : 'en_US'}
        canonicalUrl={`/${lang}/quote`}
      />
      <div className="pt-20">
        <QuoteRequest onBack={() => navigate(-1)} ui={ui.quote} />
      </div>
    </>
  );
};

export default Quote;
