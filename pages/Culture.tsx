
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
        title={lang === 'cn' ? '品特团队与企业文化：质量培训和员工活动 | PINTE' : 'Team Life and Quality Training at PINTE'}
        description={lang === 'cn'
          ? '了解品特团队在东莞工厂的日常工作与交流，从质量管理培训、团队协作到员工活动，认识烫金膜生产背后的人。'
          : 'Meet the people behind PINTE foil production in Dongguan through quality management workshops, team activities and company events.'}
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
