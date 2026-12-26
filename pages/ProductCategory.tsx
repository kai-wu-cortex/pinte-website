'use client';

import React, { useState } from 'react';
import { photoProps } from '../services/productImages';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ProductId } from '../types';
import { ArrowLeft, Layers, Thermometer, CheckCircle2, Star, Box, Palette, HelpCircle, ChevronRight } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import QuoteRequest from '../components/QuoteRequest';

const ProductCategory: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { content, ui, lang } = useLanguage();
  const navigate = useNavigate();
  const [detailTab, setDetailTab] = useState<'overview' | 'specs' | 'apps' | 'faq'>('overview');
  const [showQuote, setShowQuote] = useState(false);

  // Validate ID and get product
  const product = content.PRODUCT_DATA[id as ProductId];

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Product Category Not Found</h2>
          <button onClick={() => navigate(`/${lang}/products/`)} className="mt-4 text-pinte-blue underline">Back to Catalog</button>
        </div>
      </div>
    );
  }

  if (showQuote) {
     return <QuoteRequest onBack={() => setShowQuote(false)} ui={ui.quote} />;
  }

  // SEO config based on product category id
  const seoConfig: Record<string, {
    cn: { title: string; description: string; keywords: string[] };
    en: { title: string; description: string; keywords: string[] };
  }> = {
    PK: {
      cn: {
        title: 'PK 粗面纸与皮革烫金膜：酒盒、礼盒和皮具标志 | 品特',
        description: '粗纹纸漏烫、暗色印面失光，还是皮革压印边缘不清？对照品特 PK 通用型、强力型、哑光和镭射烫金膜，在实物上检查覆盖与折后附着。',
        keywords: ['PK咖啡底', 'PK系列', '粗面烫金箔', '粗糙表面烫金', '重油墨烫金', '抗氧化烫金箔', '粗纹纸烫金', '压纹皮革烫金', '特种纸烫金', 'PK咖啡底烫金箔厂家', '东莞PK烫金箔', '东南亚粗面烫金箔供应商', '难烫材料专用烫金箔'],
      },
      en: {
        title: 'Hot Stamping Foil for Textured Paper & Leather | PINTE PK',
        description: 'Compare PK foils for textured boxes, coated paper and leather logos. Check fine edges, coverage in the grain and adhesion after folding before ordering.',
        keywords: ['PK brown back foil', 'PK series', 'rough surface foil', 'heavy ink oxidation resistant', 'rough paper stamping', 'embossed leather stamping', 'specialty paper foil', 'PK brown back foil manufacturer', 'Dongguan China', 'rough surface hot stamping foil supplier for Southeast Asia'],
      },
    },
    PC: {
      cn: {
        title: '塑胶烫金膜 PC 系列：ABS、PP、PVC 与化妆品瓶盖 | 品特',
        description: '按塑料树脂、表面处理和烫印方式比较 PC 塑胶烫金膜。提供化妆品瓶盖耐酒精、附着和耐磨打样建议，按实件确认型号、分切和交期。',
        keywords: ['PC系列', 'PC塑胶烫金箔', '塑胶烫金', '化妆品包材烫金', 'ABS烫金箔', 'PS烫金', 'PVC烫金', '亚克力烫金', '耐酒精烫金箔', '塑胶烫金箔厂家', '东莞PC烫金箔', '化妆品包装烫金箔供应', '东南亚塑胶烫金箔'],
      },
      en: {
        title: 'Plastic Hot Stamping Foil for ABS, PP & PVC Caps | PINTE PC',
        description: 'Compare plastic foil grades for caps and moulded parts. Check surface treatment, alcohol wipe and rub tests, then request a roll for a trial on your actual part.',
        keywords: ['PC series', 'plastic hot stamping foil', 'cosmetic packaging foil', 'ABS stamping foil', 'PS stamping', 'PVC stamping', 'acrylic stamping', 'alcohol resistant foil', 'plastic foil manufacturer Dongguan China', 'hot stamping foil for plastic packaging Southeast Asia'],
      },
    },
    PLPY: {
      cn: {
        title: 'PL 亮面与 PY 哑面颜料箔：深色纸盒、吊牌与白色烫印 | 品特',
        description: '对比 PL 亮面、PY 哑面和白色颜料箔在深色纸盒、吊牌、标签上的遮盖力。用实际印刷底色打样，确认细字、色差与摩擦后的表现。',
        keywords: ['PL/PY颜料箔', '颜料烫金箔', '非镀铝烫金箔', '高遮盖力烫金', '色彩纯正烫金箔', '铜版纸颜料箔', '白卡纸烫金', '礼品盒颜料箔', '日期打码颜料箔', '东莞颜料箔生产厂家', '高档包装颜料烫金箔', '东南亚颜料箔供应商'],
      },
      en: {
        title: 'Pigment Hot Stamping Foil for Boxes & Tags | PINTE PL/PY',
        description: 'Compare glossy PL, matte PY and white pigment foil on your printed background. Check opacity, edge definition and rub resistance on the finished box or tag.',
        keywords: ['PL/PY pigment foil', 'pigment hot stamping foil', 'non-aluminized foil', 'high coverage foil', 'pure color foil', 'pigment foil for gift box', 'date coding foil', 'pigment foil manufacturer Dongguan China', 'premium packaging pigment foil supplier'],
      },
    },
    DIGITAL: {
      cn: {
        title: 'UV 冷烫膜与数码烫金膜：标签、丝印和包装增效 | 品特',
        description: '按 MGI、Scodix、丝印或标签设备选择试样。核对 UV 胶、固化路径、速度、剥离与叠印附着，再确定冷烫膜型号与分切宽幅。',
        keywords: ['数码冷烫', '冷烫箔', '数码烫金', '无需制版烫金', '个性化烫金', '小批量烫金', '数码增效烫金', 'MGI冷烫', 'Scodix烫金', 'UV冷烫箔', '东莞数码冷烫箔厂家', '东南亚数码烫金供应商'],
      },
      en: {
        title: 'UV Cold Stamping Foil for Labels & Digital Foiling | PINTE',
        description: 'Select cold foil for label, screen and digital jobs. Match the adhesive, cure path and press model, including MGI or Scodix, before ordering a trial roll.',
        keywords: ['digital cold foil', 'cold foil stamping', 'digital hot stamping', 'plate-free foil', 'personalized packaging foil', 'short-run foil', 'digital enhancement foil', 'MGI compatible foil', 'Scodix compatible foil', 'UV curable cold foil', 'digital foil manufacturer China'],
      },
    },
    GLITTER: {
      cn: {
        title: '金葱粉厂家：丝印、包装与美甲闪粉选样 | 品特',
        description: '按粒径、形状与胶黏剂选择丝印金葱粉或装饰亮片。美甲闪粉需单独核对具体型号、目标市场的用途文件及配方相容性，不以工艺品样品代替。',
        keywords: ['金葱粉', '闪粉', '六角形金葱粉', '耐高温金葱粉', '耐溶剂金葱粉', '高品质闪粉', '美甲金葱粉', '圣诞饰品金葱粉', '丝网印刷金葱粉', '东莞金葱粉厂家'],
      },
      en: {
        title: 'Glitter Powder Manufacturer: Screen Print & Nail Art | PINTE',
        description: 'Compare glitter cuts for screen printing and packaging. For nail polish enquiries, request grade-specific documentation and test the intended base before ordering.',
        keywords: ['premium glitter powder', 'hexagonal glitter', 'heat resistant glitter', 'solvent resistant glitter', 'glitter for nail art', 'glitter for Christmas decorations', 'glitter for screen printing', 'glitter manufacturer Dongguan China'],
      },
    },
  };

  const currentSeo = seoConfig[id] || {
    cn: { title: product.name, description: product.description, keywords: [product.name] },
    en: { title: product.name, description: product.description, keywords: [product.name] },
  };

  const seo = lang === 'cn' ? currentSeo.cn : currentSeo.en;
  const structureLayersByCategory: Record<string, Array<{ name: string; desc: string }>> = {
    PK: lang === 'cn'
      ? [
          { name: 'PET 基膜', desc: '支撑涂布、分切和烫印过程。' },
          { name: '离型层', desc: '控制粗面纸、压纹纸和皮革上的转移完整度。' },
          { name: '金属/色层', desc: '提供金、银、哑光和镭射等视觉效果。' },
          { name: '抗氧化保护层', desc: '减少重油墨和深色底材上的发黑风险。' },
          { name: '胶层', desc: '增强粗糙底材、充皮纸和皮革表面的附着。' },
        ]
      : [
          { name: 'PET carrier', desc: 'Supports coating, slitting, and stamping stability.' },
          { name: 'Release layer', desc: 'Controls complete transfer on rough paper, embossed board, and leather.' },
          { name: 'Metallic / color layer', desc: 'Creates gold, silver, matte, and holographic effects.' },
          { name: 'Anti-oxidation layer', desc: 'Reduces darkening risk on heavy ink and dark substrates.' },
          { name: 'Adhesive layer', desc: 'Improves bonding on rough paper, leatherette paper, and leather.' },
        ],
    PC: lang === 'cn'
      ? [
          { name: 'PET 基膜', desc: '保证塑胶件高速烫印和分切稳定。' },
          { name: '离型层', desc: '帮助细 Logo、瓶盖和化妆品部件清晰转移。' },
          { name: '金属/镭射层', desc: '形成镜面金属、镭射或刷纹装饰效果。' },
          { name: '塑胶专用胶层', desc: '匹配 ABS、PP、PVC、PET、PMMA 等塑料表面。' },
          { name: '耐性测试重点', desc: '建议验证百格、耐磨、耐酒精和耐刮。' },
        ]
      : [
          { name: 'PET carrier', desc: 'Keeps slitting and high-speed plastic stamping stable.' },
          { name: 'Release layer', desc: 'Supports clean transfer for fine logos, caps, and cosmetic components.' },
          { name: 'Metallic / holographic layer', desc: 'Creates mirror metallic, holographic, or brushed decoration.' },
          { name: 'Plastic adhesive layer', desc: 'Matches ABS, PP, PVC, PET, PMMA, and related plastic surfaces.' },
          { name: 'Testing focus', desc: 'Cross-cut, rub, alcohol, and scratch tests should be confirmed.' },
        ],
    PLPY: lang === 'cn'
      ? [
          { name: 'PET 基膜', desc: '适配常规热烫设备和卷料分切。' },
          { name: '离型层', desc: '帮助纯色图案稳定转移。' },
          { name: '颜料色层', desc: '不依赖镀铝反射，提供高遮盖纯色。' },
          { name: '光泽/哑光表面', desc: 'PL 偏亮面，PY 偏哑面。' },
          { name: '胶层', desc: '适配纸张、卡纸、标签和部分皮革底材。' },
        ]
      : [
          { name: 'PET carrier', desc: 'Fits standard hot stamping and roll slitting.' },
          { name: 'Release layer', desc: 'Supports stable transfer for opaque color artwork.' },
          { name: 'Pigment color layer', desc: 'Uses pigment color instead of metallic reflection for high coverage.' },
          { name: 'Gloss / matte surface', desc: 'PL is glossy; PY is matte.' },
          { name: 'Adhesive layer', desc: 'Fits paper, board, labels, and selected leather substrates.' },
        ],
    DIGITAL: lang === 'cn'
      ? [
          { name: 'PET 基膜', desc: '适合数码增效设备的卷料运行。' },
          { name: '离型层', desc: '配合 UV 光油或数码胶层转移。' },
          { name: '金属/镭射层', desc: '用于标签、短单和可变金属效果。' },
          { name: '冷烫转移层', desc: '需与 UV/LED 固化体系匹配。' },
          { name: '测试重点', desc: '确认胶水、固化能量、线速和套准。' },
        ]
      : [
          { name: 'PET carrier', desc: 'Runs on digital embellishment and cold foil equipment.' },
          { name: 'Release layer', desc: 'Transfers with UV varnish or digital adhesive layers.' },
          { name: 'Metallic / holographic layer', desc: 'Creates label, short-run, and variable metallic effects.' },
          { name: 'Cold foil transfer layer', desc: 'Must match the UV/LED curing system.' },
          { name: 'Testing focus', desc: 'Confirm adhesive, curing energy, line speed, and registration.' },
        ],
    GLITTER: lang === 'cn'
      ? [
          { name: 'PET 原膜', desc: '作为金葱粉基础材料。' },
          { name: '颜色/镀层', desc: '形成金属、镭射或彩色闪光效果。' },
          { name: '保护涂层', desc: '提升耐温、耐溶剂和色彩稳定性。' },
          { name: '精密切片', desc: '可切六角、条形等规格。' },
          { name: '筛分包装', desc: '按粒径和用途分类供应。' },
        ]
      : [
          { name: 'PET base film', desc: 'Base material for glitter production.' },
          { name: 'Color / metallized layer', desc: 'Creates metallic, holographic, or colored sparkle.' },
          { name: 'Protective coating', desc: 'Improves heat, solvent, and color stability.' },
          { name: 'Precision cutting', desc: 'Supports hexagonal, strip, and custom particle shapes.' },
          { name: 'Screening and packing', desc: 'Sorted by particle size and application.' },
        ],
  };
  const structureLayers = structureLayersByCategory[id] || structureLayersByCategory.PK;
  const cn = lang === 'cn';
  const digital = id === 'DIGITAL';
  const glitter = id === 'GLITTER';
  const categoryUrl = `https://www.pintecl.com/${lang}/products/category/${id}/`;
  const models = content.CATALOG_DATA[id as ProductId];
  // A series is not a grade: never apply one die setting to the full range.
  const example = models.find(model => model.temp);
  const trialExample = example?.temp
    ? cn
      ? `以 ${example.id} 为例，平烫 ${example.temp.flat}，圆烫 ${example.temp.round}。仅作试机起点，需按实物、机型与速度打样确认。不适用于冷烫。`
      : `For ${example.id} only, start trials at ${example.temp.flat} for flat or ${example.temp.round} for rotary stamping. Confirm on the actual stock at the intended speed. Not for cold foil.`
    : '';
  const [checkTitle, firstLabel, firstValue, secondLabel, secondValue] = digital
    ? (cn ? ['冷烫工艺', '固化', 'UV 固化', '转印', '冷压转移'] : ['Cold transfer process', 'Curing', 'UV curing', 'Transfer', 'Cold transfer'])
    : glitter
      ? (cn ? ['打样检查', '丝印', '网孔尺寸', '配方', '渗色'] : ['Sample checks', 'Print', 'Screen opening', 'Base', 'Colour bleed'])
      : [`${example?.id} · ${ui.products.tempRec}`, ui.products.flat, example?.temp?.flat, ui.products.round, example?.temp?.round];
  const categorySchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: categoryUrl,
    name: product.name,
    description: seo.description,
    image: product.heroImage,
    inLanguage: cn ? 'zh-CN' : 'en',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: models.length,
      itemListElement: models.map((model, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: model.name,
        url: `https://www.pintecl.com/${lang}/products/item/${model.id}/`,
      })),
    },
  };
  const categoryFaqs = [
    digital ? {
      q: cn ? '数码冷烫和丝印冷烫可以共用一款膜吗？' : 'Can I use one foil for screen and digital embellishment?',
      a: cn ? '不能默认通用。请提供设备型号、UV 胶或聚合物、印刷底材和叠印要求，用同一图稿分别确认转移与剥离。' : 'Not without a trial. Specify the machine, adhesive or polymer, stock and overprint. Compare transfer and release on each line with the same artwork.',
    } : id === 'PC' ? {
      q: cn ? 'PP 和 ABS 瓶盖能用同一款塑胶烫金膜吗？' : 'Will one plastic foil work on both PP and ABS caps?',
      a: cn ? '先确认实际接触的是树脂、油漆还是底涂。分别用两种实盖试烫并冷却，按约定方法复测附着、耐磨和耐酒精。' : 'Check whether the foil contacts resin, paint or primer. Stamp each actual cap, allow it to cool and compare adhesion, rub and alcohol wipe results under agreed conditions.',
    } : glitter ? {
      q: cn ? '包装用金葱粉可以直接用于指甲油吗？' : 'Can I use packaging glitter in nail polish?',
      a: cn ? '不能按外观判断。先向供应商核对具体型号、预期用途与销售地所需文件。再由配方团队在实际底液中检查渗色、沉降和颜色变化。' : 'Appearance alone is not enough. Request documentation for the exact grade, intended use and destination market. Have the formulator assess bleeding, settling and colour change in the actual base.',
    } : {
      q: cn ? '怎样确认底材是否适合？' : 'How can I confirm the substrate is suitable?',
      a: cn ? `参考底材：${product.substrates.join('、')}。以实际表面打样，后道加工后再确认外观和附着。` : `Start with ${product.substrates.join(', ')}. Test the actual finished surface and check appearance and adhesion after converting.`,
    },
    digital ? {
      q: cn ? '冷烫膜与热烫膜如何选择？' : 'Cold foil vs hot foil: which should I order?',
      a: cn ? '联机印胶转移要匹配胶与固化工艺。使用加热烫版的工单需选择热烫系列。两者不能按相同版温选型。' : 'For inline adhesive transfer, qualify the adhesive and cure path. For a heated die, choose a hot stamping grade. Die temperature is not a cold foil specification.',
    } : glitter ? {
      q: cn ? '金葱粉如何选粒径？' : 'How should I select glitter particle size?',
      a: cn ? '请说明使用方式、网版或喷涂设备和目标闪光效果，先用实际载体测试分散与覆盖。' : 'Specify the application method, screen or spray equipment and desired finish. Trial dispersion and coverage in the actual medium.',
    } : {
      q: cn ? '推荐烫印温度是多少？' : 'What stamping temperature should I test?',
      a: trialExample,
    },
    {
      q: cn ? '可以提供定制颜色吗？' : 'Do you offer custom colours?',
      a: cn ? '可提供目标色号或实物样品，按签样光源与表面效果比色，定制规格另行确认。' : 'Provide a colour reference or physical sample. Compare the finish under agreed lighting before confirming the custom specification.',
    },
    {
      q: cn ? '最小起订量和交期是多少？' : 'What are the minimum order and lead time?',
      a: cn ? '现货、定制色和特殊规格的起订量不同。请提供型号、规格、数量与交付地点，报价时确认起订量和交期。' : 'Stock and custom specifications have different minimums. Send the grade, dimensions, quantity and destination to confirm the order minimum and dispatch date.',
    },
    {
      q: cn ? '可以提供样品吗？' : 'Can I request a sample?',
      a: cn ? '可以。请随询样提供实际底材、图稿和验收要求，并在寄出前确认样品规格与运费。' : 'Yes. Include the production substrate, artwork and acceptance criteria. Confirm sample size and shipping charges before dispatch.',
    },
  ];
  const procurementProfiles: Record<string, {
    process: string;
    machineType: string;
    testWindow: string;
    qualityTests: string;
    moqPolicy: string;
    sampleNote: string;
  }> = {
    PC: lang === 'cn'
      ? {
          process: '塑料件热烫、圆面滚烫、局部 Logo 转印，必要时配合底涂、火焰或电晕处理。',
          machineType: '平烫机、滚烫机、瓶盖/化妆品包材自动烫印设备。',
          testWindow: trialExample,
          qualityTests: '百格附着、耐酒精擦拭、耐磨、耐刮、耐温、转移完整度。',
          moqPolicy: '可提供色卡、样卷、分切规格和按塑料底材推荐型号；起订量、卷长和定制周期按颜色、宽幅和订单需求确认。',
          sampleNote: '塑胶件请提供树脂类型、表面处理、油污清洁方式、图案面积和耐性测试标准。',
        }
      : {
          process: 'Plastic hot stamping, roll-on stamping, local logo transfer, with primer, flame, or corona treatment if required.',
          machineType: 'Flat hot stamping machines, roll-on stamping machines, automatic cap and cosmetic component decorators.',
          testWindow: trialExample,
          qualityTests: 'Cross-cut adhesion, alcohol rub, abrasion, scratch, heat resistance, and transfer completeness.',
          moqPolicy: 'Color cards, sample rolls, slitting specifications, and substrate-based model recommendations are available. MOQ, roll length, and custom lead time depend on color, width, and order requirement.',
          sampleNote: 'For plastic parts, send resin type, surface treatment, cleaning method, artwork area, and required durability tests.',
        },
    DIGITAL: lang === 'cn'
      ? {
          process: '冷烫、数码冷烫、UV/LED 固化转印、短单和可变数据金属效果。',
          machineType: 'MGI、Scodix、数码增效设备、标签冷烫线和 UV 胶水系统。',
          testWindow: '重点确认 UV 胶水、固化能量、线速、套准和离型状态；冷烫参数需按设备、胶水和标签材料打样确认。',
          qualityTests: '转移完整度、套准、耐磨、耐刮、胶水固化、收卷稳定和后加工兼容性。',
          moqPolicy: '可提供样卷、宽幅分切、金银/镭射/特殊效果匹配；起订量和交期按宽幅、效果和设备测试要求确认。',
          sampleNote: '请提供设备型号、UV 胶水品牌、标签材料、线速范围、图案面积和是否需要覆膜或上光。',
        }
      : {
          process: 'Cold foil transfer, digital cold foil, UV/LED curing transfer, short-run and variable metallic decoration.',
          machineType: 'MGI, Scodix, digital embellishment equipment, label cold foil lines, and UV adhesive systems.',
          testWindow: 'Confirm UV adhesive, curing energy, line speed, registration, and release behavior. Cold foil settings must be sampled with the machine, adhesive, and label stock.',
          qualityTests: 'Transfer completeness, registration, rub, scratch, adhesive curing, rewinding stability, and post-process compatibility.',
          moqPolicy: 'Sample rolls, slitting widths, metallic/holographic/special finishes, and equipment-based matching are available. MOQ and lead time depend on width, effect, and testing requirement.',
          sampleNote: 'Send machine model, UV adhesive brand, label material, line speed range, artwork area, and whether lamination or varnish is required.',
        },
    GLITTER: cn
      ? {
          process: '丝印混粉、涂胶撒粉；装饰亮片需另选固定方法。',
          machineType: '注明丝网开孔、涂布方式或亮片固定工艺。',
          testWindow: '固定胶黏剂、加粉比例和干燥条件，分别比较两个粒径与未加粉空样。',
          qualityTests: '过网、分散、渗色、干后掉粉、折痕附近开裂。',
          moqPolicy: '按粒径、颜色、包装单位和数量确认起订量、样品重量与交货期。',
          sampleNote: '提供用途、载体、目标颜色、粒径单位和交付市场。美甲配方还需注明所需用途资料。',
        }
      : {
          process: 'Screen printing or scatter coating with adhesive. Specify a separate attachment method for sequins.',
          machineType: 'Specify screen aperture, coating line or sequin attachment method.',
          testWindow: 'Compare two cuts and a blank. Keep the binder and drying conditions fixed and use the same loading for both cuts.',
          qualityTests: 'Screen passage, dispersion, bleeding, dry rub-off and cracking near folds.',
          moqPolicy: 'Confirm sample weight, minimum order and lead time by cut, colour, pack unit and quantity.',
          sampleNote: 'Send the intended use, binder, colour, size units and destination. For nail polish, specify the product documentation required.',
        },
    default: lang === 'cn'
      ? {
          process: '热烫、局部转印、金属色/颜料色效果和按底材匹配的烫印工艺。',
          machineType: '平烫机、圆压圆/滚烫设备、标签线和包装后道烫印设备。',
          testWindow: trialExample,
          qualityTests: '附着力、耐磨、耐酒精、耐刮、耐温、耐折和转移完整度。',
          moqPolicy: '支持色卡、样卷、分切规格和定制颜色；起订量、卷长、宽幅和交期按订单确认。',
          sampleNote: '请提供真实底材、表面处理、印刷/覆膜信息、图案面积和验收测试标准。',
        }
      : {
          process: 'Hot stamping, local transfer, metallic/pigment effects, and substrate-matched foil stamping processes.',
          machineType: 'Flat stamping machines, rotary/roll-on equipment, label lines, and packaging finishing machines.',
          testWindow: trialExample,
          qualityTests: 'Adhesion, rub, alcohol, scratch, heat, folding, and transfer completeness.',
          moqPolicy: 'Color cards, sample rolls, slitting specifications, and custom colors are supported. MOQ, roll length, width, and lead time are confirmed by order.',
          sampleNote: 'Send real substrate, surface treatment, printing/lamination details, artwork area, and acceptance test standard.',
        },
  };
  const procurementProfile = procurementProfiles[id] || procurementProfiles.default;
  // Helper for icons (needs to match map used in main app roughly or just use basic ones)
  const ICON_MAP: Record<string, any> = { Layers, Star, CheckCircle2, Box, Palette };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 animate-in fade-in duration-500">
      <SEOMeta
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        image={product.heroImage}
        type="website"
        locale={lang === 'cn' ? 'zh_CN' : 'en_US'}
        canonicalUrl={`/${lang}/products/category/${id}`}
      />
      <script type="application/ld+json">
        {JSON.stringify(categorySchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: categoryFaqs.map(({ q, a }) => ({
            '@type': 'Question', name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        })}
      </script>
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:h-20 sm:flex-row items-center justify-between gap-3">
           <button
            onClick={() => navigate(`/${lang}/products`)}
            className="flex items-center gap-2 text-neutral-600 hover:text-pinte-blue font-medium transition-colors self-start sm:self-center"
           >
             <ArrowLeft size={20} />
             <span>{ui.products.backToList}</span>
           </button>
           <h2 className="text-lg font-bold hidden md:block">{product.name}</h2>
           <div className="flex gap-2 overflow-x-auto pb-1 w-full sm:w-auto no-scrollbar">
             {(['overview', 'specs', 'apps', 'faq'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDetailTab(tab)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    detailTab === tab
                      ? 'bg-pinte-blue text-white shadow-md'
                      : 'text-neutral-500 hover:bg-neutral-100'
                  }`}
                >
                  {ui.products.tabs[tab as keyof typeof ui.products.tabs] || (tab === 'faq' ? 'FAQ' : tab)}
                </button>
             ))}
           </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-neutral-100 mb-12 flex flex-col md:flex-row gap-12 items-center">
           <div className="flex-1">
              <span className="text-pinte-blue font-bold tracking-wider text-sm uppercase mb-4 block">{product.subtitle}</span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">{product.name}</h1>
              <p className="text-lg text-neutral-600 leading-relaxed mb-8">{product.description}</p>
              <div className="flex gap-4">
                 <button
                    data-quote-click
                    onClick={() => setShowQuote(true)}
                    className="bg-pinte-blue text-white px-8 py-3 rounded-full font-bold hover:bg-pinte-dark transition-colors shadow-lg shadow-pinte-blue/30"
                 >
                   {ui.products.getSample}
                 </button>
              </div>
           </div>
           <div className="flex-1 w-full h-[400px]">
              <img {...photoProps(product.heroImage, '(min-width: 1024px) 50vw, 100vw')} alt={product.name} className="w-full h-full object-cover rounded-3xl shadow-soft" />
           </div>
        </div>

        <section className="bg-white rounded-[2rem] border border-neutral-100 shadow-sm p-6 md:p-8 mb-12">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-pinte-blue">
              <Link to={`/${lang}/${digital ? 'solutions/digital_cold' : id === 'PC' ? 'solutions/plastic_surface' : glitter ? 'quote' : 'guides/hot-stamping-foil-buying-guide'}/`}>
                {glitter ? (cn ? '咨询样品规格' : 'Ask about samples') : (cn ? '采购选型信息' : 'Buyer Selection Information')}
              </Link>
            </span>
            <h2 className="mt-3 text-2xl md:text-3xl font-display font-bold text-neutral-900">
              {lang === 'cn'
                ? `${product.name}：结构、规格、用途与特性`
                : `${product.name}: Structure, Specifications, Applications, and Features`}
            </h2>
            <p className="mt-3 text-neutral-600 leading-relaxed">
              {digital ? (cn
                ? <>冷烫要匹配设备、胶层与实际面材。可先试 <Link to="/cn/products/item/PC-Cold/">PC-Cold 数码与丝印冷烫膜</Link>，再按<Link to="/cn/guides/uv-cold-foil-troubleshooting/">冷烫试机表</Link>核对固化、剥离和叠印附着。</>
                : <>Match the foil to the machine, adhesive and stock. Compare <Link to="/en/products/item/PC-Cold/">PC-Cold for screen and digital foiling</Link> with a reference roll. Use the <Link to="/en/guides/uv-cold-foil-troubleshooting/">UV cold foil trial sheet</Link> to check transfer, cure and overprint adhesion.</>
              ) : id === 'PC' ? (cn
                ? <>请在成型件上对比<Link to="/cn/products/item/PC-Standard/">标准塑胶箔</Link>与<Link to="/cn/products/item/PC-Alcohol/">耐酒精型号</Link>，按<a href="/resources/cap-foil-trial-cn.pdf">瓶盖缺陷定位表</a>分别确认接触、附着和擦拭耐性。印胶冷转印另看 <Link to="/cn/products/item/PC-Cold/">PC-Cold</Link>。</>
                : <>Compare <Link to="/en/products/item/PC-Standard/">standard plastic foil</Link> and an <Link to="/en/products/item/PC-Alcohol/">alcohol-resistant grade</Link> on the moulded part. Use the <a href="/resources/cap-foil-trial-en.pdf">cap inspection sheet</a> to separate contact defects from adhesion failures. For adhesive-based cold transfer, see <Link to="/en/products/item/PC-Cold/">PC-Cold</Link>.</>
              ) : glitter ? (cn
                ? <>比较<Link to="/cn/products/item/G-Hex/">六角金葱粉</Link>在胶层中的分散与干后掉粉。若图案需要单独固定的片材，请改看<Link to="/cn/products/item/G-Strip/">织物装饰亮片</Link>。美甲用途先核对型号文件，再试配方。</>
                : <>Check <Link to="/en/products/item/G-Hex/">hexagonal glitter</Link> in the actual binder. For individually attached pieces, compare <Link to="/en/products/item/G-Strip/">decorative sequins</Link>. For nail polish, confirm the grade documentation before a formulation trial.</>
              ) : id === 'PLPY' ? (cn
                ? <>在同一张深色印样上对比<Link to="/cn/products/item/PL-Glossy/">PL 亮面</Link>、<Link to="/cn/products/item/PY-Matte/">PY 哑面</Link>和<Link to="/cn/products/item/PL-White/">白色或珠光箔</Link>。先看深浅底色交界是否透底，再看反白小字是否清楚。</>
                : <>Compare <Link to="/en/products/item/PL-Glossy/">glossy PL</Link>, <Link to="/en/products/item/PY-Matte/">matte PY</Link> and <Link to="/en/products/item/PL-White/">white or pearl foil</Link> on one printed sheet. Check opacity across the dark and light areas and inspect small reversed letters.</>
              ) : cn
                ? <>以<Link to="/cn/products/item/PK-Universal/">通用型</Link>为对照，在纹路深的纸或皮革上试<Link to="/cn/products/item/PK-Heavy/">强力型</Link>。对光泽和纹样有要求时，分别看<Link to="/cn/products/item/PK-Matte/">哑光</Link>与<Link to="/cn/products/item/PK-Holo/">镭射</Link>实样。按<Link to="/cn/guides/hot-stamping-sampling-checklist/">打样清单</Link>复核折后附着。</>
                : <>Start with <Link to="/en/products/item/PK-Universal/">PK Universal</Link> as a control. Compare <Link to="/en/products/item/PK-Heavy/">PK Heavy</Link> on textured board or leather, then review <Link to="/en/products/item/PK-Matte/">matte</Link> or <Link to="/en/products/item/PK-Holo/">holographic</Link> finishes against the approved sample. Check adhesion after folding with the <Link to="/en/guides/hot-stamping-sampling-checklist/">trial checklist</Link>.</>}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">{lang === 'cn' ? '产品特性' : 'Product Features'}</h3>
              <ul className="space-y-3">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 text-neutral-700">
                    <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                    <span><strong>{feature.title}:</strong> {feature.desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">{lang === 'cn' ? '产品用途' : 'Product Applications'}</h3>
              <div className="flex flex-wrap gap-3">
                {product.applications.map((app, i) => (
                  <span key={i} className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm font-medium text-neutral-700">
                    {app}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-bold mt-8 mb-4">{lang === 'cn' ? '适用底材' : 'Compatible Substrates'}</h3>
              <div className="flex flex-wrap gap-3">
                {product.substrates.map((sub, i) => (
                  <span key={i} className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-pinte-blue">
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">{lang === 'cn' ? '产品结构' : 'Product Structure'}</h3>
              <div className="rounded-2xl border border-neutral-100 overflow-hidden">
                {structureLayers.map((layer, i) => (
                  <div key={layer.name} className={`p-4 ${i % 2 === 0 ? 'bg-neutral-50' : 'bg-white'} border-b border-neutral-100 last:border-b-0`}>
                    <div className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pinte-blue text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <div className="font-bold text-neutral-900">{layer.name}</div>
                        <div className="text-sm text-neutral-600 leading-relaxed">{layer.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">{lang === 'cn' ? '产品规格表' : 'Product Specification Table'}</h3>
              <div className="overflow-hidden rounded-2xl border border-neutral-100">
                <table className="w-full text-sm">
                  <tbody>
                    {product.params.map((param) => (
                      <tr key={param.label} className="border-b border-neutral-100 last:border-b-0">
                        <th className="w-1/3 bg-neutral-50 px-4 py-3 text-left font-semibold text-neutral-600">{param.label}</th>
                        <td className="px-4 py-3 font-medium text-neutral-900">{param.value}</td>
                      </tr>
                    ))}
                    <tr className="border-b border-neutral-100">
                      <th className="bg-neutral-50 px-4 py-3 text-left font-semibold text-neutral-600">{lang === 'cn' ? '颜色/效果' : 'Colors / Effects'}</th>
                      <td className="px-4 py-3 font-medium text-neutral-900">{product.colors.join(', ')}</td>
                    </tr>
                    <tr>
                      <th className="bg-neutral-50 px-4 py-3 text-left font-semibold text-neutral-600">{lang === 'cn' ? '建议测试' : 'Recommended Tests'}</th>
                      <td className="px-4 py-3 font-medium text-neutral-900">
                        {procurementProfile.qualityTests}
                      </td>
                    </tr>
                    <tr className="border-t border-neutral-100">
                      <th className="bg-neutral-50 px-4 py-3 text-left font-semibold text-neutral-600">{lang === 'cn' ? '适用工艺' : 'Suitable Process'}</th>
                      <td className="px-4 py-3 font-medium text-neutral-900">{procurementProfile.process}</td>
                    </tr>
                    <tr className="border-t border-neutral-100">
                      <th className="bg-neutral-50 px-4 py-3 text-left font-semibold text-neutral-600">{lang === 'cn' ? '机器类型' : 'Machine Type'}</th>
                      <td className="px-4 py-3 font-medium text-neutral-900">{procurementProfile.machineType}</td>
                    </tr>
                    <tr className="border-t border-neutral-100">
                      <th className="bg-neutral-50 px-4 py-3 text-left font-semibold text-neutral-600">{lang === 'cn' ? '建议打样参数' : 'Sampling Parameters'}</th>
                      <td className="px-4 py-3 font-medium text-neutral-900">{procurementProfile.testWindow}</td>
                    </tr>
                    <tr className="border-t border-neutral-100">
                      <th className="bg-neutral-50 px-4 py-3 text-left font-semibold text-neutral-600">{lang === 'cn' ? 'MOQ / 样品政策' : 'MOQ / Sample Policy'}</th>
                      <td className="px-4 py-3 font-medium text-neutral-900">{procurementProfile.moqPolicy}</td>
                    </tr>
                    <tr className="border-t border-neutral-100">
                      <th className="bg-neutral-50 px-4 py-3 text-left font-semibold text-neutral-600">{lang === 'cn' ? '询价资料' : 'Quote Information'}</th>
                      <td className="px-4 py-3 font-medium text-neutral-900">{procurementProfile.sampleNote}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {detailTab === 'overview' && (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4">
              {product.features.map((feature, i) => {
                 const IconComponent = ICON_MAP[feature.icon] || Star;
                 return (
                   <div key={i} className="bg-white p-8 rounded-[2rem] border border-neutral-100 shadow-sm hover:shadow-md transition-all">
                      <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-pinte-blue mb-6">
                         <IconComponent size={24} />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                      <p className="text-neutral-500 leading-relaxed">{feature.desc}</p>
                   </div>
                 );
              })}
           </div>
        )}

        <div hidden={detailTab !== 'specs'}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-bottom-4">
             <div className="bg-white p-8 rounded-[2rem] border border-neutral-100">
               <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Layers size={20} className="text-pinte-blue"/> {ui.products.techSpecs}</h3>
               <div className="space-y-4">
                 {product.params.map((p, i) => (
                   <div key={i} className="flex justify-between border-b border-neutral-100 pb-2 last:border-0">
                     <span className="text-neutral-500">{p.label}</span>
                     <span className="font-semibold text-neutral-900">{p.value}</span>
                   </div>
                 ))}
               </div>
             </div>
             <div className="bg-white p-8 rounded-[2rem] border border-neutral-100">
               <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Thermometer size={20} className="text-pinte-blue"/> {checkTitle}</h3>
               <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-500">{firstLabel}</span>
                      <span className="font-bold text-pinte-blue">{firstValue}</span>
                    </div>
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div className="h-full bg-pinte-blue rounded-full w-2/3"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-500">{secondLabel}</span>
                      <span className="font-bold text-pinte-blue">{secondValue}</span>
                    </div>
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div className="h-full bg-pinte-blue rounded-full w-3/4"></div>
                    </div>
                  </div>
               </div>
             </div>
          </div>
        </div>

        <div hidden={detailTab !== 'apps'} className="animate-in slide-in-from-bottom-4">
             <div className="bg-white p-8 rounded-[2rem] border border-neutral-100 mb-8">
                <h3 className="text-xl font-bold mb-6">{ui.products.substrates}</h3>
                <div className="flex flex-wrap gap-3">
                  {product.substrates.map((sub, i) => (
                    <span key={i} className="bg-neutral-50 text-neutral-700 px-4 py-2 rounded-full text-sm font-medium border border-neutral-100">
                      {sub}
                    </span>
                  ))}
                </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-[2rem] border border-neutral-100">
                   <h3 className="text-xl font-bold mb-6">{ui.products.applications}</h3>
                   <ul className="space-y-3">
                      {product.applications.map((app, i) => (
                        <li key={i} className="flex items-center gap-3 text-neutral-600">
                          <CheckCircle2 size={16} className="text-green-500" />
                          {app}
                        </li>
                      ))}
                   </ul>
                </div>
                <div className="bg-pinte-blue text-white p-8 rounded-[2rem] flex flex-col justify-center items-center text-center">
                   <h3 className="text-2xl font-bold mb-4">{ui.products.needHelp}</h3>
                   <p className="mb-6 opacity-90">{glitter ? procurementProfile.sampleNote : cn ? '请提供底材、设备和打样要求，以便技术人员协助选型。' : 'Send the substrate, press and trial requirements for a grade recommendation.'}</p>
                   <button
                     data-quote-click
                     onClick={() => setShowQuote(true)}
                     className="bg-white text-pinte-blue px-6 py-2 rounded-full font-bold hover:bg-neutral-100 transition-colors"
                   >
                     {ui.products.contactEng}
                   </button>
                </div>
             </div>
           </div>

        <div hidden={detailTab !== 'faq'} className="animate-in slide-in-from-bottom-4">
             <div className="bg-white p-8 rounded-[2rem] border border-neutral-100">
               <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                 <HelpCircle size={20} className="text-pinte-blue" />
                 {lang === 'cn' ? '常见问题' : 'Frequently Asked Questions'}
               </h3>
               <div className="space-y-6">
                 {categoryFaqs.map(({ q, a }) => (
                   <details key={q} className="group">
                     <summary className="cursor-pointer list-none flex justify-between items-center font-semibold text-lg text-neutral-900">
                       <span>{q}</span>
                       <ChevronRight size={18} className="text-neutral-400 group-open:rotate-90 transition-transform" />
                     </summary>
                     <div className="mt-3 text-neutral-600 leading-relaxed">{a}</div>
                   </details>
                 ))}
               </div>
             </div>
             <div className="mt-8 bg-pinte-blue/5 p-8 rounded-[2rem] border border-pinte-blue/20 text-center">
               <p className="text-lg text-neutral-800 mb-4">
                 {lang === 'cn'
                   ? '还有其他问题？我们的技术团队随时为您解答'
                   : 'Have more questions? Our technical team is ready to answer you'
                 }
               </p>
               <button
                 data-quote-click
                 onClick={() => setShowQuote(true)}
                 className="bg-pinte-blue text-white px-8 py-3 rounded-full font-bold hover:bg-pinte-dark transition-colors shadow-lg shadow-pinte-blue/20"
               >
                 {lang === 'cn' ? '联系我们' : 'Contact Us'}
               </button>
             </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCategory;
