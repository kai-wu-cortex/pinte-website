import type { GuideLang } from './geoGuides';

export interface GuideImageAsset {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: Record<GuideLang, string>;
  readonly caption: Record<GuideLang, string>;
}

export const GUIDE_IMAGE_ASSETS = {
  selection: {
    src: '/images/guides/hot-stamping-foil-selection-guide-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Hot stamping foil rolls with paper, plastic, and leather substrate samples for foil selection',
      cn: '烫金膜卷料与纸张、塑料、皮革底材样品，用于烫金膜选型',
    },
    caption: {
      en: 'Foil selection should start from substrate, finish, machine process, and required durability checks.',
      cn: '烫金膜选型应从底材、表面效果、设备工艺和成品耐性测试一起判断。',
    },
  },
  troubleshooting: {
    src: '/images/guides/hot-stamping-foil-troubleshooting-guide-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Hot stamping foil defect inspection with tape test, rub cloth, magnifier, and stamped packaging samples',
      cn: '烫金膜缺陷检查场景，包含胶带测试、耐磨布、放大镜和烫印包装样品',
    },
    caption: {
      en: 'Defect checks should separate adhesion, transfer, edge definition, registration, and durability causes.',
      cn: '故障排查应把附着、转移、边缘、套准和耐性原因分开判断。',
    },
  },
  sampling: {
    src: '/images/guides/hot-stamping-foil-sampling-checklist-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Hot stamping foil sampling workflow from substrate card and foil roll to press test and retained sample',
      cn: '烫金膜打样流程，从底材样卡、卷料到烫印测试和留样确认',
    },
    caption: {
      en: 'A useful sample plan records substrate, foil, machine settings, test method, and retained approval sample.',
      cn: '有效打样计划应记录底材、膜材、机台参数、测试方法和确认留样。',
    },
  },
  paperCartonPackaging: {
    src: '/images/guides/inline/hot-stamping-foil-paper-carton-packaging-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Paper carton packaging samples with gold hot stamping foil details on rigid boxes and folding cartons',
      cn: '纸盒包装样品展示刚性盒与折叠纸盒上的金色烫金膜细节',
    },
    caption: {
      en: 'Paper and carton jobs should verify board surface, die detail, foil release, and post-process durability together.',
      cn: '纸张与纸盒订单应同时验证纸板表面、版纹细节、转移释放和后加工耐性。',
    },
  },
  cosmeticPackaging: {
    src: '/images/guides/inline/hot-stamping-foil-cosmetic-packaging-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Cosmetic packaging samples with mirror gold, matte gold, and holographic hot stamping foil effects',
      cn: '化妆品包装样品展示镜面金、哑金和镭射烫金膜效果',
    },
    caption: {
      en: 'Cosmetic packaging usually needs tighter control of gloss, fine lines, edge cleanliness, and repeat-batch color stability.',
      cn: '化妆品包装通常需要更严格控制光泽、细线、边缘洁净度和复购批次色差。',
    },
  },
  processComparison: {
    src: '/images/guides/inline/hot-foil-cold-foil-holographic-process-comparison-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Comparison of flatbed hot stamping, narrow web cold foil transfer, and holographic foil registration processes',
      cn: '平压热烫、窄幅冷烫和镭射定位烫印工艺对比',
    },
    caption: {
      en: 'Process choice changes the adhesive system, machine path, registration risk, and foil grade requirements.',
      cn: '工艺路线会改变胶黏体系、设备路径、套准风险和膜材型号要求。',
    },
  },
  labelColdFoil: {
    src: '/images/guides/inline/narrow-web-cold-foil-label-printing-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Narrow web cold foil label printing press with metallic foil rolls and roll-fed label stock',
      cn: '窄幅冷烫标签印刷设备，包含金属箔卷和卷筒标签材料',
    },
    caption: {
      en: 'Label and narrow-web cold foil work depends on web tension, UV adhesive, nip pressure, and surface treatment consistency.',
      cn: '标签与窄幅冷烫取决于张力、UV 胶、压合压力和表面处理稳定性。',
    },
  },
  substrateCompatibility: {
    src: '/images/guides/inline/hot-stamping-foil-substrate-compatibility-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Hot stamping foil compatibility test swatches across paperboard, film, leather, varnished card, and plastic substrates',
      cn: '烫金膜兼容性测试样片，覆盖纸板、薄膜、皮革、上光卡纸和塑料底材',
    },
    caption: {
      en: 'Substrate compatibility should be confirmed with real surface energy, coating, varnish, lamination, and adhesion tests.',
      cn: '底材兼容性应结合真实表面能、涂层、光油、覆膜和附着测试确认。',
    },
  },
  procurementSpecifications: {
    src: '/images/guides/inline/hot-stamping-foil-procurement-specifications-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Hot stamping foil procurement specification desk with foil rolls, core tubes, gauges, sample cards, and cartons',
      cn: '烫金膜采购规格确认场景，包含膜卷、纸芯、量具、样卡和包装纸箱',
    },
    caption: {
      en: 'Procurement specs should lock roll width, length, core, winding direction, batch traceability, packing, and sample approval records.',
      cn: '采购规格应锁定宽幅、长度、纸芯、收卷方向、批次追溯、包装和确认样记录。',
    },
  },
  sourceGoldFloralPaperSample: {
    src: '/images/guides/source/hot-stamping-foil-gold-floral-paper-sample-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Gold hot stamping foil transfer on a floral paper packaging sample',
      cn: '纸张包装样品上的金色烫金膜花纹转移效果',
    },
    caption: {
      en: 'Fine floral details show whether the foil release is clean enough for thin lines and decorative patterns.',
      cn: '细花纹可以判断膜材离型是否足够干净，适合细线和装饰纹样。',
    },
  },
  sourceMultiApplicationPackagingSamples: {
    src: '/images/guides/source/hot-stamping-foil-multi-application-packaging-samples-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Hot stamping foil application samples on paper packaging, bottle packaging, leather, and tags',
      cn: '烫金膜在纸包装、瓶类包装、皮革和吊牌上的应用样品',
    },
    caption: {
      en: 'Different substrates need separate sample approval because paper, leather, coated board, and bottles respond differently.',
      cn: '不同底材需要分别确认样，因为纸张、皮革、涂布纸板和瓶类包装的附着反应不同。',
    },
  },
  sourceMetallicFoilRollLibrary: {
    src: '/images/guides/source/hot-stamping-foil-metallic-roll-library-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Gold, silver, and holographic hot stamping foil rolls for color and finish selection',
      cn: '用于颜色和表面效果选择的金色、银色和镭射烫金膜卷料',
    },
    caption: {
      en: 'Use physical roll and sample comparisons to confirm metallic shade, gloss, and holographic effect before ordering.',
      cn: '下单前应通过实物卷料和样品对比确认金属色相、光泽和镭射效果。',
    },
  },
  sourceRollSizeSpecification: {
    src: '/images/guides/source/hot-stamping-foil-roll-size-specification-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Hot stamping foil roll size specification showing width, length, and PET carrier film',
      cn: '烫金膜卷料规格示意，展示宽幅、长度和 PET 基膜',
    },
    caption: {
      en: 'Roll width, roll length, core size, and winding direction should be confirmed before production planning.',
      cn: '排产前应确认卷宽、卷长、纸芯尺寸和收卷方向。',
    },
  },
  sourceHolographicLabelPrintSample: {
    src: '/images/guides/source/holographic-cold-foil-label-print-sample-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Holographic cold foil label print sample with colorful metallic pattern transfer',
      cn: '镭射冷烫标签印刷样品，展示彩色金属图案转移效果',
    },
    caption: {
      en: 'Holographic label work needs stable registration, web tension, adhesive control, and repeatable optical effect.',
      cn: '镭射标签工艺需要稳定套准、张力、胶量控制和可复现的光学效果。',
    },
  },
  sourcePremiumPackagingSamples: {
    src: '/images/guides/source/hot-stamping-foil-premium-packaging-samples-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Premium paper box and gift packaging samples with metallic hot stamping foil details',
      cn: '高端纸盒和礼品包装样品，带有金属烫金膜细节',
    },
    caption: {
      en: 'Premium packaging should check both decorative appeal and practical durability after folding, handling, and packing.',
      cn: '高端包装既要看装饰效果，也要验证折叠、搬运和包装后的实际耐性。',
    },
  },
  sourceGiftPackagingSamples: {
    src: '/images/guides/source/hot-stamping-foil-gift-packaging-samples-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Gift packaging boxes and shopping bag with gold hot stamping foil decoration',
      cn: '礼品包装盒和手提袋上的金色烫金膜装饰效果',
    },
    caption: {
      en: 'Gift packaging often combines large decorative areas with fine details, so both coverage and edge quality matter.',
      cn: '礼品包装常同时包含大面积装饰和细节纹样，因此覆盖完整度和边缘质量都很重要。',
    },
  },
  sourceShippingPackagingRolls: {
    src: '/images/guides/source/hot-stamping-foil-shipping-packaging-rolls-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Hot stamping foil rolls packed in cartons for shipping and inventory control',
      cn: '装入纸箱的烫金膜卷料，用于发货和库存管理',
    },
    caption: {
      en: 'Packaging, carton protection, labels, and batch separation reduce damage and mix-ups during international delivery.',
      cn: '包装保护、箱唛、标签和批次区分可以减少国际运输中的损坏和混料。',
    },
  },
  sourceCosmeticPackagingDisplay: {
    src: '/images/guides/source/hot-stamping-foil-cosmetic-packaging-display-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Cosmetic packaging display with holographic and metallic hot stamping foil decoration',
      cn: '化妆品包装展示，包含镭射和金属烫金膜装饰效果',
    },
    caption: {
      en: 'Cosmetic packaging requires consistent color, clean edges, and surface compatibility across boxes, labels, and containers.',
      cn: '化妆品包装需要在盒子、标签和容器上保持颜色稳定、边缘干净和表面适配。',
    },
  },
  sourceBlackMatteFoilRoll: {
    src: '/images/guides/source/black-matte-hot-stamping-foil-roll-1200x675.webp',
    width: 1200,
    height: 675,
    alt: {
      en: 'Black matte hot stamping foil roll for dark finish and specialty packaging applications',
      cn: '黑色哑面烫金膜卷料，用于深色效果和特殊包装应用',
    },
    caption: {
      en: 'Dark and matte foil effects should be sampled on the real substrate because gloss, opacity, and adhesion can vary.',
      cn: '深色和哑面膜效果应在真实底材上打样，因为光泽、遮盖力和附着会有差异。',
    },
  },
} as const satisfies Record<string, GuideImageAsset>;

