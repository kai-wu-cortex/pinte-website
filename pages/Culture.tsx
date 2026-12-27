
import React from 'react';
import CompanyCulture from '../components/CompanyCulture';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import SEOMeta from '../components/SEOMeta';

const Culture: React.FC = () => {
  const { content, ui, lang } = useLanguage();
  const navigate = useNavigate();

  return (
    <>
      <SEOMeta
        title={lang === 'cn' ? '走进东莞品特烫金膜团队｜质量培训与研发交流' : 'Meet the PINTE Foil Team | Dongguan Factory Life'}
        description={lang === 'cn'
          ? '从质量管理周、研发团队的材料交流到周年庆，看看品特东莞工厂的日常，认识参与烫金膜生产的同事。'
          : 'Meet the people who make PINTE hot stamping foil in Dongguan. See photos from Quality Management Week, materials discussions and the company anniversary.'}
        type="website"
        locale={lang === 'cn' ? 'zh_CN' : 'en_US'}
        canonicalUrl={`/${lang}/culture`}
      />
      <div className="pt-20">
        <CompanyCulture
          onBack={() => navigate(-1)}
          posts={content.CULTURE_POSTS}
          ui={ui.about}
        />
      </div>
    </>
  );
};

export default Culture;
