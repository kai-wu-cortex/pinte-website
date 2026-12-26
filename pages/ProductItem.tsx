
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ItemDetailView from '../components/ItemDetailView';
import { useLanguage } from '../contexts/LanguageContext';
import SEOMeta from '../components/SEOMeta';
import { findCatalogItem, mergeProductSeoProfile } from '../data/productSeoProfiles';

const ProductItem: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { content, ui, lang } = useLanguage();
  const selection = id && findCatalogItem(content.CATALOG_DATA, id);
  const cn = lang === 'cn';

  if (!selection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">{cn ? '未找到该产品' : 'Product Not Found'}</h2>
          <Link to={`/${lang}/products/`} className="mt-4 text-pinte-blue underline">{ui.products.backToList}</Link>
        </div>
      </div>
    );
  }

  const { item, seriesId } = selection;
  const enrichedItem = mergeProductSeoProfile(item, cn ? 'cn' : 'en');
  const description = enrichedItem.description;
  const selectedSeries = content.PRODUCT_DATA[seriesId];
  const canonicalUrl = `/${lang}/products/item/${enrichedItem.id}`;
  const keywords = [
    enrichedItem.name,
    enrichedItem.subtitle,
    ...(enrichedItem.tags || []),
    ...(enrichedItem.compatibleSubstrates || []),
    ...(enrichedItem.colors || []),
    selectedSeries.name,
    'PINTE',
    'Dongguan China',
  ].filter(Boolean) as string[];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: enrichedItem.name,
    description,
    image: enrichedItem.image,
    brand: {
      '@type': 'Brand',
      name: 'PINTE',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'PINTE 品特',
      legalName: 'Dongguan Best Craftwork Products Co., Ltd.',
      url: 'https://www.pintecl.com',
      logo: 'https://www.pintecl.com/logo.svg',
    },
    category: selectedSeries.name,
    material: enrichedItem.compatibleSubstrates?.join(', ') || enrichedItem.tags?.join(', '),
    url: `https://www.pintecl.com${canonicalUrl}/`,
    additionalProperty: [
      ...[...(enrichedItem.params || []), ...(enrichedItem.technicalParameters || [])].map(({ label, value }) => ({
        '@type': 'PropertyValue', name: label, value,
      })),
      ...[
        [cn ? '适用底材' : 'Compatible substrates', enrichedItem.compatibleSubstrates],
        [cn ? '颜色与效果' : 'Colors and effects', enrichedItem.colors],
        [cn ? '适用工艺' : 'Supported processes', enrichedItem.processes],
        [cn ? '质量测试' : 'Quality tests', enrichedItem.qualityTests],
        [cn ? '应用场景' : 'Typical applications', enrichedItem.applications],
        [cn ? '样品政策' : 'Sample policy', enrichedItem.samplePolicy],
        ['MOQ', enrichedItem.moq],
        [cn ? '定制周期' : 'Custom lead time', enrichedItem.customizationLeadTime],
      ].filter(([, value]) => value?.length).map(([name, value]) => ({
        '@type': 'PropertyValue', name, value: Array.isArray(value) ? value.join(cn ? '、' : ', ') : value,
      })),
    ],
    sku: enrichedItem.id,
  };
  const faqSchema = enrichedItem.faqs?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: enrichedItem.faqs.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  } : null;
  return (
    <>
      <SEOMeta
        title={`${enrichedItem.name} | ${cn ? '品特' : 'PINTE'}`}
        description={description}
        keywords={keywords}
        image={enrichedItem.image}
        url={canonicalUrl}
        locale={lang === 'cn' ? 'zh_CN' : 'en_US'}
        canonicalUrl={canonicalUrl}
      />
      <script type="application/ld+json">
        {JSON.stringify(productSchema)}
      </script>
      {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      <ItemDetailView
        item={enrichedItem}
        backTo={`/${lang}/products/category/${seriesId}/`}
        lang={cn ? 'cn' : 'en'}
        ui={ui}
      />
    </>
  );
};

export default ProductItem;