// Assign by topic, not sort position: both languages and the sitemap share a cover.
const images = GUIDE_IMAGE_ASSETS;
const covers: Record<string, GuideImageAsset> = {
  'hot-stamping-foil-buying-guide': images.selection,
  'paper-box-packaging-hot-stamping-foil-guide': images.paperCartonPackaging,
  'hot-stamping-troubleshooting': images.troubleshooting,
  'uv-cold-foil-troubleshooting': images.labelColdFoil,
  'hot-foil-vs-cold-foil-vs-holographic': images.processComparison,
  'cosmetic-packaging-foil-guide': images.cosmeticPackaging,
  'hot-stamping-foil-structure-selection-guide': images.sourceRollSizeSpecification,
  'cosmetic-packaging-hot-stamping-troubleshooting': images.sourceCosmeticPackagingDisplay,
  'hot-foil-vs-cold-foil-cosmetic-packaging': images.processComparison,
  'hot-stamping-foil-substrate-compatibility-and-compliance': images.substrateCompatibility,
  'hot-stamping-sampling-checklist': images.sampling,
  'hot-stamping-foil-community-qa-citation-guide': images.sampling,
  'hot-stamping-foil-buyer-questions': images.procurementSpecifications,
  'hot-stamping-transfer-foil-product-introduction': images.sourceMetallicFoilRollLibrary,
};

