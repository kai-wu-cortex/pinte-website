import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ClipboardCheck, HelpCircle, Layers, Wrench } from 'lucide-react';
import SEOMeta, { generateBreadcrumbSchema } from '../components/SEOMeta';
import { getGeoGuide, guideCustomerText, type GuideLang } from '../data/geoGuides';
import { useLanguage } from '../contexts/LanguageContext';
import { resolveGuideImageAsset, resolveGuideInlineImageAssets } from '../data/guideImages';

const SITE_URL = 'https://www.pintecl.com';

const asGuideLang = (lang: string): GuideLang => (lang === 'cn' ? 'cn' : 'en');

const faqSchema = (guide: NonNullable<ReturnType<typeof getGeoGuide>>, lang: GuideLang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: guide.faqs.map((faq) => ({
    '@type': 'Question',
    name: guideCustomerText(faq.question[lang], lang),
    acceptedAnswer: {
      '@type': 'Answer',
      text: guideCustomerText(faq.answer[lang], lang),
    },
  })),
});

const guideSection = (lang: GuideLang) => lang === 'cn' ? '烫印选型与试机指南' : 'Foil selection and press trials';

const articleSchema = (guide: NonNullable<ReturnType<typeof getGeoGuide>>, lang: GuideLang) => {
  const image = resolveGuideImageAsset(guide.slug);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guideCustomerText(guide.title[lang], lang),
    description: guideCustomerText(guide.search?.[lang].description ?? guide.metaDescription[lang], lang),
    author: {
      '@type': 'Organization',
      name: 'PINTE',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'PINTE 品特',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.svg`,
      },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/${lang}/guides/${guide.slug}/` },
    datePublished: guide.datePublished ?? '2026-06-26',
    dateModified: guide.dateModified ?? guide.datePublished ?? '2026-06-26',
    articleSection: guideSection(lang),
    citation: guide.sourceReferences?.map(source => source.url),
    ...(guide.worksheet && {
      hasPart: [{
        '@type': 'DigitalDocument',
        url: `${SITE_URL}/resources/${guide.worksheet}-trial-${lang}.pdf`,
        encodingFormat: 'application/pdf',
        inLanguage: lang === 'cn' ? 'zh-CN' : 'en',
      }, {
        '@type': 'SpreadsheetDigitalDocument',
        url: `${SITE_URL}/resources/foil-cost-trial-${lang}.xlsx`,
        encodingFormat: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        inLanguage: lang === 'cn' ? 'zh-CN' : 'en',
      }],
    }),
    keywords: [guide.primaryKeyword[lang], ...guide.secondaryKeywords[lang]]
      .map((keyword) => guideCustomerText(keyword, lang))
      .join(', '),
    inLanguage: lang === 'cn' ? 'zh-CN' : 'en',
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${image.src}`,
      width: image.width,
      height: image.height,
      caption: image.caption[lang],
    },
  };
};

const GeoGuide: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { lang: currentLang, content } = useLanguage();
  const lang = asGuideLang(currentLang);
  const guide = getGeoGuide(slug);
  const text = (value: string) => guideCustomerText(value, lang);

  if (!guide) {
    return (
      <main className="min-h-screen pt-32 pb-20 bg-neutral-50">
        <div className="max-w-[920px] mx-auto px-6 text-center">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">
            {lang === 'cn' ? '指南不存在' : 'Guide Not Found'}
          </h1>
          <button onClick={() => navigate(`/${lang}/products`)} className="text-pinte-blue font-semibold">
            {lang === 'cn' ? '返回产品中心' : 'Back to Products'}
          </button>
        </div>
      </main>
    );
  }

  const related = guide.relatedRoutes.flatMap(route => {
    const [area, type, id] = route.split('/');
    if (area === 'quote') return [];
    let label: string | undefined;
    if (area === 'guides') label = getGeoGuide(type)?.title[lang];
    if (area === 'solutions') label = content.SOLUTIONS_DATA[type]?.title;
    if (type === 'category') label = Object.values(content.PRODUCT_DATA).find(p => p.id === id)?.name;
    if (type === 'item') label = Object.values(content.CATALOG_DATA).flat().find(p => p.id === id)?.name;
    return label ? [{ route, label: text(label) }] : [];
  });
  const canonicalUrl = `/${lang}/guides/${guide.slug}`;
  const keywords = [guide.primaryKeyword[lang], ...guide.secondaryKeywords[lang], 'PINTE', 'hot stamping foil'].map(text);
  const guideImage = resolveGuideImageAsset(guide.slug);
  const inlineImages = resolveGuideInlineImageAssets(guide.slug);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: lang === 'cn' ? '首页' : 'Home', url: `${SITE_URL}/${lang}/` },
    { name: lang === 'cn' ? '采购指南' : 'Procurement Guides', url: `${SITE_URL}/${lang}/guides/` },
    { name: text(guide.title[lang]), url: `${SITE_URL}${canonicalUrl}/` },
  ]);

  return (
    <>
      <SEOMeta
        title={`${text(guide.search?.[lang].title ?? guide.title[lang])} | PINTE`}
        description={text(guide.search?.[lang].description ?? guide.metaDescription[lang])}
        keywords={keywords}
        type="article"
        publishedTime={guide.datePublished ?? '2026-06-26'}
        author="PINTE"
        section={guideSection(lang)}
        tags={keywords}
        image={guideImage.src}
        locale={lang === 'cn' ? 'zh_CN' : 'en_US'}
        canonicalUrl={canonicalUrl}
      />
      <script type="application/ld+json">{JSON.stringify(articleSchema(guide, lang))}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema(guide, lang))}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>

      <main className="bg-neutral-50 pt-24 pb-20">
        <article className="max-w-[1120px] mx-auto px-6">
          <Link
            to={`/${lang}/guides/`}
            className="inline-flex items-center gap-2 text-neutral-600 hover:text-pinte-blue font-semibold mb-8"
          >
            <ArrowLeft size={18} />
            {lang === 'cn' ? '返回指南' : 'All guides'}
          </Link>

          <section className="bg-white border border-neutral-100 rounded-3xl p-8 md:p-12 shadow-sm mb-8">
            <p className="text-sm font-bold tracking-wide uppercase text-pinte-blue mb-4">
              {text(guide.primaryKeyword[lang])}
            </p>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-neutral-950 leading-tight mb-6">
              {text(guide.title[lang])}
            </h1>
            <p className="text-lg text-neutral-700 leading-relaxed max-w-4xl">
              {text(guide.answer[lang])}
            </p>
            <p className="mt-6 text-sm text-neutral-500">
              {lang === 'cn' ? '目标读者：' : 'Audience: '}
              {text(guide.audience[lang])}
              {guide.worksheet && (
                <>
                <a className="block mt-3 font-semibold text-pinte-blue underline" href={`/resources/${guide.worksheet}-trial-${lang}.pdf`} download>
                  {lang === 'cn' ? '下载试机记录表（A4 PDF）' : 'Download the press trial sheet (A4 PDF)'}
                </a>
                <a className="block mt-3 font-semibold text-pinte-blue underline" href={`/resources/foil-cost-trial-${lang}.xlsx`} download>
                  {lang === 'cn' ? '每千件合格品成本与试机不良率计算表（Excel）' : 'Cost per 1,000 accepted units and trial defect rates (Excel)'}
                </a>
                </>
              )}
            </p>
          </section>

          <figure className="bg-white border border-neutral-100 rounded-3xl p-4 md:p-5 shadow-sm mb-8">
            <img
              src={guideImage.src}
              alt={guideImage.alt[lang]}
              width={guideImage.width}
              height={guideImage.height}
              loading="eager"
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 px-1 text-sm text-neutral-500">
              {guideImage.caption[lang]}
            </figcaption>
          </figure>

          {!guide.worksheet && !guide.buyerQuestions && <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">
              {lang === 'cn' ? '深度判断框架' : 'Deep evaluation framework'}
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-neutral-50 p-5">
                <h3 className="font-bold text-neutral-950 mb-2">{lang === 'cn' ? '订单边界' : 'Job boundary'}</h3>
                <p className="text-neutral-600 leading-relaxed">
                  {lang === 'cn'
                    ? '先确认底材、表面处理、烫印工艺和图稿难度，避免把不同问题混在同一次判断里。'
                    : 'Confirm substrate, surface treatment, stamping process, and artwork difficulty before mixing multiple issues in one decision.'}
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 p-5">
                <h3 className="font-bold text-neutral-950 mb-2">{lang === 'cn' ? '验证动作' : 'Validation action'}</h3>
                <p className="text-neutral-600 leading-relaxed">
                  {lang === 'cn'
                    ? '用真实承印物、机台、速度和量产图稿测试转移完整度、边缘清晰度、附着和耐磨表现。'
                    : 'Test transfer completeness, edge definition, adhesion, and rub resistance on the actual material, press, speed, and production artwork.'}
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 p-5">
                <h3 className="font-bold text-neutral-950 mb-2">{lang === 'cn' ? '采购结论' : 'Buying decision'}</h3>
                <p className="text-neutral-600 leading-relaxed">
                  {lang === 'cn'
                    ? '只有打样记录、确认样和复购批次要求一致时，才适合锁定型号、宽幅和量产参数。'
                    : 'Lock foil grade, width, and production settings only when sample records, approval samples, and repeat-order requirements align.'}
                </p>
              </div>
            </div>
          </section>}

          <section className="bg-white border border-neutral-100 rounded-3xl p-5 md:p-6 shadow-sm mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-5">
              {lang === 'cn' ? '图示检查点' : 'Visual checks'}
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {inlineImages.map((image) => (
                <figure key={image.src} className="rounded-2xl bg-neutral-50 p-3">
                  <img
                    src={image.src}
                    alt={image.alt[lang]}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full rounded-xl object-cover"
                  />
                  <figcaption className="mt-3 px-1 text-sm leading-relaxed text-neutral-600">
                    {image.caption[lang]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="grid md:grid-cols-3 gap-5 mb-8">
            {guide.factors.map((factor) => (
              <div key={factor.label.en} className="bg-white rounded-2xl border border-neutral-100 p-6">
                <Layers size={22} className="text-pinte-blue mb-4" />
                <h2 className="text-lg font-bold text-neutral-950 mb-3">{text(factor.label[lang])}</h2>
                <p className="text-neutral-600 leading-relaxed">{text(factor.guidance[lang])}</p>
              </div>
            ))}
          </section>

          {guide.articleSections && (
            <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-10 mb-8">
              <div className="space-y-10">
                {guide.articleSections.map((section) => (
                  <section key={section.title.en} className="max-w-4xl">
                    <h2 className="text-2xl md:text-3xl font-bold text-neutral-950 mb-4">
                      {text(section.title[lang])}
                    </h2>
                    <div className="space-y-4">
                      {section.body[lang].map((paragraph) => (
                        <p key={paragraph} className="text-neutral-700 leading-relaxed text-base md:text-lg">
                          {text(paragraph)}
                        </p>
                      ))}
                    </div>
                    {section.bullets?.[lang]?.length ? (
                      <ul className="mt-5 grid gap-3">
                        {section.bullets[lang].map((item) => (
                          <li key={item} className="flex gap-3 text-neutral-700">
                            <CheckCircle2 size={18} className="text-green-600 mt-1 shrink-0" />
                            <span>{text(item)}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>
            </section>
          )}

          {guide.processNotes && (
            <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
              <h2 className="text-2xl font-bold text-neutral-950 mb-5">
                {lang === 'cn' ? '核心采购判断' : 'Core Procurement Notes'}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {guide.processNotes.map((note) => (
                  <div key={note.title.en} className="rounded-2xl bg-neutral-50 p-5">
                    <h3 className="font-bold text-neutral-950 mb-2">{text(note.title[lang])}</h3>
                    <p className="text-neutral-600 leading-relaxed">{text(note.body[lang])}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {guide.selectionTable && (
            <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
              <h2 className="text-2xl font-bold text-neutral-950 mb-3">
                {lang === 'cn' ? '采购选型因素对比表' : 'Selection Factors Comparison Table'}
              </h2>
              <p className="text-neutral-600 mb-5">
                {lang === 'cn'
                  ? '下单前需要同时确认底材、表面处理、图案、设备、版材、耐性和卷料规格。'
                  : 'Before ordering, confirm substrate, surface treatment, artwork, machine, die, durability, and roll specifications together.'}
              </p>
              <div className="overflow-x-auto">
                <table className="min-w-[980px] w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 text-neutral-500">
                      <th className="py-3 pr-4">{lang === 'cn' ? '选型因素' : 'Selection factor'}</th>
                      <th className="py-3 pr-4">{lang === 'cn' ? '采购前确认' : 'Confirm before buying'}</th>
                      <th className="py-3 pr-4">{lang === 'cn' ? '为什么重要' : 'Why it matters'}</th>
                      <th className="py-3">{lang === 'cn' ? '询问供应商' : 'Ask your supplier'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guide.selectionTable.map((row) => (
                      <tr key={row.factor.en} className="border-b border-neutral-100 align-top">
                        <td className="py-4 pr-4 font-semibold text-neutral-900">{text(row.factor[lang])}</td>
                        <td className="py-4 pr-4 text-neutral-600">{text(row.confirm[lang])}</td>
                        <td className="py-4 pr-4 text-neutral-600">{text(row.why[lang])}</td>
                        <td className="py-4 text-neutral-700">{text(row.ask[lang])}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {guide.buyerQuestions && (
            <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
              <h2 className="text-2xl font-bold text-neutral-950 mb-3">
                {lang === 'cn' ? '按应用场景查找采购问答' : 'Buying questions by application'}
              </h2>
              <div className="overflow-x-auto">
                <table className="min-w-[720px] w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 text-neutral-500">
                      <th className="py-3 pr-4">#</th>
                      <th className="py-3 pr-4">{lang === 'cn' ? '用途场景' : 'Application'}</th>
                      <th className="py-3 pr-4">{lang === 'cn' ? '采购问题与顾虑' : 'Question and risk'}</th>
                      <th className="py-3">{lang === 'cn' ? '如何选择与验收' : 'What to check'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guide.buyerQuestions.map((row, index) => (
                      <tr key={row.question.en} id={`question-${index + 1}`} className="border-b border-neutral-100 align-top">
                        <td className="py-4 pr-4 font-bold text-neutral-500">{index + 1}</td>
                        <td className="py-4 pr-4 font-semibold text-neutral-900">{text(row.scenario[lang])}</td>
                        <th scope="row" className="py-4 pr-4 text-neutral-900">
                          {text(row.question[lang])}
                          <span className="block mt-1 font-normal text-neutral-600">{text(row.concern[lang])}</span>
                        </th>
                        <td className="w-1/2 py-4 text-neutral-700">{text(row.answer[lang])}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-5">
              {lang === 'cn' ? '底材适配表' : 'Substrate Fit Table'}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 text-sm text-neutral-500">
                    <th className="py-3 pr-4">{lang === 'cn' ? '底材' : 'Substrate'}</th>
                    <th className="py-3 pr-4">{lang === 'cn' ? '推荐系列' : 'Recommended foil'}</th>
                    <th className="py-3">{lang === 'cn' ? '选型备注' : 'Selection note'}</th>
                  </tr>
                </thead>
                <tbody>
                  {guide.substrateFit.map((row) => (
                    <tr key={row.substrate.en} className="border-b border-neutral-100">
                      <td className="py-4 pr-4 font-semibold text-neutral-900">{text(row.substrate[lang])}</td>
                      <td className="py-4 pr-4 text-pinte-blue font-semibold">
                        {row.recommendedFoil.product
                          ? <Link to={`/${lang}/products/${row.recommendedFoil.product}/`}>{text(row.recommendedFoil[lang])}</Link>
                          : text(row.recommendedFoil[lang])}
                      </td>
                      <td className="py-4 text-neutral-600">{text(row.note[lang])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-5 flex items-center gap-2">
              <Wrench size={24} className="text-pinte-blue" />
              {lang === 'cn' ? '常见问题与解决方向' : 'Common Problems and Fixes'}
            </h2>
            <div className="grid gap-4">
              {guide.troubleshooting.map((row) => (
                <div key={row.issue.en} className="rounded-2xl bg-neutral-50 p-5">
                  <h3 className="font-bold text-neutral-950 mb-2">{text(row.issue[lang])}</h3>
                  <p className="text-sm text-neutral-500 mb-2">
                    {lang === 'cn' ? '可能原因：' : 'Likely cause: '}
                    {text(row.likelyCause[lang])}
                  </p>
                  <p className="text-neutral-700">
                    {lang === 'cn' ? '处理方向：' : 'Action: '}
                    {text(row.action[lang])}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-5 flex items-center gap-2">
              <ClipboardCheck size={24} className="text-pinte-blue" />
              {lang === 'cn' ? '采购前打样测试清单' : 'Sampling Checklist Before Bulk Purchase'}
            </h2>
            <ul className="grid md:grid-cols-2 gap-3">
              {guide.samplingChecklist[lang].map((item) => (
                <li key={item} className="flex gap-3 text-neutral-700">
                  <CheckCircle2 size={18} className="text-green-600 mt-0.5 shrink-0" />
                  <span>{text(item)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-5 flex items-center gap-2">
              <HelpCircle size={24} className="text-pinte-blue" />
              FAQ
            </h2>
            <div className="space-y-4">
              {guide.faqs.map((faq) => (
                <details key={faq.question.en} className="group rounded-2xl bg-neutral-50 p-5">
                  <summary className="cursor-pointer list-none font-bold text-neutral-950">
                    {text(faq.question[lang])}
                  </summary>
                  <p className="mt-3 text-neutral-700 leading-relaxed">{text(faq.answer[lang])}</p>
                </details>
              ))}
            </div>
          </section>

          {guide.sourceReferences && (
            <section className="bg-white border border-neutral-100 rounded-3xl p-6 md:p-8 mb-8">
              <h2 className="text-2xl font-bold text-neutral-950 mb-5">
                {lang === 'cn' ? '参考资料' : 'Technical References'}
              </h2>
              <div className="grid md:grid-cols-2 gap-3">
                {guide.sourceReferences.map((source) => (
                  <a
                    key={source.label}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl bg-neutral-50 p-4 text-neutral-700 hover:text-pinte-blue transition-colors"
                  >
                    <span className="font-bold text-neutral-950">{source.label}. </span>
                    {text(lang === 'cn' && source.titleCn ? source.titleCn : source.title)}
                  </a>
                ))}
              </div>
            </section>
          )}

          <section className="bg-pinte-blue text-white rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-4">
              {lang === 'cn' ? '需要按底材推荐型号？' : 'Need a substrate-based foil recommendation?'}
            </h2>
            <p className="text-white/85 mb-6 max-w-3xl">
              {lang === 'cn'
                ? '发送底材样品、烫印图稿和测试标准，PINTE 可提供色卡、样卷、分切规格和按底材推荐型号服务。'
                : 'Send your substrate, artwork, and testing standard. PINTE can provide color cards, sample rolls, slitting options, and substrate-based model recommendations.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to={`/${lang}/quote/`} className="bg-white text-pinte-blue px-6 py-3 rounded-full font-bold">
                {lang === 'cn' ? '申请样品 / 报价' : 'Request Sample / Quote'}
              </Link>
              {related.slice(0, 2).map((item) => (
                <Link key={item.route} to={`/${lang}/${item.route}/`} className="border border-white/30 px-6 py-3 rounded-full font-semibold text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
    </>
  );
};

export default GeoGuide;
