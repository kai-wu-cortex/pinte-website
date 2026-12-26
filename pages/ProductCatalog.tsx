
'use client';

import React from 'react';
import { FOIL_CATALOG } from '../data/foil_data';
import ProductShowcase from '../components/ProductShowcase';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate, useLocation } from 'react-router-dom';
import SEOMeta from '../components/SEOMeta';

const ProductCatalog: React.FC = () => {
  const { content, ui, lang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Default to range view if URL is /products/foils (handle both /foils and /foils/ with trailing slash)
  const isFoilsRoute = location.pathname.includes('/products/foils');
  // SEO config based on route
  const seo = isFoilsRoute ? (
    lang === 'cn'
      ? {
          title: '烫金膜电子色卡：PK、PC、PL、PY 色号与光泽 | 品特',
          description: '按系列、色号、亮面或哑面筛选烫金膜。选定颜色后请索取实物色样，在实际纸张、塑胶或皮革表面试烫确认。',
          keywords: ['烫金颜色', '色卡', '烫金箔颜色', '烫金箔色卡', '颜色选择', '系列筛选', '光泽度筛选', 'PINTE全部颜色', '烫金箔颜色样本', '东莞烫金箔颜色', '定制烫金箔颜色', '东南亚烫金箔供应商'],
        }
      : {
          title: 'Hot Stamping Foil Color Chart: PK, PC, PL & PY | PINTE',
          description: 'Look up a foil code, compare gloss and matte swatches by series and shortlist colours. Confirm the final shade on a physical sample of the finished stock.',
          keywords: ['foil color range', 'foil color swatches', 'hot stamping foil colors', 'filter by series', 'filter by finish', 'complete foil catalog', 'PINTE foil colors', 'hot stamping foil color selection', 'Dongguan China foil manufacturer', 'custom foil colors'],
        }
  ) : (
    lang === 'cn'
      ? {
          title: '烫金膜与冷烫膜产品目录：按底材和工艺选型 | 品特',
          description: '纸盒和皮革看 PK 系列，塑胶瓶盖看 PC，深色卡纸烫白色可对照 PL 与 PY。使用 UV 胶或数码设备的工单，另查 PC-Cold 冷烫膜。',
          keywords: ['产品目录', '烫金箔', 'PK系列', 'PC系列', 'PLPY颜料箔', '包装烫金', '皮革烫金', '塑胶烫金', 'PK粗面烫金箔规格', 'PC塑胶烫金箔定制', 'PLPY颜料箔厂家', '包装印刷专用烫金箔', '皮革烫金膜批发', '塑胶制品烫金箔', '数码烫金用颜料箔', '品特PINTE烫金箔产品目录', '东莞烫金箔全系列产品', '东南亚适用烫金箔型号'],
        }
      : {
          title: 'Hot Stamping Foil & Cold Foil Catalog by Substrate | PINTE',
          description: 'Compare PK for textured paper and leather, PC for plastic caps, PL/PY pigment foils and PC-Cold for digital or screen transfer. Choose a grade for sampling.',
          keywords: ['product catalog', 'hot stamping foil', 'PK series', 'PC series', 'pigment foil', 'packaging', 'leather', 'plastic', 'PK series hot stamping foil for rough surfaces', 'PC series foil for plastic applications', 'PL/PY pigment foil for digital printing', 'hot stamping foil for leather packaging', 'PINTE hot stamping foil full catalog', 'custom hot stamping foil for Southeast Asia markets'],
        }
  );

  return (
    <div className="pt-20"> {/* Add padding for fixed header */}
      <SEOMeta
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        image={isFoilsRoute ? FOIL_CATALOG[0]?.image : content.CATALOG_DATA.PK[0]?.image}
        type="website"
        locale={lang === 'cn' ? 'zh_CN' : 'en_US'}
        canonicalUrl={isFoilsRoute ? `/${lang}/products/foils` : `/${lang}/products`}
      />
      <ProductShowcase
        onBack={() => navigate(`/${lang}`)}
        products={content.PRODUCT_DATA}
        catalog={content.CATALOG_DATA}
        ui={ui.products}
        defaultViewMode={isFoilsRoute ? 'range' : 'categories'}
      />
    </div>
  );
};

export default ProductCatalog;