export const resolveGuideImageAsset = (slug: string): GuideImageAsset =>
  covers[slug] ?? images.selection;

function supportingImages(slug: string) {
  if (/logistics|moq|roll-width|foil-web-tension|batch|procurement|buyer-questions/.test(slug)) {
    return [images.procurementSpecifications, images.sourceRollSizeSpecification, images.sourceShippingPackagingRolls, images.sourceMetallicFoilRollLibrary];
  }
  if (/glass-container|cosmetic|\babs\b/.test(slug)) {
    return [images.cosmeticPackaging, images.substrateCompatibility, images.troubleshooting, images.sourceCosmeticPackagingDisplay];
  }
  if (/leather/.test(slug)) {
    return [images.sourceMultiApplicationPackagingSamples, images.substrateCompatibility, images.sampling, images.troubleshooting];
  }
  if (/wine-|gift-|paper-box|paperboard|carton-board|emboss|textured-paper/.test(slug)) {
    return [images.paperCartonPackaging, images.sourceGoldFloralPaperSample, images.sourceGiftPackagingSamples, images.sourcePremiumPackagingSamples];
  }
  if (/label|narrow-web|cold-foil-troubleshooting|cold-foil-transfer/.test(slug)) {
    return [images.labelColdFoil, images.troubleshooting, images.sourceHolographicLabelPrintSample, images.substrateCompatibility];
  }
  if (/hot-foil-vs|holographic|digital-|toner-/.test(slug)) {
    return [images.processComparison, images.labelColdFoil, images.sourceHolographicLabelPrintSample, images.sampling];
  }
  if (/troubleshooting|sampling|compatibility|qa-/.test(slug)) {
    return [images.troubleshooting, images.sampling, images.substrateCompatibility, images.sourceGoldFloralPaperSample];
  }
  return [images.selection, images.sourceMetallicFoilRollLibrary, images.substrateCompatibility, images.procurementSpecifications];
}

export function resolveGuideInlineImageAssets(slug: string, cover = resolveGuideImageAsset(slug).src) {
  return supportingImages(slug).filter(image => image.src !== cover).slice(0, 3);
}
