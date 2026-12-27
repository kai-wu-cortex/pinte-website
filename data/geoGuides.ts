export type GuideLang = 'cn' | 'en';

export interface GeoGuide {
  slug: string;
  priority: number;
  title: Record<GuideLang, string>;
  metaDescription: Record<GuideLang, string>;
  search?: Record<GuideLang, { title: string; description: string }>;
  primaryKeyword: Record<GuideLang, string>;
  secondaryKeywords: Record<GuideLang, string[]>;
  audience: Record<GuideLang, string>;
  answer: Record<GuideLang, string>;
  factors: Array<{
    label: Record<GuideLang, string>;
    guidance: Record<GuideLang, string>;
  }>;
  selectionTable?: Array<{
    factor: Record<GuideLang, string>;
    confirm: Record<GuideLang, string>;
    why: Record<GuideLang, string>;
    ask: Record<GuideLang, string>;
  }>;
  processNotes?: Array<{
    title: Record<GuideLang, string>;
    body: Record<GuideLang, string>;
  }>;
  articleSections?: Array<{
    title: Record<GuideLang, string>;
    body: Record<GuideLang, string[]>;
    bullets?: Record<GuideLang, string[]>;
  }>;
  substrateFit: Array<{
    substrate: Record<GuideLang, string>;
    recommendedFoil: { en: string; cn: string; product?: string };
    note: Record<GuideLang, string>;
  }>;
  troubleshooting: Array<{
    issue: Record<GuideLang, string>;
    likelyCause: Record<GuideLang, string>;
    action: Record<GuideLang, string>;
  }>;
  samplingChecklist: Record<GuideLang, string[]>;
  faqs: Array<{
    question: Record<GuideLang, string>;
    answer: Record<GuideLang, string>;
  }>;
  buyerQuestions?: Array<{
    scenario: Record<GuideLang, string>;
    question: Record<GuideLang, string>;
    concern: Record<GuideLang, string>;
    answer: Record<GuideLang, string>;
  }>;
  datePublished?: string;
  dateModified?: string;
  worksheet?: 'hot-stamping' | 'uv-cold-foil';
  sourceReferences?: Array<{
    label: string;
    title: string;
    titleCn?: string;
    url: string;
  }>;
  relatedRoutes: string[];
}

export const GEO_GUIDES: GeoGuide[] = [
  {
    slug: 'hot-stamping-foil-buying-guide',
    dateModified: '2026-12-26',
    priority: 1,
    title: {
      en: 'Hot Stamping Foil Buying Guide: How to Choose Foil for Paper, Plastic, and Leather',
      cn: '烫金膜采购指南：纸张、塑料、皮革底材如何选择',
    },
    metaDescription: {
      en: 'A practical B2B buying guide for choosing hot stamping foil by substrate, application, stamping parameters, sample testing, and supplier risk.',
      cn: '面向包装厂、印刷厂和皮具厂的烫金膜采购指南，按底材、用途、参数、打样测试和供应商风险选择合适烫金箔。',
    },
    primaryKeyword: {
      en: 'hot stamping foil buying guide',
      cn: '烫金膜采购指南',
    },
    secondaryKeywords: {
      en: ['how to choose hot stamping foil', 'hot stamping foil for paper', 'hot stamping foil for plastic', 'leather hot stamping foil'],
      cn: ['烫金膜怎么选', '纸张烫金膜', '塑料烫金膜', '皮革烫金膜'],
    },
    audience: {
      en: 'Packaging converters, print factories, gift box makers, cosmetics packaging buyers, label printers, and leather goods manufacturers.',
      cn: '包装厂、印刷厂、礼盒厂、化妆品包材采购、标签印刷厂和皮具工厂。',
    },
    answer: {
      en: 'Choose hot stamping foil by matching the foil adhesive layer to the substrate first, then validate temperature, pressure, dwell time, release, edge sharpness, and adhesion through sampling. For B2B procurement, do not buy by color alone: confirm substrate, machine type, stamping area, post-treatment, compliance needs, roll width, MOQ, and supplier sample support before bulk ordering.',
      cn: '采购烫金膜时，应先按底材匹配胶层，再通过打样确认温度、压力、停留时间、离型、边缘清晰度和附着力。B2B 采购不要只看颜色，批量下单前必须确认底材、设备类型、烫印面积、后处理要求、环保认证、宽幅、起订量和供应商打样能力。',
    },
    factors: [
      {
        label: { en: 'Substrate match', cn: '底材匹配' },
        guidance: { en: 'Paper, plastic, leather, UV varnish, and textured boards need different adhesive/release behavior.', cn: '纸张、塑料、皮革、UV 光油和纹理纸需要不同的胶层和离型表现。' },
      },
      {
        label: { en: 'Stamping parameters', cn: '烫印参数' },
        guidance: { en: 'Use supplier ranges as a starting point, then tune heat, pressure, speed, and dwell time on the real substrate.', cn: '供应商参数只能作为起点，最终要在真实底材上调试温度、压力、速度和停留时间。' },
      },
      {
        label: { en: 'Procurement risk', cn: '采购风险' },
        guidance: { en: 'Ask for sample rolls, color cards, test reports, width options, and repeat-order stability before bulk purchase.', cn: '批量采购前索取样卷、色卡、测试报告、分切宽幅选项和复购批次稳定性说明。' },
      },
    ],
    substrateFit: [
      { substrate: { en: 'Textured paper / rough board', cn: '粗纹纸 / 粗糙纸板' }, recommendedFoil: { en: 'PK Brown Back Series', cn: 'PK 咖啡底系列', product: 'category/PK' }, note: { en: 'Higher filling and anti-oxidation performance for uneven or heavy-ink surfaces.', cn: '适合不平整和重油墨表面，填充性与抗氧化表现更稳。' } },
      { substrate: { en: 'ABS, PS, PVC, acrylic, cosmetic plastic', cn: 'ABS、PS、PVC、亚克力、化妆品塑胶' }, recommendedFoil: { en: 'PC Plastic/Cold Foils', cn: 'PC 塑胶烫印与冷烫系列', product: 'category/PC' }, note: { en: 'Use plastic-grade foil and validate alcohol resistance for cosmetic packaging.', cn: '需使用塑胶专用箔，并验证化妆品包装常见耐酒精要求。' } },
      { substrate: { en: 'Colored card, gift box paper, leatherette', cn: '彩色卡纸、礼盒纸、充皮纸' }, recommendedFoil: { en: 'PL/PY Pigment Foils', cn: 'PL/PY 颜料箔', product: 'category/PLPY' }, note: { en: 'Pigment foil helps when opaque color coverage is more important than metallic shine.', cn: '当高遮盖纯色比金属光泽更重要时，优先考虑颜料箔。' } },
      { substrate: { en: 'UV varnish / digital enhancement layer', cn: 'UV 光油 / 数码增效层' }, recommendedFoil: { en: 'Digital Cold Foil', cn: '数码冷烫膜', product: 'category/DIGITAL' }, note: { en: 'Best for short-run, variable, or plate-free enhancement jobs.', cn: '适合短单、可变数据和免制版增效工艺。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Poor adhesion or foil peeling', cn: '附着不牢或掉金' }, likelyCause: { en: 'Wrong adhesive layer, low pressure, insufficient heat, contaminated substrate.', cn: '胶层不匹配、压力不足、温度不够或底材表面污染。' }, action: { en: 'Raise pressure gradually, clean substrate, test plastic/paper-specific foil, and run tape adhesion checks.', cn: '逐步提高压力，清洁底材，测试纸张/塑胶专用箔，并做胶带附着力测试。' } },
      { issue: { en: 'Blurred edge or filling in fine lines', cn: '边缘发糊或细线糊版' }, likelyCause: { en: 'Too much heat, excessive dwell time, soft die, or oversized stamping area.', cn: '温度过高、停留时间过长、版材偏软或大面积烫印压力不均。' }, action: { en: 'Lower temperature, shorten dwell time, check die flatness, and split large solid areas if needed.', cn: '降低温度、缩短停留时间、检查版面平整度，必要时拆分大面积实地。' } },
      { issue: { en: 'Incomplete transfer on rough surfaces', cn: '粗糙表面转移不完整' }, likelyCause: { en: 'Foil cannot fill texture valleys or pressure is uneven.', cn: '箔层无法填满纹理凹位，或压力分布不均。' }, action: { en: 'Use PK rough-surface foil, increase pressure carefully, and confirm pad/die support.', cn: '改用 PK 粗面专用箔，谨慎提高压力，并确认垫版和烫版支撑。' } },
    ],
    samplingChecklist: {
      en: ['Send the actual substrate, ink/lamination details, and stamping artwork.', 'Test 3-5 temperature points and record pressure, dwell time, and machine speed.', 'Check adhesion, rub resistance, edge sharpness, and color consistency after cooling.', 'Confirm roll width, roll length, core size, MOQ, and repeat-order batch tolerance.'],
      cn: ['寄送真实底材、油墨/覆膜信息和烫印图稿。', '测试 3-5 个温度点，并记录压力、停留时间和机器速度。', '冷却后检查附着力、耐摩擦、边缘清晰度和颜色一致性。', '确认宽幅、卷长、卷芯、起订量和复购批次容差。'],
    },
    faqs: [
      { question: { en: 'Can one hot stamping foil work on every substrate?', cn: '一种烫金膜能适配所有底材吗？' }, answer: { en: 'No. A foil that works on coated paper may fail on plastic or textured leather because adhesive and release layers behave differently.', cn: '不能。铜版纸上好用的箔，在塑胶或纹理皮革上可能因胶层和离型差异而失效。' } },
      { question: { en: 'Should I choose foil by color first?', cn: '采购时应该先按颜色选吗？' }, answer: { en: 'Color matters, but substrate and process fit should come first. After the correct series is chosen, select color and finish.', cn: '颜色重要，但应先确认底材和工艺匹配，再选择颜色与表面效果。' } },
      { question: { en: 'What should I send for sampling?', cn: '打样需要提供什么？' }, answer: { en: 'Send real substrate sheets or parts, ink/lamination details, artwork size, machine type, and expected durability tests.', cn: '建议提供真实底材或工件、油墨/覆膜信息、图稿尺寸、设备类型和预期耐性测试。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'KURZ: Hot stamping process and applications', titleCn: 'KURZ：热烫工艺与应用', url: 'https://www.kurz-graphics.com/en/hot-stamping/faq-hot-stamping/' },
      { label: '2', title: 'PostPress: Troubleshooting paper stocks and coatings', titleCn: 'PostPress：纸张与涂层加工难题', url: 'https://postpressmag.com/articles/2021/working-through-challenges-with-todays-paper-stocks-and-coatings/' },
      { label: '3', title: 'Plastics Decorating: Foils, dies and machines for molded parts', titleCn: 'Plastics Decorating：塑料件的烫印材料、模具与机台', url: 'https://plasticsdecorating.com/articles/2024/hot-stamping-plastic-parts-working-with-foils-dies-and-machines/' },
    ],
    relatedRoutes: ['products/category/PK', 'products/category/PC', 'products/category/PLPY', 'quote'],
  },
  {
    slug: 'paper-box-packaging-hot-stamping-foil-guide',
    priority: 1,
    title: {
      en: 'Hot Stamping Foil Buying Guide for Paper Box Packaging',
      cn: '纸盒彩盒包装烫金膜采购指南',
    },
    metaDescription: {
      en: 'Learn how to choose hot stamping foil for paper boxes, gift boxes, cosmetic packaging, and printed cartons. Compare substrates, foil types, stamping parameters, common problems, and sample testing steps.',
      cn: '了解纸盒、彩盒、礼盒、化妆品盒和印刷纸盒如何选择烫金膜，覆盖底材适配、烫金膜类型、工艺参数、常见问题和打样测试步骤。',
    },
    primaryKeyword: {
      en: 'hot stamping foil for paper box packaging',
      cn: '纸盒包装烫金膜',
    },
    secondaryKeywords: {
      en: ['hot stamping foil for paper boxes', 'foil for folding cartons', 'foil for gift boxes', 'foil for cosmetic boxes', 'printed carton foil stamping'],
      cn: ['纸盒彩盒烫金膜', '礼盒烫金箔', '化妆品盒烫金膜', '印刷纸盒烫金', '纸张烫金箔'],
    },
    audience: {
      en: 'Overseas packaging factories, printing factories, gift box makers, cosmetic packaging converters, and procurement teams buying foil for paper-based packaging.',
      cn: '采购纸盒彩盒、礼盒、化妆品盒和印刷纸盒烫金材料的海外包装厂、印刷厂、礼盒厂、化妆品包材厂和采购团队。',
    },
    answer: {
      en: 'When buying hot stamping foil for paper box packaging, do not choose by gold or silver color alone. Match the foil to the paper surface, printing ink or varnish, lamination, stamping machine, die design, temperature, pressure, dwell time, and final durability requirements. Before bulk ordering, confirm substrate type, foil release behavior, adhesive strength, edge definition, overprintability, roll specification, and sample test results on the actual production paper.',
      cn: '采购纸盒彩盒包装用烫金膜时，不能只按金色或银色下单。应同时匹配纸张表面、印刷油墨或光油、覆膜、烫印设备、烫版设计、温度、压力、停留时间和最终耐性要求。批量下单前，需要在真实生产纸张上确认底材类型、离型表现、附着力、边缘清晰度、可过印性、卷料规格和打样测试结果。',
    },
    factors: [
      {
        label: { en: 'Foil-substrate-process match', cn: '箔材、底材与工艺匹配' },
        guidance: { en: 'Final performance depends on foil, paper, ink, varnish, die, machine condition, and stamping settings working together.', cn: '最终效果取决于烫金膜、纸张、油墨、光油、烫版、设备状态和烫印参数的整体匹配。' },
      },
      {
        label: { en: 'Artwork and release behavior', cn: '图案与离型表现' },
        guidance: { en: 'Fine text needs clean release and sharp edges; large solid blocks need stable coverage, gloss, and adhesion.', cn: '细小文字需要干净离型和清晰边缘，大面积实地需要稳定覆盖、光泽和附着力。' },
      },
      {
        label: { en: 'Test result before price', cn: '测试结果优先于单价' },
        guidance: { en: 'A cheaper foil that causes missing transfer, peeling, downtime, or rework can cost more than a properly matched grade.', cn: '导致转移不全、掉金、停机或返工的低价箔，实际成本可能高于匹配正确的型号。' },
      },
    ],
    selectionTable: [
      {
        factor: { en: 'Paper substrate', cn: '纸张底材' },
        confirm: { en: 'White card, art paper, coated paper, kraft paper, textured paper, laminated paper, or printed paper.', cn: '白卡纸、铜版纸、涂布纸、牛皮纸、特种纸、覆膜纸或已印刷纸。' },
        why: { en: 'Different surfaces have different smoothness, absorbency, and adhesion behavior.', cn: '不同表面的平滑度、吸收性和附着表现不同。' },
        ask: { en: 'Which foil grade do you recommend for this exact paper or laminated surface?', cn: '这个具体纸张或覆膜表面推荐哪个烫金膜型号？' },
      },
      {
        factor: { en: 'Surface treatment', cn: '表面处理' },
        confirm: { en: 'Unprinted paper, ink-printed paper, UV varnish, water-based varnish, matte lamination, or gloss lamination.', cn: '未印刷纸、油墨印刷纸、UV 光油、水性光油、哑膜或亮膜。' },
        why: { en: 'Ink, varnish, and lamination can change foil adhesion and release performance.', cn: '油墨、光油和覆膜会改变烫金膜附着与离型表现。' },
        ask: { en: 'Can this foil stamp on printed, varnished, or OPP-laminated paper?', cn: '这款膜能否烫印在已印刷、上光或 OPP 覆膜纸上？' },
      },
      {
        factor: { en: 'Stamping area', cn: '烫印面积' },
        confirm: { en: 'Fine lines, small text, large solid blocks, borders, or mixed artwork.', cn: '细线、小字、大面积实地、边框或混合图案。' },
        why: { en: 'Fine details need clean release; large areas need stable coverage and gloss.', cn: '精细图案需要干净离型，大面积需要稳定覆盖和光泽。' },
        ask: { en: 'Do you have separate grades for fine-detail and large-area stamping?', cn: '是否有适合精细图案和大面积烫印的不同型号？' },
      },
      {
        factor: { en: 'Machine type', cn: '设备类型' },
        confirm: { en: 'Flatbed, platen, cylinder, rotary, or roll-on hot stamping machine.', cn: '平压、圆压、自动模切烫金、轮转或滚烫设备。' },
        why: { en: 'Machine type affects pressure distribution, speed, and dwell time.', cn: '设备类型影响压力分布、速度和停留时间。' },
        ask: { en: 'What starting temperature, pressure, and dwell time do you recommend?', cn: '建议的起始温度、压力和停留时间是多少？' },
      },
      {
        factor: { en: 'Die material and design', cn: '烫版材料与设计' },
        confirm: { en: 'Magnesium, copper, brass, CNC die, embossing die, or combination die.', cn: '镁版、铜版、黄铜版、CNC 版、凹凸版或组合版。' },
        why: { en: 'Die quality affects edge sharpness and heat transfer.', cn: '烫版质量影响边缘清晰度和热传导。' },
        ask: { en: 'Is this foil suitable for fine logos or foil-plus-embossing work?', cn: '这款膜是否适合精细 Logo 或烫金加凹凸工艺？' },
      },
      {
        factor: { en: 'Foil finish', cn: '烫金膜效果' },
        confirm: { en: 'Metallic gold, silver, rose gold, matte gold, pigment foil, holographic foil, or brushed effect.', cn: '亮金、亮银、玫瑰金、哑金、颜料箔、镭射箔或拉丝效果。' },
        why: { en: 'Different finishes use different coating structures and release behavior.', cn: '不同效果对应不同涂层结构和离型表现。' },
        ask: { en: 'Can you provide a color card and stamped samples on similar paper?', cn: '能否提供色卡和相似纸张上的烫印样？' },
      },
      {
        factor: { en: 'Adhesion and durability', cn: '附着力与耐性' },
        confirm: { en: 'Tape test, rub test, alcohol resistance, scratch resistance, and crease test.', cn: '胶带测试、耐磨测试、耐酒精、耐刮和折线测试。' },
        why: { en: 'Cosmetic boxes, gift boxes, and wine boxes often require handling durability.', cn: '化妆品盒、礼盒和酒盒通常需要更高搬运耐性。' },
        ask: { en: 'What tests should we run before mass production?', cn: '量产前建议做哪些测试？' },
      },
      {
        factor: { en: 'Overprinting or varnishing', cn: '过印或后上光' },
        confirm: { en: 'Whether CMYK, UV varnish, or protective coating will be applied after stamping.', cn: '烫金后是否还要 CMYK 印刷、UV 上光或保护涂层。' },
        why: { en: 'Some packaging designs require printing or coating over foil.', cn: '部分包装设计需要在烫金层上继续印刷或上光。' },
        ask: { en: 'Is this foil overprintable or suitable for post-varnishing?', cn: '这款膜是否可过印或适合后上光？' },
      },
      {
        factor: { en: 'Compliance and sustainability', cn: '合规与环保' },
        confirm: { en: 'Recyclability, PET carrier handling, heavy metal restrictions, and compliance documents.', cn: '可回收性、PET 基膜处理、重金属限制和合规文件。' },
        why: { en: 'Brand owners increasingly ask about packaging sustainability and material safety.', cn: '品牌方越来越关注包装环保和材料安全。' },
        ask: { en: 'Can you provide compliance or sustainability information?', cn: '能否提供合规或环保相关资料？' },
      },
      {
        factor: { en: 'Roll specification', cn: '卷料规格' },
        confirm: { en: 'Width, length, core size, slitting tolerance, and winding quality.', cn: '宽幅、卷长、卷芯、分切公差和收卷质量。' },
        why: { en: 'Wrong roll size can cause waste, wrinkles, or machine feeding issues.', cn: '卷料规格不匹配会造成浪费、起皱或走料问题。' },
        ask: { en: 'Can you slit rolls to our machine width?', cn: '能否按我们的设备宽幅分切？' },
      },
    ],
    processNotes: [
      {
        title: { en: 'What hot stamping foil does on paper boxes', cn: '烫金膜在纸盒包装上的作用' },
        body: { en: 'Hot stamping foil transfers metallic, pigment, holographic, or special decorative effects onto folding cartons, rigid boxes, cosmetic boxes, wine boxes, gift boxes, labels, logos, borders, patterns, and security marks.', cn: '烫金膜可把金属、颜料、镭射或特殊装饰效果转移到折叠纸盒、精品盒、化妆品盒、酒盒、礼盒、标签、Logo、边框、图案和防伪标识上。' },
      },
      {
        title: { en: 'Foil structure and transfer logic', cn: '烫金膜结构与转移逻辑' },
        body: { en: 'A typical foil includes a PET carrier, release layer, color or lacquer layer, metallized aluminum layer, and adhesive layer. Heat and pressure activate the release and adhesive layers so the decorative coating transfers to the paper surface.', cn: '典型烫金膜包含 PET 基膜、离型层、色层或清漆层、真空镀铝层和胶层。烫印时温度和压力激活离型层与胶层，使装饰层转移到纸张表面。' },
      },
      {
        title: { en: 'Temperature, pressure, dwell time, and speed', cn: '温度、压力、停留时间与速度' },
        body: { en: 'Low temperature or short dwell time may cause incomplete transfer; excessive temperature, pressure, or dwell time can dull gloss, blur edges, crush paper, or spread adhesive. Automatic production speed must be balanced with die temperature and pressure.', cn: '温度过低或停留时间过短会导致转移不完整；温度、压力或停留时间过高会造成光泽变暗、边缘发糊、纸面压伤或胶层扩散。自动生产速度必须与版温和压力平衡。' },
      },
      {
        title: { en: 'Hot foil or cold foil for paper packaging', cn: '纸盒包装选热烫还是冷烫' },
        body: { en: 'Hot foil is usually preferred for premium metallic finish, tactile impression, crisp logos, and luxury packaging effects. Cold foil is useful when inline printing speed, CMYK overprinting, no metal die cost, or large production efficiency is more important.', cn: '热烫通常适合高端金属质感、触感、清晰 Logo 和精品包装效果。冷烫更适合联机印刷速度、CMYK 套印、免金属烫版成本或大批量效率更重要的场景。' },
      },
    ],
    substrateFit: [
      { substrate: { en: 'White card / SBS board', cn: '白卡纸 / SBS 纸板' }, recommendedFoil: { en: 'General metallic hot stamping foil for paper packaging', cn: '纸盒包装通用金属热烫箔' }, note: { en: 'Usually stable, but ink or varnish can affect adhesion; test logo, small text, and large solid areas.', cn: '通常较稳定，但油墨或光油会影响附着；需测试 Logo、小字和大面积实地。' } },
      { substrate: { en: 'Coated art paper', cn: '铜版纸 / 涂布纸' }, recommendedFoil: { en: 'High-gloss metallic foil with clean release', cn: '离型干净的高光金属箔' }, note: { en: 'Smooth surfaces can show pinholes or pressure marks if settings are wrong; check brightness and edges.', cn: '平滑表面参数不当时易出现针孔或压痕；重点检查亮度和边缘。' } },
      { substrate: { en: 'Uncoated kraft paper', cn: '未涂布牛皮纸' }, recommendedFoil: { en: 'Stronger adhesive grade or rough-paper foil', cn: '强附着型号或粗面纸专用箔' }, note: { en: 'Rough fibers can cause incomplete transfer; test pressure and dwell time carefully.', cn: '粗纤维可能导致转移不完整；需谨慎测试压力和停留时间。' } },
      { substrate: { en: 'Textured specialty paper', cn: '纹理特种纸' }, recommendedFoil: { en: 'PK Brown Back Series', cn: 'PK 咖啡底系列', product: 'category/PK' }, note: { en: 'Deep texture can create missing spots; always test the real material, not a flat substitute.', cn: '深纹理可能出现漏烫；必须测试真实材料，不只测平整样纸。' } },
      { substrate: { en: 'UV-printed paper', cn: 'UV 印刷纸' }, recommendedFoil: { en: 'Foil compatible with UV ink or UV varnish surfaces', cn: '适配 UV 油墨或 UV 光油表面的箔' }, note: { en: 'Poor surface energy may cause peeling; run tape and rub tests after stamping.', cn: '表面能不合适会掉金；烫后做胶带和耐磨测试。' } },
      { substrate: { en: 'Water-based varnished paper', cn: '水性上光纸' }, recommendedFoil: { en: 'Paper foil with adhesion to coated surfaces', cn: '适配涂布面的纸用烫金膜' }, note: { en: 'Varnish formulation may block adhesion; compare varnished and unvarnished samples.', cn: '光油配方可能影响附着；对比上光与未上光样。' } },
      { substrate: { en: 'Matte laminated paper', cn: '哑膜覆膜纸' }, recommendedFoil: { en: 'Foil grade for matte OPP/PET lamination', cn: '哑面 OPP/PET 覆膜纸适配型号' }, note: { en: 'Low adhesion can cause peeling or dull effect; run cross-cut tape and rub tests.', cn: '低附着可能导致掉金或光泽发暗；需做百格胶带和耐磨测试。' } },
      { substrate: { en: 'Gloss laminated paper', cn: '亮膜覆膜纸' }, recommendedFoil: { en: 'Foil for glossy OPP or film-laminated paper', cn: '亮面 OPP 或覆膜纸用箔' }, note: { en: 'Slippery surface may cause incomplete transfer; test pressure, temperature, and adhesion.', cn: '表面较滑可能转移不完整；需测试压力、温度和附着力。' } },
      { substrate: { en: 'Embossed rigid box paper', cn: '压纹精品盒纸' }, recommendedFoil: { en: 'Foil for embossing or combination stamping', cn: '压凸或烫凸一体工艺用箔' }, note: { en: 'Cracking or broken lines may appear after embossing, creasing, or folding.', cn: '凹凸、压痕或折叠后可能开裂或断线。' } },
      { substrate: { en: 'Metallic paperboard', cn: '金银卡纸 / 金属纸板' }, recommendedFoil: { en: 'Special foil or pigment foil depending on contrast', cn: '按对比度选特种箔或颜料箔' }, note: { en: 'Main risks are low contrast, poor visibility, or surface incompatibility; check color contrast and adhesion.', cn: '主要风险是对比度低、可视性差或表面不兼容；重点检查颜色对比和附着。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Incomplete foil transfer', cn: '转移不完整' }, likelyCause: { en: 'Low temperature, insufficient pressure, short dwell time, wrong foil grade, or rough paper surface.', cn: '温度低、压力不足、停留时间短、型号不匹配或纸面粗糙。' }, action: { en: 'Increase temperature or pressure gradually, test a stronger adhesive foil, and check paper smoothness.', cn: '逐步提高温度或压力，测试更强附着型号，并检查纸面平滑度。' } },
      { issue: { en: 'Foil peels off after stamping', cn: '烫后掉金' }, likelyCause: { en: 'Poor adhesion to ink, varnish, or laminated surface; wrong adhesive layer; surface contamination.', cn: '对油墨、光油或覆膜表面附着差，胶层不匹配或表面污染。' }, action: { en: 'Test on actual printed or varnished paper, run tape tests, and switch to foil for coated or laminated paper.', cn: '在真实印刷或上光纸上测试，做胶带测试，并改用适合涂布或覆膜纸的型号。' } },
      { issue: { en: 'Blurry edges or thickened lines', cn: '边缘发糊或线条变粗' }, likelyCause: { en: 'Temperature, pressure, or dwell time is too high; release behavior is too soft.', cn: '温度、压力或停留时间过高，或离型过软。' }, action: { en: 'Reduce heat or pressure, use cleaner-release foil, and check die sharpness.', cn: '降低温度或压力，改用离型更干净的型号，并检查烫版锐度。' } },
      { issue: { en: 'Pinholes or missing spots in solid areas', cn: '大面积针孔或漏烫' }, likelyCause: { en: 'Uneven pressure, rough paper texture, dirty die, or unstable foil tension.', cn: '压力不均、纸面粗糙、烫版脏污或张力不稳。' }, action: { en: 'Clean the die, balance pressure, and test a large-area foil grade.', cn: '清洁烫版，平衡压力，并测试适合大面积的型号。' } },
      { issue: { en: 'Dull metallic gloss', cn: '金属光泽发暗' }, likelyCause: { en: 'Excessive heat, unsuitable foil finish, rough surface, or overpressure.', cn: '温度过高、效果不匹配、表面粗糙或压力过大。' }, action: { en: 'Reduce temperature, test high-gloss foil, and compare on smoother paper.', cn: '降低温度，测试高光型号，并在更平滑纸面上对比。' } },
      { issue: { en: 'Dirty background or flying foil', cn: '底脏或飞金' }, likelyCause: { en: 'Release layer is too easy, static electricity, excessive heat or pressure.', cn: '离型过松、静电、温度或压力过高。' }, action: { en: 'Reduce temperature, check foil storage, adjust tension, and clean the machine.', cn: '降低温度，检查储存条件，调整张力并清洁设备。' } },
      { issue: { en: 'Color inconsistency', cn: '颜色不一致' }, likelyCause: { en: 'Different foil batches, unstable temperature, or inconsistent substrate color.', cn: '烫金膜批次不同、温度不稳或底材颜色不一致。' }, action: { en: 'Use approved color standards, check batch numbers, and test with instruments when needed.', cn: '使用确认色样，检查批号，必要时用仪器测试。' } },
      { issue: { en: 'Cracking after folding or creasing', cn: '折叠或压痕后开裂' }, likelyCause: { en: 'Foil is too close to crease line, adhesion is weak, or coating is brittle.', cn: '烫印区域太靠近折线、附着弱或涂层偏脆。' }, action: { en: 'Move foil away from crease lines, test after folding, and choose a more flexible grade.', cn: '避开折线位置，折叠后测试，并选择更柔韧的型号。' } },
      { issue: { en: 'Poor overprint or varnish adhesion', cn: '过印或上光附着差' }, likelyCause: { en: 'Foil surface is not designed for overprinting or is incompatible with UV ink/varnish.', cn: '箔表面不适合过印，或与 UV 油墨/光油不兼容。' }, action: { en: 'Use overprintable foil and test ink or varnish adhesion before production.', cn: '使用可过印型号，并在量产前测试油墨或光油附着。' } },
      { issue: { en: 'Registration shift', cn: '套位偏移' }, likelyCause: { en: 'Machine feeding issue, foil tension problem, paper movement, or die setup error.', cn: '设备走纸、箔张力、纸张移动或烫版安装问题。' }, action: { en: 'Check machine registration, foil tension, and sheet feeding stability.', cn: '检查设备套准、箔张力和纸张输送稳定性。' } },
    ],
    samplingChecklist: {
      en: [
        'Send the supplier your exact paper board, printed sheet, varnished sheet, or laminated paper.',
        'Share machine type, die material, stamping speed, starting temperature, pressure range, roll width, and artwork size.',
        'Test at least three artwork types: one fine-detail logo, one small text area, and one large solid foil block.',
        'Run a controlled parameter matrix instead of testing only one temperature and pressure.',
        'Inspect edge sharpness, missing spots, pinholes, gloss, color tone, background cleanliness, and foil waste release.',
        'Run tape pull, cross-cut tape, or rub testing to verify adhesion.',
        'Test folding, creasing, die-cutting, varnishing, packing, and transport simulation after stamping.',
        'Confirm color code, roll width, roll length, core size, slitting tolerance, MOQ, lead time, packing method, and batch consistency policy.',
      ],
      cn: [
        '向供应商提供真实纸板、印刷纸、上光纸或覆膜纸。',
        '说明设备类型、烫版材料、烫印速度、起始温度、压力范围、卷料宽幅和图案尺寸。',
        '至少测试三类图案：精细 Logo、小字和大面积实地。',
        '做受控参数矩阵，不要只测试一个温度和压力点。',
        '检查边缘清晰度、漏点、针孔、光泽、色调、底脏和废箔离型。',
        '用胶带拉力、百格胶带或耐磨测试验证附着力。',
        '烫后测试折叠、压痕、模切、上光、包装和运输模拟。',
        '确认色号、宽幅、卷长、卷芯、分切公差、起订量、交期、包装方式和批次一致性政策。',
      ],
    },
    faqs: [
      { question: { en: 'Is hot stamping foil the same as hot stamping paper or electro-aluminum foil?', cn: '烫金膜、烫金纸和电化铝是同一种产品吗？' }, answer: { en: 'In packaging sourcing, these terms are often used for similar transfer materials. The exact product should be confirmed by structure, application, substrate, and machine process.', cn: '在包装采购语境中，这些词经常指类似的转移材料。实际产品应按结构、用途、底材和设备工艺确认。' } },
      { question: { en: 'What foil is best for paper box packaging?', cn: '纸盒包装用哪种烫金膜最好？' }, answer: { en: 'For standard paper boxes, use metallic hot stamping foil designed for paper or printed paper. For coated, varnished, or laminated paper, choose a grade tested for that exact surface.', cn: '普通纸盒可用纸张或印刷纸专用金属烫金膜；涂布、上光或覆膜纸需选择已在对应表面验证过的型号。' } },
      { question: { en: 'Can one foil work for both fine text and large solid areas?', cn: '一种膜能同时适合细字和大面积实地吗？' }, answer: { en: 'Sometimes, but not always. Fine details need clean release and sharp edges, while large solid areas need stable coverage, gloss, and adhesion. Test both artwork types before bulk ordering.', cn: '有时可以，但不能默认。精细图案需要干净离型和清晰边缘，大面积需要稳定覆盖、光泽和附着。批量前应同时测试两类图案。' } },
      { question: { en: 'Why does foil peel off after stamping?', cn: '为什么纸盒烫金后会掉金？' }, answer: { en: 'Peeling may come from low temperature, insufficient pressure, wrong adhesive layer, incompatible ink or varnish, contaminated paper, or poor surface treatment. Testing on the actual printed or laminated sheet is essential.', cn: '掉金可能来自温度低、压力不足、胶层不匹配、油墨或光油不兼容、纸面污染或表面处理不佳。必须在真实印刷或覆膜纸上测试。' } },
      { question: { en: 'Why does my stamped logo look blurry?', cn: '为什么烫金 Logo 边缘发糊？' }, answer: { en: 'Blurry edges usually come from excessive heat, excessive pressure, long dwell time, soft release behavior, dirty die, or unsuitable foil coating thickness.', cn: '边缘发糊通常来自温度过高、压力过大、停留时间过长、离型偏软、烫版脏污或涂层厚度不适合。' } },
      { question: { en: 'Can hot stamping foil be used on matte laminated paper?', cn: '哑膜覆膜纸可以烫金吗？' }, answer: { en: 'Yes, but it requires a grade suitable for matte OPP, PET, or laminated paper. Matte lamination often has lower adhesion, so tape and rub tests are strongly recommended.', cn: '可以，但需要适合哑面 OPP、PET 或覆膜纸的型号。哑膜附着通常更难，强烈建议做胶带和耐磨测试。' } },
      { question: { en: 'Can I print or varnish over hot stamping foil?', cn: '烫金后还能印刷或上光吗？' }, answer: { en: 'Some foils are designed to be overprinted or over-varnished, but not all. If your design needs CMYK, UV varnish, or protective coating over foil, ask for an overprintable grade and test adhesion.', cn: '部分烫金膜支持过印或后上光，但不是所有型号都可以。如果设计需要在箔层上印刷、UV 或保护涂层，应选择可过印型号并测试附着。' } },
      { question: { en: 'Is hot stamping foil recyclable on paper packaging?', cn: '纸盒上的烫金膜影响回收吗？' }, answer: { en: 'Transfer finishing can be compatible with paper and cardboard recycling when the decorative layer is very thin and the packaging structure is properly designed. Claims should be verified with supplier documentation and local recycling rules.', cn: '当装饰层很薄且包装结构设计合理时，转移装饰可与纸和纸板回收体系兼容。具体声明应依据供应商文件和当地回收规则确认。' } },
      { question: { en: 'What information should I send before asking for a quotation?', cn: '询价前应该提供哪些信息？' }, answer: { en: 'Send substrate type, paper thickness, surface treatment, artwork, stamping area size, machine type, required roll width, roll length, color, finish, order quantity, and target application.', cn: '建议提供底材类型、纸张厚度、表面处理、图稿、烫印面积、设备类型、所需宽幅、卷长、颜色、效果、数量和应用场景。' } },
      { question: { en: 'Should I buy by price or by test result?', cn: '采购应该看价格还是测试结果？' }, answer: { en: 'For paper box packaging, test result is more important than unit price. A cheaper foil that causes missing transfer, peeling, or downtime can cost more than a properly matched foil.', cn: '纸盒包装用烫金膜应优先看测试结果。造成漏烫、掉金或停机的低价膜，实际成本可能高于匹配正确的型号。' } },
    ],
    sourceReferences: [
      { label: 'S1', title: 'KURZ Hot Stamping', url: 'https://www.kurz-graphics.com/en/hot-stamping/' },
      { label: 'S2', title: 'Ginkgo: Hot Stamping Foil Structure', url: 'https://www.ginkgotech.com.tw/en/faq/Ginkgo-faq-01.html' },
      { label: 'S3', title: 'KURZ Hot Stamping Process PDF', url: 'https://www.kurz-automotive.com/fileadmin/user_upload/Plastic-Decoration/6_Newsroom/4_Downloads/KURZ-Hot-Stamping-Process.pdf' },
      { label: 'S4', title: 'Packaging Impressions: Foiled by Foil', url: 'https://www.packagingimpressions.com/article/foiled-foil-14515/' },
      { label: 'S5', title: 'Ginkgo: Common Foil Stamping Problems', url: 'https://www.ginkgotech.com.tw/en/faq/Ginkgo-faq-06.html' },
      { label: 'S6', title: 'Dragon Foils: Common Hot Stamping Problems', url: 'https://www.dragonfoils.com/article/common-problems-encountered-when-using-hot-stamping-foil.html' },
      { label: 'S7', title: 'Ginkgo: Quality Control and Management', url: 'https://www.ginkgotech.com.tw/en/page/quality-control_management.html' },
      { label: 'S8', title: 'KURZ Transfer Finishes and Sustainability Facts', url: 'https://www.kurzusa.com/sustainability/our-transfer-finishes/' },
      { label: 'S9', title: 'ITW Hot Stamping Foil Data Sheet', url: 'https://4.imimg.com/data4/OI/RE/MY-153538/itw-hot-stamping-foil.pdf' },
      { label: 'S10', title: 'INX: Hot and Cold Foil Printing Techniques', url: 'https://www.inxinternational.com/blog/shelf-appeal/mastering-art-foil-printing-complete-guide-hot-and-cold-techniques' },
    ],
    relatedRoutes: ['products/category/PK', 'products/category/PLPY', 'guides/hot-stamping-foil-buying-guide', 'guides/hot-stamping-sampling-checklist', 'quote'],
  },
  {
    slug: 'hot-stamping-troubleshooting',
    priority: 2,
    worksheet: 'hot-stamping',
    dateModified: '2026-12-26',
    title: { en: 'Hot Stamping Troubleshooting: Peeling, Gaps & Blurred Edges', cn: '烫金不牢、掉金、糊版、断线：按缺陷位置排查' },
    metaDescription: { en: 'Trace foil peeling, missing lines and mottled solids to the die, surface or coating. Compare trial settings with a printable hot stamping test sheet.', cn: '对照废膜、印件和折盒样，区分漏烫、附着不牢与涂层脱落。附热烫试机记录表，便于比较版温、压力和停留时间。' },
    primaryKeyword: { en: 'hot stamping troubleshooting', cn: '烫金故障排查' },
    secondaryKeywords: { en: ['foil peeling', 'poor foil adhesion', 'hot stamping blurry edges'], cn: ['烫金不牢', '烫金掉金', '烫金糊版'] },
    audience: { en: 'Production managers, machine operators, QC teams, and packaging buyers troubleshooting foil defects.', cn: '处理烫印缺陷的生产主管、机长、质检人员和包材采购。' },
    answer: { en: 'Keep the spent carrier and the stamped piece together. If metal remains on the carrier at a missing letter, check contact and transfer first. If the letter looks complete until it is rubbed, check adhesion. If ink or coating comes away as well, test that layer before changing foil.', cn: '把废膜和烫印件配对留样。缺字位置的金属仍留在载膜上，先查接触和转移；刚烫好完整、一擦才掉，先查附着；油墨或涂层也一起被带走，应先测试这一层，再决定是否换箔。' },
    articleSections: [
      {
        title: { en: 'Read the defect before changing a setting', cn: '先看缺陷跟着什么走，再动机台参数' },
        body: {
          en: [
            'Draw a small registration mark on two retained samples. Compare the same corner, the smallest line and a solid under the same light. If the weak spot stays at one die position with a known-good sheet, inspect the die and backing. If it moves with a grain, coating band or mould seam, compare the surface at that location.',
            'On a cap, place the failed and accepted parts in the same orientation. A faint band on the unsupported shoulder may reflect poor contact. Check the nest against the part drawing before increasing load on the entire cap [1, 2].',
            'On a carton, keep one sample flat and put its neighbour through creasing and folding. If the flat sample holds and the folded one breaks exactly at the score, try a change in crease geometry or artwork clearance before ordering a higher-adhesion grade.',
          ],
          cn: [
            '给两张留样标上相同方向，在同一光源下对照边角、最细线和实地区。换上过往合格纸张后，缺陷还固定在相同版位，先查烫版及垫版；若跟着纹理、涂布条带或模具合模线移动，则比较该处表面。',
            '瓶盖按同一方向摆好合格件与不良件。若肩部支撑不足处出现一条浅带，可能是局部接触问题。先按图核对治具，不要直接给整个瓶盖加压 [1, 2]。',
            '纸盒保留一张平样，取相邻张压线折盒。若平样牢固、折后恰好沿压线断裂，先试压线形状或图文避让，再考虑采购附着更强的箔。',
          ],
        },
      },
      {
        title: { en: 'Compare four samples, not two unrelated batches', cn: '用四种组合区分卷料变化和底材变化' },
        body: {
          en: ['If only the latest delivery fails, test the retained roll and new roll on both retained and current stock. Keep tooling and test conditions fixed. If both rolls fail on new stock only, investigate the surface first. If only the new roll fails on both stocks, send the coded pairs to the supplier. If only one combination fails, the interaction matters: do not reject either lot on that comparison alone.'],
          cn: ['若只有新到货的订单异常，用留存箔和新箔，分别烫在旧底材和新底材上，固定治具和检测条件。两种箔都只在新底材上失败，先查表面；新箔在两种底材上都失败，将带编号的对照样交给供应商。只有某一种组合失败，可能是配合问题，不能据此直接判废一整批材料。'],
        },
      },
    ],
    factors: [
      { label: { en: 'Adhesion system', cn: '附着体系' }, guidance: { en: 'Use plastic foil for plastic, rough-surface foil for textured board, and pigment foil when color coverage matters.', cn: '塑胶用塑胶箔，粗糙纸用粗面箔，需要高遮盖纯色时用颜料箔。' } },
      { label: { en: 'Heat-pressure balance', cn: '温度压力平衡' }, guidance: { en: 'High heat can blur edges; low heat can cause incomplete transfer. Pressure must be even across the artwork.', cn: '温度过高容易糊边，温度过低会转移不全；压力必须在图案范围内均匀。' } },
      { label: { en: 'Post-stamping tests', cn: '烫后测试' }, guidance: { en: 'Run tape, rub, alcohol, scratch, and aging checks based on the final package use.', cn: '按最终包装用途做胶带、耐磨、耐酒精、耐刮和老化测试。' } },
    ],
    substrateFit: [
      { substrate: { en: 'Rough paper', cn: '粗糙纸' }, recommendedFoil: { en: 'PK Brown Back Series', cn: 'PK 咖啡底系列', product: 'category/PK' }, note: { en: 'Improves filling and transfer on uneven texture.', cn: '改善纹理凹凸处的填充和转移完整度。' } },
      { substrate: { en: 'Cosmetic plastic', cn: '化妆品塑胶' }, recommendedFoil: { en: 'PC Plastic/Cold Foils', cn: 'PC 塑胶烫印与冷烫系列', product: 'category/PC' }, note: { en: 'Validate cross-cut and alcohol rubbing tests.', cn: '重点验证百格和耐酒精擦拭。' } },
      { substrate: { en: 'Dark colored paper', cn: '深色纸张' }, recommendedFoil: { en: 'PL/PY Pigment Foils', cn: 'PL/PY 颜料箔', product: 'category/PLPY' }, note: { en: 'Opaque pigment helps avoid show-through.', cn: '高遮盖颜料箔可减少底色透出。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Foil peeling after tape test', cn: '胶带测试后掉金' }, likelyCause: { en: 'Adhesive mismatch or insufficient activation.', cn: '胶层不匹配或胶层未充分激活。' }, action: { en: 'Test a substrate-specific foil and increase heat/pressure in small steps.', cn: '测试底材专用箔，并小幅提高温度或压力。' } },
      { issue: { en: 'Broken fine lines', cn: '细线断线' }, likelyCause: { en: 'Low pressure, rough substrate, or die wear.', cn: '压力不足、底材粗糙或烫版磨损。' }, action: { en: 'Check die condition, use rough-surface foil, and optimize pad support.', cn: '检查版面，改用粗面箔，并优化垫版支撑。' } },
      { issue: { en: 'Large-area mottling', cn: '大面积发花' }, likelyCause: { en: 'Uneven pressure or substrate coating variation.', cn: '压力不均或底材涂层差异。' }, action: { en: 'Level the platen, reduce solid area if possible, and request substrate batch testing.', cn: '校平设备，必要时拆分实地面积，并要求底材批次测试。' } },
    ],
    samplingChecklist: { en: ['Record defect photo, substrate batch, foil batch, die temperature, dwell time, pressure, and machine speed.', 'Change one variable per test.', 'Compare two foil series on the same substrate.', 'Approve only after post-stamping durability checks.'], cn: ['记录缺陷照片、底材批次、箔批次、版温、停留时间、压力和速度。', '每次测试只调整一个变量。', '同一底材对比两个箔系列。', '通过烫后耐性测试后再确认。'] },
    faqs: [
      { question: { en: 'Why does foil peel after stamping?', cn: '为什么烫后会掉金？' }, answer: { en: 'Common causes are wrong foil adhesive, low heat, low pressure, short dwell time, or surface contamination.', cn: '常见原因包括箔胶层不匹配、温度低、压力低、停留时间短或底材表面污染。' } },
      { question: { en: 'Why are edges blurry?', cn: '为什么烫金边缘发糊？' }, answer: { en: 'Edges blur when heat, dwell time, or pressure is too high, or when the die/pad cannot support fine artwork.', cn: '温度、停留时间或压力过高，以及版材/垫版无法支撑精细图案时，容易边缘发糊。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'Plastics Decorating: foil, die and fixture selection for moulded parts', url: 'https://plasticsdecorating.com/articles/2024/hot-stamping-plastic-parts-working-with-foils-dies-and-machines/' },
      { label: '2', title: 'Plastics Decorating: tooling and contact on curved parts', url: 'https://plasticsdecorating.com/articles/2016/hot-stamp-heat-transfer-tooling-and-application/' },
    ],
    relatedRoutes: ['guides/hot-stamping-foil-community-qa-citation-guide', 'guides/uv-cold-foil-troubleshooting', 'products/category/PC', 'products/category/PK', 'quote'],
  },
  {
    slug: 'uv-cold-foil-troubleshooting',
    priority: 1,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
    worksheet: 'uv-cold-foil',
    title: { en: 'UV Cold Foil Troubleshooting: 8 Defects and a Trial Sheet', cn: 'UV 冷烫故障排查：8 种缺陷、对照试验与试机记录表' },
    metaDescription: {
      en: 'Diagnose missing foil, pinholes, edge spread and peeling on labels. Compare the carrier, adhesive and print with a free one-page UV cold foil trial sheet.',
      cn: '标签冷烫不上、提速后漏烫、针孔、糊边或叠印掉色？对照剥离载膜、胶图和成品，逐项排查压合、固化与底材问题。附可打印的 UV 冷烫试机记录表。',
    },
    primaryKeyword: { en: 'UV cold foil troubleshooting', cn: 'UV 冷烫故障排查' },
    secondaryKeywords: {
      en: ['cold foil not transferring', 'foil peeling on labels', 'UV adhesive cure', 'cold foil pinholes'],
      cn: ['冷烫不上', '冷烫掉金', 'UV 胶固化', '标签冷烫针孔'],
    },
    audience: { en: 'Label converters, packaging printers and buyers comparing samples from a UV adhesive transfer line.', cn: '使用 UV 胶转移工艺的标签厂、包装印刷厂和样品验收人员。' },
    answer: {
      en: 'Match the printed label to the same repeat on the spent foil. Metal left on the carrier where the image is missing points to a transfer problem. An intact image that lifts later needs an adhesion check. If a rub removes only the overprint and leaves silver behind, investigate the ink-to-foil interface first.',
      cn: '把缺陷标签和同一版周的废膜对齐。图文缺失处的金属仍留在载膜上，先查转移；刚剥离时完整、放置后才脱落，先查附着；如果擦掉的是叠印颜色，银色金属层还在，先查油墨与箔表面的结合。',
    },
    factors: [
      { label: { en: 'Where is the defect?', cn: '缺陷在哪个位置？' }, guidance: { en: 'Mark operator side, centre and drive side on both retained pieces. Note any repeat distance. A fixed lane and a random speck point to different checks.', cn: '在两份留样上标清操作侧、中间、传动侧及运行方向，记下重复间距。固定纵带和散落小点应分开查。' } },
      { label: { en: 'When does it appear?', cn: '从哪一步开始异常？' }, guidance: { en: 'Keep adjacent samples at peel, after overprinting and after finishing. Label them with time and speed. A late failure is not proof of poor initial release.', cn: '分别留剥离后、叠印后、后道完成后的相邻样张，记时间和速度。后道才掉色，不能直接归因于初始离型。' } },
      { label: { en: 'What changed?', cn: '从哪次变更开始？' }, guidance: { en: 'Identify the last good repeat and first bad one. Record a roll splice, adhesive refill, stop or speed change before adjusting anything else.', cn: '找到最后一张合格样与第一张异常样。先记录期间的换卷、补胶、停机或提速，再调整其他条件。' } },
    ],
    articleSections: [
      {
        title: { en: 'Which UV cold foil process is on the press?', cn: '先确认机台用的是哪一种冷烫工艺' },
        body: {
          en: [
            'On a wet-lamination flexo line the press prints adhesive, brings the foil and stock together at the nip, exposes the assembly to UV and separates the carrier. The lamp, adhesive and foil must work as a system. Some adhesives are designed for exposure before the nip instead. Check the specified path and cure sequence before applying a troubleshooting tip [1, 2].',
            'For screen transfer, compare the adhesive image with the stencil, especially the smallest open gaps. For a digital embellishment line, retain the file, print mode and polymer setting. A flexo anilox recommendation does not transfer to a printhead or a screen. Toner-reactive foiling and hot stamping with a heated die require different tests.',
          ],
          cn: [
            '以柔印湿式复合冷烫为例，先印胶，箔与面材在压合点接触，组合层接受紫外照射后再剥离载膜。灯、胶和箔必须配套。也有专门设计为压合前曝光的胶，排查前先按供应商要求核对穿料路径和固化顺序 [1, 2]。',
            '丝印冷烫要把胶图和网版对照，特别看最小反白间隙。数码增效要保留图档、打印模式和聚合物设置。柔印的网纹辊建议不能照搬到喷头或丝网，碳粉转印和加热金属版热烫也需要另一套试验。',
          ],
        },
      },
      {
        title: { en: 'A speed test that can rule out a bad assumption', cn: '提速就缺金，怎样验证是不是速度造成的？' },
        body: {
          en: [
            'Suppose a silver label looks clean at start-up but misses fine type at order speed. Keep the foil lot, adhesive, stock, nip and lamp setting fixed. Use A1 for the approved baseline and B1 for the intended speed. Return to A2 and repeat B2. Collect the same number of repeats from each stable run, with the same left, centre and right positions.',
            'If both B runs fail across the width and both A runs recover, the fault is speed-sensitive. That does not prove undercure: wetting, contact and peel also change with speed. Compare UV measurements at the same location and band using the approved procedure. A panel percentage is a command, not measured energy. If A2 also fails, inspect drift in adhesive delivery, the roll splice or the light source [2, 3].',
            'For a fixed illuminated length, exposure time is length divided by line speed. As a calculation example, doubling speed halves that time. It does not establish a safe dose or a cure limit. Never substitute this calculation for a cure check specified by the adhesive supplier.',
          ],
          cn: [
            '假设银色标签开机时良好，到订单速度却缺小字。固定箔批号、胶、面材、压合及光源设定，A1 用已验证的基准速度，B1 用计划速度，回到 A2 后再重复 B2。每次稳定后取相同版周数，左、中、右取样位置一致。',
            '若两次 B 都全幅变差，两次 A 都能恢复，说明问题与速度有关，但还不能断言固化不足，润湿、接触及剥离也会随速度变化。按设备规定，在相同测点和波段对比 UV 实测值。面板百分比是设定，不是实测能量。若 A2 也变差，应查供胶漂移、卷料接头或光源变化 [2, 3]。',
            '在有效照射长度固定时，曝光时间等于照射长度除以线速度。例如线速度翻倍，曝光时间减半。这个换算不能给出安全剂量或固化合格界限，不能替代胶黏剂供应商规定的固化验证。',
          ],
        },
      },
      {
        title: { en: 'How to score a label without hiding a bad lane', cn: '如何计算不良率，避免整卷平均数掩盖单列异常？' },
        body: {
          en: [
            'Set the acceptance rule before comparing rolls. For each lane divide rejected labels by inspected labels, counting a label with several defects once. Track defect types in a separate tally. For pinholes, mark the same area of solid foil and use the same lighting and magnification.',
            'Illustration only: if left, centre and right lanes have 0, 3 and 0 rejects out of 50 each, the overall rate is 3/150, or 2%. The centre lane alone is 3/50, or 6%. Investigate that lane before increasing UV output across the web. These numbers are not production data or an acceptance standard.',
          ],
          cn: [
            '先约定判废规则。逐列用不合格标签数除以检查数，同一张有多个缺陷只计一次，缺陷类型另做统计。比较针孔时，在相同实地区画出等面积窗口，统一光源和放大倍数。',
            '仅作演算：左、中、右各取 50 张，分别有 0、3、0 张不合格，总不良率为 3/150，即 2%，但中间一列是 3/50，即 6%。应先查中间一列，再判断是否需要调整全幅光源。这不是品特的量产实测值，也不是验收标准。',
          ],
        },
      },
    ],
    substrateFit: [
      { substrate: { en: 'Topcoated PP or PET label', cn: '带面涂的 PP 或 PET 标签' }, recommendedFoil: { en: 'UV flexo cold foil', cn: '柔印 UV 冷烫膜', product: 'category/DIGITAL' }, note: { en: 'Verify the printable side and actual coating lot. Compare adhesive wetting with a retained approved roll [3].', cn: '核对可印面和实际面涂批次，与留存合格卷比较胶的润湿情况 [3]。' } },
      { substrate: { en: 'Coated paper label', cn: '涂布纸标签' }, recommendedFoil: { en: 'UV cold foil', cn: 'UV 冷烫膜', product: 'category/DIGITAL' }, note: { en: 'Test solids for voids and fine reverses for spread. Compare the approved surface with the production paper.', cn: '实地看针孔，反白细线看扩张。对照签样底材与量产纸面。' } },
      { substrate: { en: 'Screen or digital decoration', cn: '丝印或数码增效包装' }, recommendedFoil: { en: 'PINTE PC-Cold', cn: '品特 PC-Cold 冷烫膜', product: 'item/PC-Cold' }, note: { en: 'Request a trial matched to the adhesive, press model and overprint. This is a candidate, not an approval for every press.', cn: '按胶水、机型和叠印要求申请试样。该型号是试机候选，不代表所有设备已经适配。' } },
    ],
    troubleshooting: [
      {
        issue: { en: '1. No transfer anywhere', cn: '1. 整幅不上箔' },
        likelyCause: { en: 'Wrong foil side, web path, adhesive image or cure sequence.', cn: '使用面、走料路径、印胶图形或固化顺序有误。' },
        action: { en: 'Verify roll direction and process order against the job ticket. Confirm that the adhesive image is present using the approved inspection method. If absent, correct printing before changing foil [1, 2].', cn: '按工单确认卷向及工序，用规定的检查方法确认胶图是否存在。没印上胶先恢复印胶，不急着换膜 [1, 2]。' },
      },
      {
        issue: { en: '2. Fine type disappears only at speed', cn: '2. 正常速度下小字缺笔' },
        likelyCause: { en: 'The transfer window narrows at speed; adhesive delivery or exposure may be limiting.', cn: '提速后转移窗口变窄，供胶或曝光都可能成为限制。' },
        action: { en: 'Repeat the A1/B1/A2/B2 test above. If the baseline recovers, compare measured exposure and the printed adhesive image separately at both speeds.', cn: '按上文 A1/B1/A2/B2 复跑。基准能恢复时，分别对比两个速度下的实测曝光与胶图完整度。' },
      },
      {
        issue: { en: '3. One lane is consistently pale', cn: '3. 总有一列颜色偏浅' },
        likelyCause: { en: 'Local differences in contact or coating, a groove in the nip or an uneven adhesive band.', cn: '局部接触或涂层不同，压合辊有沟痕，或胶量存在条带差异。' },
        action: { en: 'Compare three positions on the same repeat. If the band stays in machine coordinates on a reference stock, have the crew check nip alignment and adhesive delivery there [2].', cn: '同一版周对比左中右。换合格底材后浅带仍固定在同一机位，请机组核对该处压合平行度与供胶 [2]。' },
      },
      {
        issue: { en: '4. Pinholes in a solid', cn: '4. 实地有针孔' },
        likelyCause: { en: 'Local contamination, surface texture or gaps in adhesive coverage.', cn: '局部污染、面材纹理或胶层不连续。' },
        action: { en: 'Measure the spacing between holes on consecutive repeats. Check repeating spots against the print repeat. Compare random voids with an approved stock under the same light.', cn: '量取连续版周孔点间距，重复点先对照版周。随机点则用已验证面材做对照，在同一光源下比较。' },
      },
      {
        issue: { en: '5. Reverse text fills in', cn: '5. 反白文字糊住' },
        likelyCause: { en: 'The adhesive image already spreads, or the nip closes small gaps.', cn: '印胶时图文已扩张，或压合时反白间隙被挤闭。' },
        action: { en: 'Compare the smallest open gap in the file, the adhesive image and the print. Correct the first stage where it closes; do not change deposit and nip together.', cn: '比较文件、胶图和成品的最小反白间隙。哪个环节先闭合就从哪里查，别把胶量和压合同时改掉。' },
      },
      {
        issue: { en: '6. Foil lifts after rewinding', cn: '6. 复卷后掉金' },
        likelyCause: { en: 'Adhesion, cure or contact with the reverse side during winding.', cn: '可能与附着、固化或卷内背面接触有关。' },
        action: { en: 'Keep a flat control beside a rewound sample for the same interval. Inspect the reverse for offset and note which layer lifts. Confirm cure by the agreed method before release.', cn: '同批样分成平放与复卷两组，放置相同时间。看背面是否反粘，记录脱落界面，按约定方法验证固化后再放行。' },
      },
      {
        issue: { en: '7. Overprint rubs away but the silver stays', cn: '7. 叠印掉色，银层仍在' },
        likelyCause: { en: 'Ink wetting or ink cure on the foil topcoat, not necessarily foil adhesion.', cn: '可能是油墨在箔面润湿或固化不佳，不一定是冷烫附着问题。' },
        action: { en: 'Compare an unprinted silver patch with the overprinted patch. Ask for an overprintable grade and proof the actual ink, varnish and finishing sequence [1].', cn: '留一块未叠印的银面与叠印区对比。按可叠印型号询样，用实际油墨、光油与后道顺序验证 [1]。' },
      },
      {
        issue: { en: '8. Transfer fades during a long run', cn: '8. 长单越跑越缺金' },
        likelyCause: { en: 'A gradual change in adhesive delivery, roll condition or lamp performance.', cn: '供胶、卷料状态或光源表现随时间漂移。' },
        action: { en: 'Line up samples by time, including a restart and a splice. For flexo, compare delivered coating and inspect anilox condition under the approved maintenance procedure [2].', cn: '按时间排开样张，标出停机重启和接头位置。柔印线可比较实际涂布量，并依设备保养规程核查网纹辊状态 [2]。' },
      },
    ],
    samplingChecklist: {
      en: ['Identify press, process, adhesive and foil by exact model and batch.', 'Retain matched samples and spent carrier with direction arrows.', 'Mark the failing lane, first failing stage and speed.', 'Agree on the inspection method, waiting time and final pack test.'],
      cn: ['写明机型、工艺、胶与箔的准确型号和批次。', '保留成品与废膜配对样，标运行方向。', '标明异常列、首次失效工序与速度。', '约定检测方法、放置时间与最终包装测试。'],
    },
    faqs: [
      { question: { en: 'Should I increase UV output when cold foil does not transfer?', cn: '冷烫不上就要提高 UV 功率吗？' }, answer: { en: 'Not as a first response. Check the transfer side, adhesive image and nip contact first. Verify the specified cure sequence and measured exposure before changing the approved setting.', cn: '不要把加功率作为第一步。先查使用面、胶图和压合接触，再按工艺要求核对固化顺序与实测曝光。' } },
      { question: { en: 'Can the same cold foil run on flexo, screen and digital equipment?', cn: '柔印、丝印和数码设备能共用同一种冷烫膜吗？' }, answer: { en: 'Not by default. Compare the adhesive or polymer, its deposit, release conditions and curing path on each machine. Qualify each combination on the intended stock.', cn: '不能默认通用。各机台要比较胶或聚合物、涂布量、剥离条件与固化路径，再用目标面材分别打样。' } },
      { question: { en: 'What should I send for a replacement roll trial?', cn: '试换卷料前应寄哪些材料？' }, answer: { en: 'Send a good and a failed sample, their matching used carriers, unprinted stock, press model, adhesive code and the trial record. Include overprint or varnish details if the defect appears later.', cn: '提供合格样和异常样、相应废膜、空白面材、机型、胶型号和试机表。若后道才出现问题，附上叠印或上光资料。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'INX International: UV and LED adhesive transfer sequences', url: 'https://www.inxinternational.com/blog/shelf-appeal/mastering-art-foil-printing-complete-guide-hot-and-cold-techniques' },
      { label: '2', title: 'K Laser Technology: cold foil troubleshooting for flexo printers', url: 'https://coldfoil.com/2026/04/13/cold-foil-troubleshooting-for-flexo-printers/' },
      { label: '3', title: 'UNIVACCO: narrow-web process variables for CF4.6', url: 'https://www.univacco.com/narrow-web-cold-foil.htm' },
    ],
    relatedRoutes: ['products/item/PC-Cold', 'products/category/DIGITAL', 'solutions/digital_cold', 'guides/hot-foil-vs-cold-foil-vs-holographic', 'quote'],
  },
  {
    slug: 'hot-foil-vs-cold-foil-vs-holographic',
    dateModified: '2026-12-27',
    search: {
      en: { title: 'Hot Foil vs Cold Foil: Where Holograms Fit', description: 'Hot and cold describe how foil transfers. Holographic describes what you see. Compare presses, substrates, cost and finish for your packaging job.' },
      cn: { title: '热烫、冷烫和镭射烫金有什么区别？按设备和效果选膜', description: '热烫和冷烫说的是转移方式，镭射说的是光学效果。对照烫版、印胶、底材、速度与成本，判断包装上的镭射图案该用哪道工艺。' },
    },
    priority: 3,
    title: { en: 'Hot Foil vs Cold Foil vs Holographic Foil: Which Should You Choose?', cn: '热烫膜、冷烫膜、镭射烫金膜有什么区别？' },
    metaDescription: { en: 'Compare hot foil, cold foil, and holographic foil by process, substrate, cost, speed, visual effect, and best packaging use cases.', cn: '从工艺、底材、成本、速度、视觉效果和包装应用对比热烫膜、冷烫膜和镭射烫金膜。' },
    primaryKeyword: { en: 'hot foil vs cold foil', cn: '热烫膜 冷烫膜 区别' },
    secondaryKeywords: { en: ['holographic hot stamping foil', 'cold foil stamping', 'hot stamping foil comparison'], cn: ['镭射烫金膜', '冷烫箔', '热烫箔对比'] },
    audience: { en: 'Brand packaging teams, converters, and buyers comparing foil processes before production.', cn: '量产前对比烫印工艺的品牌包材团队、加工厂和采购。' },
    answer: { en: 'Hot and cold describe how foil transfers. Holographic describes the light pattern, so a holographic foil can be made for either route. Start with the press: a heated die for hot stamping, or a printed adhesive for cold transfer. Specify the finish next. A decorative rainbow alone does not authenticate a product.', cn: '热烫和冷烫说的是转移方式，镭射说的是光学效果。镭射箔既有热烫型，也有冷烫型。先看设备用加热烫版还是印刷胶层，再选效果。普通彩虹纹只能装饰，不能单凭它鉴别真伪。' },
    factors: [
      { label: { en: 'Process', cn: '工艺' }, guidance: { en: 'Hot foil uses heat and pressure; cold foil uses adhesive/UV curing; holographic foil can be hot or cold depending on construction.', cn: '热烫靠温度和压力，冷烫靠胶水/UV 固化，镭射箔可按结构用于热烫或冷烫。' } },
      { label: { en: 'Best use', cn: '适合用途' }, guidance: { en: 'Luxury boxes often use hot foil; labels and inline printing often use cold foil; security and premium effects use holographic foil.', cn: '高端礼盒彩盒常用热烫，标签和联机印刷常用冷烫，防伪和高端效果常用镭射箔。' } },
      { label: { en: 'Procurement note', cn: '采购注意' }, guidance: { en: 'Ask whether the foil is formulated for your machine type and varnish/adhesive system.', cn: '必须确认箔是否适配你的设备类型和光油/胶水体系。' } },
    ],
    substrateFit: [
      { substrate: { en: 'Rigid gift box paper', cn: '精品礼盒纸' }, recommendedFoil: { en: 'Hot Foil / PK Brown Back', cn: '热烫箔或 PK 咖啡底系列', product: 'category/PK' }, note: { en: 'Strong premium metallic result and good depth.', cn: '金属质感强，适合高端包装。' } },
      { substrate: { en: 'Label stock / inline printing', cn: '标签材料 / 联机印刷' }, recommendedFoil: { en: 'Digital Cold Foil', cn: '数码冷烫膜', product: 'category/DIGITAL' }, note: { en: 'Fast for short-run and variable enhancement.', cn: '适合短单和可变增效。' } },
      { substrate: { en: 'Security packaging', cn: '防伪包装' }, recommendedFoil: { en: 'Holographic Foil', cn: '镭射箔' }, note: { en: 'Adds rainbow/security visual recognition.', cn: '增强彩虹、防伪和识别效果。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Cold foil does not transfer evenly', cn: '冷烫转移不均' }, likelyCause: { en: 'Adhesive/UV curing mismatch or low surface wetting.', cn: '胶水/UV 固化不匹配或表面润湿不足。' }, action: { en: 'Test compatible varnish, curing energy, and foil release.', cn: '测试匹配光油、固化能量和箔离型。' } },
      { issue: { en: 'Hot foil cracks on folding', cn: '热烫折线开裂' }, likelyCause: { en: 'Foil too brittle or stamping across crease.', cn: '箔层偏脆或跨折线烫印。' }, action: { en: 'Use fold-resistant foil and test crease direction.', cn: '测试耐折箔并确认折线方向。' } },
    ],
    samplingChecklist: { en: ['Confirm hot stamping, cold foil, or digital enhancement equipment.', 'Send adhesive/varnish details for cold foil tests.', 'Compare metallic, matte, pigment, and holographic finishes on the same substrate.'], cn: ['确认热烫、冷烫或数码增效设备。', '冷烫测试需提供胶水/光油信息。', '在同一底材上对比金属、哑光、颜料和镭射效果。'] },
    faqs: [
      { question: { en: 'Is cold foil cheaper than hot foil?', cn: '冷烫一定比热烫便宜吗？' }, answer: { en: 'Not always. Cold foil can be faster inline, but total cost depends on adhesive, curing, waste, order size, and required finish.', cn: '不一定。冷烫可联机高速生产，但总成本取决于胶水、固化、损耗、订单量和效果要求。' } },
      { question: { en: 'Can holographic foil be used on cosmetic packaging?', cn: '镭射烫金膜适合化妆品包装吗？' }, answer: { en: 'Yes, if the effect matches the brand and the substrate passes adhesion, rub, and alcohol-resistance tests.', cn: '可以，但要符合品牌视觉，并通过附着、耐磨和耐酒精测试。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'PostPress: Matching metallic effects to a print job', titleCn: 'PostPress：为印刷订单选择金属效果工艺', url: 'https://postpressmag.com/articles/2025/metallic-embellishments-for-print-finding-the-right-fit/' },
      { label: '2', title: 'KURZ: Cold transfer for packaging and labels', titleCn: 'KURZ：包装与标签的冷转印', url: 'https://www.kurz-graphics.com/en/cold-transfer/' },
      { label: '3', title: 'KURZ: Registered holographic effect example', titleCn: 'KURZ：定位全息效果实例', url: 'https://www.kurz-graphics.com/en/hot-stamping/trustseal-sfx/' },
    ],
    relatedRoutes: ['guides/uv-cold-foil-troubleshooting', 'products/category/DIGITAL', 'products/category/PC', 'products/category/PK', 'quote'],
  },
  {
    slug: 'cosmetic-packaging-foil-guide',
    dateModified: '2026-12-26',
    priority: 1,
    title: { en: 'Hot Stamping Foil for Cosmetic Packaging: A Buyer’s Guide', cn: '化妆品包装烫金膜采购指南' },
    metaDescription: { en: 'Choose hot stamping foil for cosmetic boxes, perfume boxes, makeup packaging, labels, plastic caps, glass bottles, tubes, and alcohol-resistant decorative parts.', cn: '面向化妆品盒、香水盒、彩妆盒、标签、塑料瓶盖、玻璃瓶、软管和耐酒精装饰件的烫金膜选型指南。' },
    primaryKeyword: { en: 'cosmetic packaging hot stamping foil', cn: '化妆品包装烫金膜' },
    secondaryKeywords: { en: ['hot stamping foil for cosmetic boxes', 'foil for perfume packaging', 'alcohol resistant foil', 'plastic hot stamping foil', 'foil for lipstick tubes'], cn: ['化妆品盒烫金膜', '香水包装烫金膜', '耐酒精烫金箔', '塑胶烫金膜', '口红管烫金膜'] },
    audience: { en: 'Cosmetics packaging buyers, plastic component factories, decoration suppliers, and brand packaging engineers.', cn: '化妆品包材采购、塑胶件工厂、后加工供应商和品牌包材工程师。' },
    answer: { en: 'For cosmetic packaging, choose hot stamping foil by substrate, surface treatment, artwork detail, durability test, and machine process. Paper cosmetic boxes, perfume boxes, makeup boxes, labels, plastic caps, glass bottles, and tubes may require different foil grades. Coated or laminated paper usually needs packaging foil with clean release and sharp edges. Plastic caps and cosmetic components often need plastic-grade foil with adhesion and alcohol-resistance testing. Final temperature, pressure, dwell time, and speed must be confirmed by sampling on the real substrate.', cn: '化妆品包装选择烫金膜时，应按底材、表面处理、图案细节、耐性测试和设备工艺判断。化妆品盒、香水盒、彩妆盒、标签、塑料瓶盖、玻璃瓶和软管可能需要不同等级的膜。涂布纸或覆膜纸通常需要离型干净、边缘清晰的包装箔；塑料瓶盖和化妆品部件通常需要通过附着和耐酒精测试的塑胶箔。最终温度、压力、停留时间和速度必须在真实底材上打样确认。' },
    factors: [
      { label: { en: 'Alcohol resistance', cn: '耐酒精' }, guidance: { en: 'Perfume, skincare, and makeup packaging may contact alcohol during filling, cleaning, or consumer use.', cn: '香水、护肤和美妆包装在灌装、清洁或使用中可能接触酒精。' } },
      { label: { en: 'Plastic grade adhesion', cn: '塑胶附着' }, guidance: { en: 'ABS, PS, PVC, PMMA, PP, and PE need validated plastic foil and surface energy checks.', cn: 'ABS、PS、PVC、PMMA、PP、PE 需要验证塑胶箔和表面能。' } },
      { label: { en: 'Brand finish', cn: '品牌效果' }, guidance: { en: 'Luxury cosmetics often use mirror gold/silver, matte metallic, holographic, or pigment finishes.', cn: '高端美妆常用镜面金银、哑光金属、镭射或颜料色效果。' } },
    ],
    articleSections: [
      {
        title: { en: 'Start with the packaging part, not only the foil color', cn: '先看包装部件，不只看颜色' },
        body: {
          en: [
            'Cosmetic packaging buyers often begin with a visual request such as bright gold, champagne gold, matte silver, holographic rainbow, or opaque black. The practical selection starts one step earlier: what surface will receive the foil?',
            'A perfume box, skincare folding carton, makeup palette, pressure-sensitive label, plastic cap, ABS compact, PET component, glass bottle, and soft tube can all use metallic decoration, but they do not behave the same under heat, pressure, adhesive release, and durability testing.',
            'PINTE recommends treating color approval and material approval as separate steps. First confirm the foil family for the substrate. Then confirm the shade, gloss, holographic effect, roll width, and cutting specification.',
          ],
          cn: [
            '化妆品包装采购通常会先提出视觉需求，例如亮金、香槟金、哑银、镭射彩虹或高遮盖黑色。但实际选型要先往前一步：烫印面到底是什么底材？',
            '香水盒、护肤品折叠纸盒、彩妆盘、压敏标签、塑料瓶盖、ABS 粉盒、PET 部件、玻璃瓶和软管都可以做金属装饰，但它们在温度、压力、胶层转移和耐性测试中的表现不同。',
            'PINTE 建议把颜色确认和材料确认分开。先确认适合底材的膜系列，再确认色号、光泽、镭射效果、卷宽和分切规格。',
          ],
        },
      },
      {
        title: { en: 'Paper cosmetic boxes, perfume boxes, and makeup cartons', cn: '化妆品纸盒、香水盒和彩妆纸盒' },
        body: {
          en: [
            'Paper-based cosmetic packaging may include coated paper, white card, specialty paper, matte lamination, gloss lamination, UV varnish, soft-touch coating, or printed ink layers. Each finish changes foil release and adhesion.',
            'Fine logos and small text need clean release and sharp edge definition. Large solid gold areas need stable transfer, even pressure, and a foil grade that does not create mottling or pinholes. Folding cartons also need crease tests because foil can crack when stamped across folding lines.',
            'For luxury boxes, buyers should test the final printed and laminated sheet, not only a blank board. Ink, varnish, curing, anti-scratch coating, and lamination film can change the recommended foil.',
          ],
          cn: [
            '纸类化妆品包装可能包含铜版纸、白卡、特种纸、哑膜、亮膜、UV 光油、肤感涂层或印刷油墨层。每一种表面处理都会影响离型和附着。',
            '细线 Logo 和小文字需要离型干净、边缘清晰；大面积金色需要转移稳定、压力均匀，并避免发花和针孔。折叠纸盒还需要做压线测试，因为跨折线烫印可能出现开裂。',
            '高端纸盒必须用最终印刷并覆膜后的材料测试，不能只用空白纸板。油墨、光油、固化状态、防刮涂层和覆膜材料都会改变推荐型号。',
          ],
        },
      },
      {
        title: { en: 'Labels, caps, glass bottles, plastic parts, and tubes', cn: '标签、瓶盖、玻璃瓶、塑料件和软管' },
        body: {
          en: [
            'Cosmetic labels may use coated label stock, film labels, laminated labels, or UV varnished surfaces. Hot foil can create premium metallic logos, while cold foil may be better for inline label production and larger printed metallic effects.',
            'Plastic caps and cosmetic components need closer validation. PP, PET, ABS, PVC, PMMA, and coated plastics have different surface energy and heat tolerance. Alcohol wiping is important for perfume and skincare packaging because filling, cleaning, and consumer use can expose the decoration to alcohol.',
            'Glass bottles and soft tubes often depend on the coating, ink, primer, or label layer rather than bare glass alone. Buyers should send the exact production sample and state whether the final part must pass rub, scratch, tape, folding, alcohol, or temperature tests.',
          ],
          cn: [
            '化妆品标签可能是涂布标签纸、薄膜标签、覆膜标签或 UV 光油表面。热烫可以做高端金属 Logo，冷烫则可能更适合联机标签生产和较大面积金属印刷效果。',
            '塑料瓶盖和化妆品部件需要更严格验证。PP、PET、ABS、PVC、PMMA 和带涂层塑料的表面能和耐热性不同。香水和护肤品包装尤其要关注耐酒精，因为灌装、清洁和消费者使用都可能接触酒精。',
            '玻璃瓶和软管通常取决于表面涂层、油墨、底涂或标签层，而不是裸玻璃本身。采购应提供真实量产样品，并说明是否需要通过耐磨、耐刮、胶带、折叠、耐酒精或耐温测试。',
          ],
        },
      },
      {
        title: { en: 'Information to send before sampling', cn: '打样前需要提供的信息' },
        body: {
          en: [
            'A useful sample request should include substrate name, surface treatment, ink or varnish information, product photo, artwork size, minimum line width, stamping area, machine type, die material, target color, roll width, roll length, core size, required MOQ, and lead-time expectations.',
            'Recommended temperature, pressure, and speed can only be starting points. The final production window must be confirmed by sampling because machines, dies, operator settings, and substrate batches all affect the result.',
            'For export orders, ask the buyer which material declarations apply to the destination and the finished pack. Specify alcohol exposure and rub tests separately from that paperwork.',
          ],
          cn: [
            '有效的打样需求应包含底材名称、表面处理、油墨或光油信息、产品照片、图案尺寸、最小线宽、烫印面积、设备类型、烫版材料、目标颜色、卷宽、卷长、卷芯、起订量和交期要求。',
            '推荐温度、压力和速度只能作为起始参考。最终量产窗口必须通过打样确认，因为设备、烫版、操作设定和底材批次都会影响结果。',
            '出口订单先按目的地和成品用途确认客户需要的材料声明。耐酒精和耐磨另订测试条件，不能用材料文件替代成品验证。',
          ],
        },
      },
    ],
    substrateFit: [
      { substrate: { en: 'Coated paper', cn: '涂布纸' }, recommendedFoil: { en: 'PK Brown Back / Metallic Packaging Foil', cn: 'PK 咖啡底或包装金属箔', product: 'category/PK' }, note: { en: 'Main risk: incomplete transfer on ink or coating. Test edge sharpness, tape adhesion, and large-area uniformity.', cn: '主要风险：油墨或涂层上转移不完整。测试边缘清晰度、胶带附着和大面积均匀度。' } },
      { substrate: { en: 'UV varnished paper', cn: 'UV 光油纸' }, recommendedFoil: { en: 'Packaging Foil for Varnished Surfaces', cn: '光油表面用包装箔' }, note: { en: 'Main risk: adhesion mismatch with cured varnish. Test after full curing and confirm surface energy.', cn: '主要风险：与固化光油附着不匹配。应在光油完全固化后测试并确认表面能。' } },
      { substrate: { en: 'Matte laminated paper', cn: '哑膜纸' }, recommendedFoil: { en: 'PK / Clean-release Metallic Foil', cn: 'PK 系列或离型干净的金属箔', product: 'category/PK' }, note: { en: 'Main risk: blurry edges or peeling. Test heat window, pressure balance, and rub resistance.', cn: '主要风险：边缘发糊或掉金。测试温度窗口、压力均衡和耐磨。' } },
      { substrate: { en: 'Gloss laminated paper', cn: '亮膜纸' }, recommendedFoil: { en: 'High-gloss Packaging Foil', cn: '高光包装烫金膜' }, note: { en: 'Main risk: surface slip and weak anchoring. Test tape adhesion and scratch resistance.', cn: '主要风险：表面滑移和附着不足。测试胶带附着和耐刮。' } },
      { substrate: { en: 'PP plastic', cn: 'PP 塑料' }, recommendedFoil: { en: 'PC Plastic Foil after Surface Treatment', cn: '表面处理后试用 PC 塑胶箔', product: 'category/PC' }, note: { en: 'Main risk: low surface energy. Test primer or flame/corona treatment, alcohol resistance, and cross-cut adhesion.', cn: '主要风险：表面能低。测试底涂或火焰/电晕处理、耐酒精和百格附着。' } },
      { substrate: { en: 'PET plastic', cn: 'PET 塑料' }, recommendedFoil: { en: 'PC Plastic Foil / PET-compatible Foil', cn: 'PC 塑胶箔或 PET 适配箔', product: 'category/PC' }, note: { en: 'Main risk: heat sensitivity or coating mismatch. Test deformation, adhesion, and rub resistance.', cn: '主要风险：耐热或涂层匹配问题。测试变形、附着和耐磨。' } },
      { substrate: { en: 'ABS cosmetic parts', cn: 'ABS 化妆品部件' }, recommendedFoil: { en: 'PC Alcohol Resistant Foil', cn: 'PC 耐酒精级烫金膜', product: 'item/PC-Alcohol' }, note: { en: 'Main risk: alcohol wipe failure. Test cross-cut, rub, and alcohol exposure on the molded part.', cn: '主要风险：酒精擦拭后掉金。需在注塑件上测试百格、耐磨和耐酒精。' } },
      { substrate: { en: 'Glass bottle / coated glass', cn: '玻璃瓶 / 涂层玻璃' }, recommendedFoil: { en: 'Foil Matched to Coating or Label Layer', cn: '按涂层或标签表层配箔' }, note: { en: 'Main risk: bare glass or coating mismatch. Test the actual coating, primer, label, or ink system.', cn: '主要风险：裸玻璃或涂层不匹配。需测试真实涂层、底涂、标签或油墨体系。' } },
      { substrate: { en: 'Label stock', cn: '标签材料' }, recommendedFoil: { en: 'Hot Foil or Digital Cold Foil', cn: '热烫箔或数码冷烫膜' }, note: { en: 'Main risk: line speed, registration, and adhesive/UV compatibility. Test on the final label construction.', cn: '主要风险：线速、套准和胶水/UV 兼容性。需在最终标签结构上测试。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Poor adhesion', cn: '附着不牢' }, likelyCause: { en: 'Wrong adhesive layer, low surface energy, uncured ink, incompatible varnish, or insufficient heat/pressure.', cn: '胶层不匹配、表面能低、油墨未干、光油不兼容或温压不足。' }, action: { en: 'Test the real substrate, verify curing, increase adhesion grade, and confirm temperature/pressure by sampling.', cn: '用真实底材测试，确认固化状态，换附着更强的型号，并通过打样确认温压。' } },
      { issue: { en: 'Foil peeling after rub or alcohol wipe', cn: '耐磨或耐酒精后掉金' }, likelyCause: { en: 'Foil grade is not matched to cosmetic durability requirements.', cn: '膜型号未匹配化妆品包装耐性要求。' }, action: { en: 'Use alcohol-resistant PC foil for plastic parts and define rub/alcohol test cycles before bulk order.', cn: '塑料件改用耐酒精 PC 箔，并在批量前定义耐磨/耐酒精测试次数。' } },
      { issue: { en: 'Incomplete transfer', cn: '缺金 / 转移不完整' }, likelyCause: { en: 'Low heat, low pressure, uneven surface, coarse paper, or release layer too tight.', cn: '温度不足、压力不足、表面不平、纸张粗糙或离型偏紧。' }, action: { en: 'Increase heat or pressure step by step, test a different release grade, and inspect die contact.', cn: '逐步提高温度或压力，测试不同离型等级，并检查烫版接触。' } },
      { issue: { en: 'Blurry edges', cn: '糊边 / 边缘发虚' }, likelyCause: { en: 'Excessive heat, long dwell time, soft die, uneven pressure, or release layer too easy.', cn: '温度过高、停留过长、版材偏软、压力不均或离型过易。' }, action: { en: 'Reduce heat/dwell time, improve die quality, and test foil with cleaner release.', cn: '降低温度/停留时间，改善烫版，并测试离型更干净的膜。' } },
      { issue: { en: 'Pinholes in large areas', cn: '大面积针孔' }, likelyCause: { en: 'Dust, coating defect, rough substrate, insufficient pressure, or foil mismatch for solid areas.', cn: '灰尘、涂层缺陷、底材粗糙、压力不足或膜不适合实地大面积。' }, action: { en: 'Clean sheets, inspect coating, adjust pressure, and request a foil grade for solid-area stamping.', cn: '清洁纸张，检查涂层，调整压力，并测试适合大面积实地的型号。' } },
      { issue: { en: 'Dull gloss', cn: '光泽发暗' }, likelyCause: { en: 'Surface contamination, overheat, matte substrate influence, or unsuitable metallic finish.', cn: '表面污染、过热、哑面底材影响或金属效果不匹配。' }, action: { en: 'Compare foil finishes on the same substrate and approve color under final lighting.', cn: '在同一底材上对比膜效果，并在最终光源下确认颜色。' } },
      { issue: { en: 'Foil cracking after folding', cn: '折后开裂' }, likelyCause: { en: 'Stamping crosses crease lines or foil construction is too brittle for folding cartons.', cn: '烫印跨压线或膜层结构对折叠纸盒偏脆。' }, action: { en: 'Avoid stamping across creases when possible and test folding after stamping.', cn: '尽量避免跨压线烫印，并在烫印后做折叠测试。' } },
    ],
    samplingChecklist: { en: ['Send the exact plastic resin or paper box material.', 'State alcohol, rub, scratch, and cross-cut test requirements.', 'Confirm logo size, line width, stamping area, and color standard.', 'Approve color under the brand lighting condition if possible.'], cn: ['提供真实塑胶树脂或纸盒材料。', '说明耐酒精、耐磨、耐刮和百格测试要求。', '确认 Logo 尺寸、线宽、烫印面积和颜色标准。', '尽量在品牌指定光源下确认颜色。'] },
    faqs: [
      { question: { en: 'Which foil is best for cosmetic plastic packaging?', cn: '化妆品塑胶包装用哪种烫金箔？' }, answer: { en: 'Start with plastic-grade PC foil, then validate adhesion, rub resistance, alcohol resistance, and temperature tolerance on the actual molded or coated part.', cn: '建议从塑胶级 PC 箔开始，并在真实注塑件或涂层件上验证附着、耐磨、耐酒精和耐温。' } },
      { question: { en: 'Can the same foil be used on paper boxes and plastic caps?', cn: '纸盒和塑料瓶盖能用同一种膜吗？' }, answer: { en: 'Sometimes, but it should not be assumed. Paper packaging and plastic caps usually need different adhesive/release behavior, so both substrates must be sampled separately.', cn: '有时可以，但不能默认。纸类包装和塑料瓶盖通常需要不同胶层和离型表现，必须分别打样。' } },
      { question: { en: 'What temperature should cosmetic packaging foil use?', cn: '化妆品包装烫金膜需要多少温度？' }, answer: { en: 'There is no universal setting. Temperature depends on substrate, foil grade, die, machine, pressure, and speed; use supplier recommendations only as a starting range and confirm by sampling.', cn: '没有通用固定值。温度取决于底材、膜型号、烫版、设备、压力和速度；供应商建议只能作为起始范围，最终需打样确认。' } },
      { question: { en: 'Can PINTE provide color cards and sample rolls?', cn: 'PINTE 能提供色卡和样卷吗？' }, answer: { en: 'Yes. PINTE can provide color cards, sample rolls, and substrate-based model recommendations.', cn: '可以。PINTE 可提供色卡、样卷和按底材推荐型号服务。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'PostPress: A cosmetic box with foil and embossing', titleCn: 'PostPress：化妆品盒烫金与压凸实例', url: 'https://postpressmag.com/articles/2025/cosmetic-box-captivates-with-foil-and-embossing/' },
      { label: '2', title: 'Plastics Decorating: Foils, dies and machines for molded parts', titleCn: 'Plastics Decorating：塑料件的烫印材料、模具与机台', url: 'https://plasticsdecorating.com/articles/2024/hot-stamping-plastic-parts-working-with-foils-dies-and-machines/' },
      { label: '3', title: 'Marabu: Primer and hot stamping on glass (PDF)', titleCn: 'Marabu：玻璃底涂与热烫工艺示例（PDF）', url: 'https://www.marabu-northamerica.com/fileadmin/marabu-druckfarben/PDFs/TechInfos/Hot_stamping_TI_GB_1023.pdf' },
      { label: '4', title: 'ISO 2836:2021: Resistance of prints to specified agents', titleCn: 'ISO 2836:2021：印刷品耐特定介质试验的范围', url: 'https://www.iso.org/standard/76452.html' },
    ],
    relatedRoutes: ['products/category/PC', 'products/category/PK', 'products/category/DIGITAL', 'products/category/PLPY', 'products/item/PC-Alcohol', 'guides/hot-foil-vs-cold-foil-cosmetic-packaging', 'guides/hot-stamping-foil-substrate-compatibility-and-compliance', 'quote'],
  },
  {
    slug: 'hot-stamping-foil-structure-selection-guide',
    dateModified: '2026-12-27',
    search: {
      en: { title: 'Hot Stamping Foil Structure: 5 Layers Explained', description: 'What stays on the box and what peels away? Trace each layer from PET to adhesive and see why fine lines blur or foil fails to stick.' },
      cn: { title: '电化铝烫金膜的五层结构：离型、显色和附着原理', description: '烫印时哪一层会留在纸上？从 PET 基膜、离型层、色层、镀铝层到胶层，逐层看懂缺金、糊边和附着不牢的原因。' },
    },
    priority: 1,
    title: { en: 'Hot Stamping Foil Structure and Selection Guide', cn: '烫金膜结构与选型指南' },
    metaDescription: { en: 'Understand hot stamping foil layers: PET carrier, release layer, color layer, metallized layer, and adhesive layer, and how each layer affects adhesion, transfer, gloss, and defects.', cn: '解释烫金膜的 PET 基膜、离型层、色层、镀铝层和胶层，以及各层如何影响附着、转移、光泽和常见缺陷。' },
    primaryKeyword: { en: 'hot stamping foil structure', cn: '烫金膜结构' },
    secondaryKeywords: { en: ['hot stamping foil layers', 'PET release adhesive layer foil', 'hot stamping foil selection guide'], cn: ['烫金膜层结构', 'PET 离型 胶层 烫金膜', '烫金膜选型指南'] },
    audience: { en: 'Packaging engineers, printing factories, cosmetic packaging buyers, and procurement teams comparing foil grades.', cn: '包装工程师、印刷厂、化妆品包材采购和对比膜型号的采购团队。' },
    answer: { en: 'A typical hot stamping foil is built from a PET carrier, release layer, color or lacquer layer, metallized aluminum layer, and adhesive layer. The PET carrier supports processing, the release layer controls transfer, the color layer creates shade and gloss, the metallized layer creates reflectivity, and the adhesive layer bonds to the substrate. Selection should match the substrate, artwork detail, durability test, and machine settings instead of relying only on color.', cn: '典型烫金膜由 PET 基膜、离型层、色层或清漆层、镀铝层和胶层构成。PET 基膜负责加工支撑，离型层控制转移，色层决定颜色和光泽，镀铝层提供反射金属感，胶层负责与底材结合。选型应匹配底材、图案细节、耐性测试和设备参数，而不是只看颜色。' },
    factors: [
      { label: { en: 'Release behavior', cn: '离型表现' }, guidance: { en: 'Easy release helps rough or large-area stamping; tighter release may improve fine-edge control.', cn: '易离型有利于粗糙面或大面积烫印，偏紧离型可能更利于细线边缘控制。' } },
      { label: { en: 'Adhesive match', cn: '胶层匹配' }, guidance: { en: 'The adhesive layer must match paper coating, lamination, varnish, plastic resin, leather finish, or label construction.', cn: '胶层必须匹配纸张涂层、覆膜、光油、塑料树脂、皮革表面或标签结构。' } },
      { label: { en: 'Durability target', cn: '耐性目标' }, guidance: { en: 'Rub, scratch, alcohol, heat, folding, and tape tests may require different foil constructions.', cn: '耐磨、耐刮、耐酒精、耐温、耐折和胶带测试可能需要不同膜层结构。' } },
    ],
    articleSections: [
      {
        title: { en: 'The five functional layers', cn: '五个功能层' },
        body: {
          en: [
            'The PET carrier is the temporary base film. It gives the foil enough strength for coating, slitting, rewinding, and stamping. It does not normally stay on the final package.',
            'The release layer decides how easily the decorative layers leave the PET carrier. If release is too tight, the artwork may show missing areas. If release is too easy, fine lines can become fuzzy or over-transfer.',
            'The color or lacquer layer creates gold, silver, red, blue, black, matte, pearl, pigment, or transparent tone. It also affects gloss, opacity, scratch behavior, and color stability.',
            'The metallized aluminum layer creates the mirror metallic reflection in most metallic foils. Holographic foils add micro-embossed optical patterns to create rainbow or security effects.',
            'The adhesive layer is the layer that must bond to the actual substrate. This is why one foil may work on coated paper but fail on PP plastic, UV varnish, or synthetic leather.',
          ],
          cn: [
            'PET 基膜是临时载体，提供涂布、分切、复卷和烫印所需的强度，通常不会留在最终包装上。',
            '离型层决定装饰层从 PET 基膜上转移的难易程度。离型过紧可能缺金；离型过易则可能让细线发糊或过度转移。',
            '色层或清漆层形成金、银、红、蓝、黑、哑光、珠光、颜料或透明色调，也会影响光泽、遮盖力、耐刮和颜色稳定性。',
            '镀铝层提供多数金属箔的镜面反射效果。镭射箔还会加入微压纹光学图案，形成彩虹或防伪效果。',
            '胶层负责与真实底材结合。这也是为什么同一款膜可能在涂布纸上成功，却在 PP 塑料、UV 光油或合成革上失败。',
          ],
        },
      },
      {
        title: { en: 'How structure affects common defects', cn: '结构如何影响常见问题' },
        body: {
          en: [
            'Poor adhesion usually points to the adhesive layer or the substrate surface, not the color itself. Low surface energy plastic, uncured UV varnish, wet ink, dust, silicone, or incompatible lamination can prevent bonding.',
            'Incomplete transfer is often related to release, heat, pressure, die contact, or uneven substrates. A rough paper, deep leather texture, or soft-touch surface may need a foil with different release and adhesive behavior.',
            'Blurred edges can come from excessive heat, long dwell time, soft dies, uneven pressure, or a release layer that is too easy for small text. Fine cosmetic logos and security patterns should be sampled with the real artwork.',
          ],
          cn: [
            '附着不牢通常指向胶层或底材表面，而不是颜色本身。低表面能塑料、未完全固化的 UV 光油、未干油墨、灰尘、硅油或不兼容覆膜都会阻碍结合。',
            '转移不完整常与离型、温度、压力、烫版接触或底材不平有关。粗糙纸、深纹皮革或肤感表面可能需要不同离型和胶层表现的膜。',
            '边缘发糊可能来自温度过高、停留过长、版材偏软、压力不均，或离型对小文字过易。化妆品细 Logo 和防伪图案必须用真实图案打样。',
          ],
        },
      },
    ],
    substrateFit: [
      { substrate: { en: 'Coated or laminated paper', cn: '涂布纸或覆膜纸' }, recommendedFoil: { en: 'Packaging Foil with Clean Release', cn: '离型干净的包装箔' }, note: { en: 'Focus on release, edge sharpness, and adhesion to ink/coating.', cn: '重点关注离型、边缘清晰度以及与油墨/涂层的附着。' } },
      { substrate: { en: 'PP, PET, ABS, PVC plastic', cn: 'PP、PET、ABS、PVC 塑料' }, recommendedFoil: { en: 'PC Plastic Foil', cn: 'PC 塑胶箔', product: 'category/PC' }, note: { en: 'Focus on adhesive layer, surface energy, heat tolerance, and alcohol resistance.', cn: '重点关注胶层、表面能、耐热和耐酒精。' } },
      { substrate: { en: 'Leather, PU, synthetic leather', cn: '真皮、PU、合成革' }, recommendedFoil: { en: 'Leather-suitable PK / Metallic Foil', cn: '适配皮革的 PK 系列或金属箔', product: 'item/PK-Heavy' }, note: { en: 'Focus on texture depth, pressure mark, flexibility, and rub resistance.', cn: '重点关注纹理深度、压痕、柔韧性和耐磨。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Poor adhesion', cn: '附着不牢' }, likelyCause: { en: 'Adhesive layer or substrate surface mismatch.', cn: '胶层或底材表面不匹配。' }, action: { en: 'Change adhesive grade, clean/pretreat surface, and sample again on the production material.', cn: '更换胶层等级，清洁/预处理表面，并在量产材料上重新打样。' } },
      { issue: { en: 'Incomplete transfer', cn: '转移不完整' }, likelyCause: { en: 'Release too tight, heat too low, pressure uneven, or substrate too rough.', cn: '离型偏紧、温度过低、压力不均或底材过粗。' }, action: { en: 'Test easier release, adjust heat/pressure, and inspect die contact.', cn: '测试更易离型型号，调整温压，并检查烫版接触。' } },
      { issue: { en: 'Blurry fine lines', cn: '细线发糊' }, likelyCause: { en: 'Release too easy, heat/dwell too high, or die not sharp enough.', cn: '离型过易、温度/停留过高或烫版不够清晰。' }, action: { en: 'Use cleaner release, reduce heat/dwell time, and check die engraving.', cn: '使用更干净离型，降低温度/停留时间，并检查版纹。' } },
    ],
    samplingChecklist: { en: ['Send the exact substrate and surface treatment.', 'Share artwork size, minimum line width, and stamping area.', 'Confirm durability tests: tape, rub, scratch, alcohol, heat, or folding.', 'Record temperature, pressure, dwell time, speed, die material, and machine type.'], cn: ['提供真实底材和表面处理。', '提供图案尺寸、最小线宽和烫印面积。', '确认耐性测试：胶带、耐磨、耐刮、耐酒精、耐温或耐折。', '记录温度、压力、停留时间、速度、烫版材料和设备类型。'] },
    faqs: [
      { question: { en: 'What layer makes foil stick to the substrate?', cn: '烫金膜靠哪一层附着到底材？' }, answer: { en: 'The adhesive layer bonds the decorative layers to the substrate after heat, pressure, or the relevant process activates it.', cn: '胶层在温度、压力或对应工艺作用下，把装饰层结合到底材上。' } },
      { question: { en: 'Does a thicker foil always mean better quality?', cn: '烫金膜越厚质量越好吗？' }, answer: { en: 'No. Performance depends on layer design, release, adhesive match, color stability, slitting quality, and substrate fit, not thickness alone.', cn: '不是。性能取决于层结构、离型、胶层匹配、颜色稳定、分切质量和底材适配，而不只是厚度。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'Foilco: Structure of foil', titleCn: 'Foilco：烫印箔的层结构', url: 'https://www.foilco.com/structure-of-foil/' },
      { label: '2', title: 'KURZ: Hot stamping process and applications', titleCn: 'KURZ：热烫工艺与应用', url: 'https://www.kurz-graphics.com/en/hot-stamping/faq-hot-stamping/' },
      { label: '3', title: 'Foilco: Matt pigment foil', titleCn: 'Foilco：哑光颜料箔', url: 'https://www.foilco.com/matt-pigment-foil/' },
    ],
    relatedRoutes: ['guides/cosmetic-packaging-foil-guide', 'guides/hot-stamping-troubleshooting', 'guides/hot-stamping-foil-substrate-compatibility-and-compliance', 'products/category/PK', 'products/category/PC', 'quote'],
  },
  {
    slug: 'cosmetic-packaging-hot-stamping-troubleshooting',
    dateModified: '2026-12-27',
    search: {
      en: { title: 'Foil Peeling on Cosmetic Packaging? 7 Defects to Check', description: 'Compare peeling, pinholes, blurred edges and fold cracks on boxes, labels and caps. Use the fault table to choose a single change for the next press trial.' },
      cn: { title: '化妆品包装烫金不牢？掉金、糊边等 7 种缺陷排查', description: '化妆品盒缺金、标签有针孔、瓶盖一擦就掉色？按故障表逐项对照表面处理、膜型、烫版接触和试烫条件，每次只调整一个变量。' },
    },
    priority: 1,
    title: { en: 'Cosmetic Packaging Hot Stamping Troubleshooting Guide', cn: '化妆品包装烫金故障排查指南' },
    metaDescription: { en: 'Troubleshoot poor adhesion, foil peeling, incomplete transfer, blurry edges, pinholes, dull gloss, and cracking when stamping cosmetic boxes, labels, caps, and plastic parts.', cn: '排查化妆品盒、标签、瓶盖和塑料件烫金中的附着不牢、掉金、缺金、糊边、针孔、光泽暗和折后开裂。' },
    primaryKeyword: { en: 'cosmetic packaging hot stamping troubleshooting', cn: '化妆品包装烫金故障排查' },
    secondaryKeywords: { en: ['poor adhesion hot stamping foil', 'foil peeling cosmetic packaging', 'incomplete transfer hot foil', 'blurry edges hot stamping'], cn: ['烫金附着不牢', '化妆品包装掉金', '烫金缺金', '烫金糊边'] },
    audience: { en: 'Cosmetic packaging factories, label printers, gift box factories, plastic decorators, and quality teams fixing foil defects before mass production.', cn: '化妆品包材厂、标签印刷厂、礼盒厂、塑料装饰厂和量产前排查烫金问题的品质团队。' },
    answer: { en: 'Most cosmetic packaging hot stamping defects come from a mismatch between foil grade, substrate surface, machine settings, die contact, and durability requirements. Poor adhesion and peeling usually point to adhesive or surface energy problems. Incomplete transfer often relates to insufficient heat, pressure, or release. Blurry edges often mean excessive heat, dwell time, or pressure. Troubleshooting should adjust one variable at a time and use the final production substrate.', cn: '化妆品包装烫金多数缺陷来自膜型号、底材表面、设备参数、烫版接触和耐性要求不匹配。附着不牢和掉金通常指向胶层或表面能问题；缺金常与温度、压力或离型不足有关；糊边常与温度、停留时间或压力过高有关。排查时应一次只调整一个变量，并使用最终量产底材。' },
    factors: [
      { label: { en: 'Use the final material', cn: '使用最终材料' }, guidance: { en: 'Blank board or similar plastic can hide problems caused by ink, varnish, lamination, coating, or resin batch.', cn: '空白纸板或相似塑料可能掩盖油墨、光油、覆膜、涂层或树脂批次造成的问题。' } },
      { label: { en: 'Separate process variables', cn: '分离工艺变量' }, guidance: { en: 'Change temperature, pressure, speed, dwell time, and foil grade one at a time so the cause is visible.', cn: '温度、压力、速度、停留时间和膜型号应一次只改一个，才能看清原因。' } },
      { label: { en: 'Define pass criteria', cn: '定义通过标准' }, guidance: { en: 'A cosmetic part may look good at first but fail alcohol, rub, scratch, tape, or folding tests.', cn: '化妆品部件初看合格，但可能在耐酒精、耐磨、耐刮、胶带或折叠测试中失败。' } },
    ],
    articleSections: [
      {
        title: { en: 'Why cosmetic packaging defects are harder to diagnose', cn: '为什么化妆品包装故障更难判断' },
        body: {
          en: [
            'Cosmetic packaging combines visual requirements with durability requirements. A logo must be bright and sharp, but it may also need to survive alcohol wiping, handbag abrasion, filling-line handling, folding cartons, and warehouse temperature changes.',
            'The same defect can have several causes. Foil peeling on a plastic cap may come from low surface energy, a wrong plastic foil grade, mold release contamination, insufficient heat, or an alcohol test that was not considered during foil selection.',
            'For this reason, defect analysis should combine substrate information, process settings, foil grade, and test method. A supplier can recommend a better model only when these inputs are known.',
          ],
          cn: [
            '化妆品包装同时有视觉要求和耐性要求。Logo 要亮、要清晰，也可能需要承受酒精擦拭、包内摩擦、灌装线搬运、纸盒折叠和仓储温度变化。',
            '同一个缺陷可能有多个原因。塑料瓶盖掉金可能来自表面能低、塑胶箔型号错误、脱模剂污染、温度不足，或选型时没有考虑耐酒精测试。',
            '因此，故障分析要同时结合底材信息、工艺参数、膜型号和测试方法。只有这些输入清楚，供应商才能推荐更合适的型号。',
          ],
        },
      },
    ],
    substrateFit: [
      { substrate: { en: 'Cosmetic paper box with lamination', cn: '覆膜化妆品纸盒' }, recommendedFoil: { en: 'PK / Packaging Metallic Foil', cn: 'PK 系列或包装金属箔', product: 'category/PK' }, note: { en: 'Check lamination type, ink curing, edge sharpness, and fold cracking.', cn: '检查覆膜类型、油墨固化、边缘清晰度和折后开裂。' } },
      { substrate: { en: 'Plastic cap or ABS compact', cn: '塑料瓶盖或 ABS 粉盒' }, recommendedFoil: { en: 'PC Alcohol Resistant Foil', cn: 'PC 耐酒精级烫金膜', product: 'item/PC-Alcohol' }, note: { en: 'Check surface energy, mold release contamination, cross-cut adhesion, and alcohol wipe.', cn: '检查表面能、脱模剂污染、百格附着和耐酒精擦拭。' } },
      { substrate: { en: 'Cosmetic label stock', cn: '化妆品标签材料' }, recommendedFoil: { en: 'Hot Foil or Digital Cold Foil', cn: '热烫箔或数码冷烫膜' }, note: { en: 'Check line speed, registration, UV curing, slitting quality, and rub resistance.', cn: '检查线速、套准、UV 固化、分切质量和耐磨。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Poor adhesion', cn: '附着不牢' }, likelyCause: { en: 'Adhesive/substrate mismatch, low heat, low pressure, wet ink, incompatible varnish, or surface contamination.', cn: '胶层/底材不匹配、温度低、压力低、油墨未干、光油不兼容或表面污染。' }, action: { en: 'Use final material, confirm ink/varnish curing, clean the surface, and test a stronger adhesive grade.', cn: '使用最终材料，确认油墨/光油固化，清洁表面，并测试更强胶层型号。' } },
      { issue: { en: 'Foil peeling', cn: '掉金 / 脱落' }, likelyCause: { en: 'Durability requirement is higher than the selected foil grade, especially for plastic or alcohol exposure.', cn: '耐性要求高于所选型号，尤其常见于塑料件或酒精接触场景。' }, action: { en: 'Inspect which layer lifts. If loss follows liquid exposure on a cap, compare a suitable resistant grade against the current foil using the same cap and agreed liquid.', cn: '先看脱落的是哪一层。瓶盖接触液体后才掉箔，用同一批盖和约定试液，对比现用箔与相应耐性型号。' } },
      { issue: { en: 'Incomplete transfer', cn: '缺金' }, likelyCause: { en: 'Heat, pressure, dwell time, or die contact is insufficient; release may be too tight for the substrate.', cn: '温度、压力、停留时间或烫版接触不足；离型对该底材偏紧。' }, action: { en: 'Adjust one variable at a time, inspect die contact, and compare an easier-release foil.', cn: '一次调整一个变量，检查烫版接触，并对比更易离型型号。' } },
      { issue: { en: 'Blurry edges', cn: '糊边' }, likelyCause: { en: 'Too much heat, pressure, or dwell time; die is worn; foil releases too easily for small artwork.', cn: '温度、压力或停留时间过高；烫版磨损；对小图案而言离型过易。' }, action: { en: 'Reduce heat/dwell time, check die sharpness, and test clean-release foil for fine details.', cn: '降低温度/停留时间，检查烫版清晰度，并测试适合细节的干净离型膜。' } },
      { issue: { en: 'Pinholes', cn: '针孔' }, likelyCause: { en: 'Dust, rough coating, uneven pressure, or foil grade not designed for large solid areas.', cn: '灰尘、涂层粗糙、压力不均或膜不适合大面积实地。' }, action: { en: 'Clean sheets, improve pressure uniformity, inspect coating, and test solid-area foil.', cn: '清洁纸张，改善压力均匀，检查涂层，并测试大面积适用型号。' } },
      { issue: { en: 'Dull gloss', cn: '光泽暗' }, likelyCause: { en: 'Overheating, surface contamination, matte coating influence, or wrong metallic finish.', cn: '过热、表面污染、哑面涂层影响或金属效果不匹配。' }, action: { en: 'Lower heat if needed, compare finishes on the same material, and approve under final lighting.', cn: '必要时降低温度，在同一材料上对比效果，并在最终光源下确认。' } },
      { issue: { en: 'Foil cracking after folding', cn: '折后开裂' }, likelyCause: { en: 'Stamped area crosses a crease, foil is too brittle, or folding happens before proper conditioning.', cn: '烫印区域跨压线、膜层偏脆，或未充分放置就折叠。' }, action: { en: 'Move artwork away from creases where possible and run folding tests after stamping.', cn: '尽量让图案避开压线，并在烫印后做折叠测试。' } },
    ],
    samplingChecklist: { en: ['Use the final printed/coated/laminated substrate.', 'Record machine type, die material, temperature, pressure, speed, and dwell time.', 'Run only one process change at a time.', 'Define pass/fail rules for tape, rub, scratch, alcohol, heat, folding, and visual inspection.'], cn: ['使用最终印刷/涂层/覆膜底材。', '记录设备类型、烫版材料、温度、压力、速度和停留时间。', '每次只改变一个工艺变量。', '定义胶带、耐磨、耐刮、耐酒精、耐温、折叠和外观的通过标准。'] },
    faqs: [
      { question: { en: 'Why does cosmetic packaging foil peel after alcohol wiping?', cn: '为什么化妆品包装酒精擦拭后掉金？' }, answer: { en: 'The foil grade may not be alcohol resistant, or the plastic/coating surface may not allow strong bonding. Test PC alcohol-resistant foil on the actual part.', cn: '可能是膜型号不耐酒精，也可能是塑料/涂层表面附着不足。应在真实部件上测试耐酒精 PC 箔。' } },
      { question: { en: 'Should I increase temperature when foil does not transfer?', cn: '缺金时是不是只要升温？' }, answer: { en: 'Not always. Heat is one variable, but pressure, die contact, release, substrate roughness, and coating condition can also cause incomplete transfer.', cn: '不一定。温度只是一个变量，压力、烫版接触、离型、底材粗糙度和涂层状态也可能造成缺金。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'Plastics Decorating: Foils, dies and machines for molded parts', titleCn: 'Plastics Decorating：塑料件的烫印材料、模具与机台', url: 'https://plasticsdecorating.com/articles/2024/hot-stamping-plastic-parts-working-with-foils-dies-and-machines/' },
      { label: '2', title: 'PostPress: Troubleshooting paper stocks and coatings', titleCn: 'PostPress：纸张与涂层加工难题', url: 'https://postpressmag.com/articles/2021/working-through-challenges-with-todays-paper-stocks-and-coatings/' },
      { label: '3', title: 'ASTM D5264-98 (2019): Printed material rub testing', titleCn: 'ASTM D5264-98 (2019)：印刷品摩擦测试方法', url: 'https://store.astm.org/d5264-98r19.html' },
      { label: '4', title: 'ISO 2836:2021: Resistance of prints to specified agents', titleCn: 'ISO 2836:2021：印刷品耐特定介质试验的范围', url: 'https://www.iso.org/standard/76452.html' },
    ],
    relatedRoutes: ['guides/cosmetic-packaging-foil-guide', 'guides/hot-stamping-foil-structure-selection-guide', 'products/category/PC', 'products/item/PC-Alcohol', 'quote'],
  },
  {
    slug: 'hot-foil-vs-cold-foil-cosmetic-packaging',
    dateModified: '2026-12-26',
    priority: 2,
    title: { en: 'Hot Foil vs Cold Foil for Cosmetic Packaging', cn: '化妆品包装热烫与冷烫对比指南' },
    metaDescription: { en: 'Compare hot foil and cold foil for cosmetic boxes, labels, cartons, plastic parts, metallic effects, machine setup, cost, durability, and order volume.', cn: '对比化妆品盒、标签、纸盒和塑料件上的热烫与冷烫，包括机器、成本、效果、耐性和订单量。' },
    primaryKeyword: { en: 'hot foil vs cold foil cosmetic packaging', cn: '化妆品包装 热烫 冷烫 区别' },
    secondaryKeywords: { en: ['hot foil stamping cosmetic boxes', 'cold foil cosmetic labels', 'hot stamping vs cold foil packaging'], cn: ['化妆品盒热烫', '化妆品标签冷烫', '包装热烫冷烫对比'] },
    audience: { en: 'Cosmetic packaging buyers, label printers, folding carton factories, and brand teams choosing a metallic decoration process.', cn: '选择金属装饰工艺的化妆品包装采购、标签印刷厂、折叠纸盒厂和品牌团队。' },
    answer: { en: 'Hot foil uses a heated die, pressure, and heat-activated adhesive layers to transfer foil to the substrate. Cold foil uses printed adhesive and UV or LED curing to transfer foil inline during printing. Hot foil is often preferred for premium logos, sharper depth, plastic parts, and shorter high-value decoration areas. Cold foil can be better for high-speed labels, larger metallic print areas, variable effects, and inline production. The best choice depends on substrate, artwork, machine, durability, and order volume.', cn: '热烫通过加热烫版、压力和热激活胶层把膜转移到底材上；冷烫通过印刷胶水并用 UV 或 LED 固化实现联机转移。热烫常用于高端 Logo、立体感更强的局部装饰、塑料件和高价值小面积装饰；冷烫更适合高速标签、大面积金属印刷、可变效果和联机生产。最终选择取决于底材、图案、设备、耐性和订单量。' },
    factors: [
      { label: { en: 'Process principle', cn: '工艺原理' }, guidance: { en: 'Hot foil relies on heat and pressure; cold foil relies on adhesive printing and UV/LED curing.', cn: '热烫依靠温度和压力；冷烫依靠胶水印刷和 UV/LED 固化。' } },
      { label: { en: 'Best cosmetic use', cn: '适合化妆品用途' }, guidance: { en: 'Hot foil fits premium logos on boxes and plastic parts; cold foil fits inline labels and printed metallic effects.', cn: '热烫适合纸盒和塑料件高端 Logo；冷烫适合联机标签和印刷型金属效果。' } },
      { label: { en: 'Cost and speed', cn: '成本和速度' }, guidance: { en: 'Cold foil may be faster inline, but total cost depends on adhesive, curing, waste, setup, and order size.', cn: '冷烫可能联机速度更快，但总成本取决于胶水、固化、损耗、设置和订单量。' } },
    ],
    selectionTable: [
      { factor: { en: 'Machine', cn: '设备' }, confirm: { en: 'Hot foil stamping press or cold foil printing unit', cn: '热烫机或冷烫印刷单元' }, why: { en: 'The process must match the available production line.', cn: '工艺必须匹配现有生产线。' }, ask: { en: 'Do you run flatbed/rotary hot stamping, or inline cold foil with UV/LED curing?', cn: '你使用平压/圆压热烫，还是带 UV/LED 固化的联机冷烫？' } },
      { factor: { en: 'Substrate', cn: '底材' }, confirm: { en: 'Paper, laminated board, label stock, plastic, or coated part', cn: '纸张、覆膜纸板、标签材料、塑料或涂层件' }, why: { en: 'Cold foil depends heavily on adhesive and curing; hot foil depends on heat, pressure, and foil adhesive.', cn: '冷烫高度依赖胶水和固化；热烫依赖温度、压力和膜胶层。' }, ask: { en: 'What is the exact material and surface treatment?', cn: '真实材料和表面处理是什么？' } },
      { factor: { en: 'Visual effect', cn: '视觉效果' }, confirm: { en: 'Embossed premium logo, flat metallic print, holographic effect, or large solid area', cn: '立体高端 Logo、平面金属印刷、镭射效果或大面积实地' }, why: { en: 'Hot foil can provide strong local impact; cold foil can behave more like a printed metallic layer.', cn: '热烫适合强局部质感，冷烫更接近印刷金属层。' }, ask: { en: 'Is the artwork a fine logo, large area, label highlight, or security effect?', cn: '图案是细 Logo、大面积、标签亮点还是防伪效果？' } },
      { factor: { en: 'Order volume', cn: '订单量' }, confirm: { en: 'Short run, premium small area, high-speed label, or long carton run', cn: '短单、高端小面积、高速标签或长版纸盒' }, why: { en: 'Setup, die cost, adhesive cost, curing, and waste change the economics.', cn: '设置、版费、胶水、固化和损耗都会改变成本结构。' }, ask: { en: 'What is the quantity, roll width, stamping area, and repeat frequency?', cn: '数量、卷宽、烫印面积和复购频率是多少？' } },
    ],
    articleSections: [
      {
        title: { en: 'When hot foil is usually stronger', cn: '什么时候热烫更合适' },
        body: {
          en: [
            'Hot foil is often the better starting point for premium cosmetic carton logos, perfume box crests, compact case decoration, plastic caps, and small high-value metallic elements. It can create a crisp, luxury mark when the foil, substrate, die, and process are matched.',
            'Hot foil also gives buyers more options on paper, leather-like materials, and many plastic parts, but each substrate still needs sampling. Plastic parts in cosmetic packaging should be tested for adhesion, rub resistance, alcohol resistance, and heat deformation.',
          ],
          cn: [
            '高端化妆品纸盒 Logo、香水盒徽标、粉盒装饰、塑料瓶盖和高价值小面积金属元素通常更适合先测试热烫。只要膜、底材、烫版和工艺匹配，就能形成清晰的高端标识。',
            '热烫在纸张、类皮材料和许多塑料件上也有更多选择，但每种底材仍需打样。化妆品塑料件需要测试附着、耐磨、耐酒精和热变形。',
          ],
        },
      },
      {
        title: { en: 'When cold foil is usually stronger', cn: '什么时候冷烫更合适' },
        body: {
          en: [
            'Cold foil can be efficient for pressure-sensitive cosmetic labels, inline label printing, large metallic backgrounds, variable digital enhancement, and jobs where metallic foil needs to integrate with printed graphics.',
            'Cold foil performance depends on adhesive laydown, UV/LED curing energy, registration, and the label or carton surface. Buyers should treat the adhesive and curing system as part of the foil specification.',
          ],
          cn: [
            '压敏化妆品标签、联机标签印刷、大面积金属背景、可变数码增效，以及需要金属效果与印刷图形融合的订单，冷烫可能更高效。',
            '冷烫表现取决于胶水上胶量、UV/LED 固化能量、套准和标签或纸盒表面。采购应把胶水和固化体系也视为膜规格的一部分。',
          ],
        },
      },
    ],
    substrateFit: [
      { substrate: { en: 'Perfume box / cosmetic carton', cn: '香水盒 / 化妆品纸盒' }, recommendedFoil: { en: 'Hot Foil', cn: '热烫箔' }, note: { en: 'Good for premium logos, fine edges, and localized metallic highlights.', cn: '适合高端 Logo、细边缘和局部金属亮点。' } },
      { substrate: { en: 'Cosmetic label stock', cn: '化妆品标签材料' }, recommendedFoil: { en: 'Cold Foil or Hot Foil', cn: '冷烫膜或热烫箔' }, note: { en: 'Cold foil is efficient inline; hot foil may be better for premium small logos.', cn: '冷烫适合联机效率，热烫适合高端小面积 Logo。' } },
      { substrate: { en: 'Plastic caps / ABS parts', cn: '塑料瓶盖 / ABS 件' }, recommendedFoil: { en: 'Hot Foil / PC Plastic Foil', cn: '热烫箔或 PC 塑胶箔', product: 'category/PC' }, note: { en: 'Usually needs plastic-grade foil and alcohol-resistance validation.', cn: '通常需要塑胶级箔并验证耐酒精。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Cold foil does not transfer evenly', cn: '冷烫转移不均' }, likelyCause: { en: 'Adhesive laydown, UV/LED curing, surface wetting, or foil release mismatch.', cn: '上胶量、UV/LED 固化、表面润湿或膜离型不匹配。' }, action: { en: 'Test adhesive, curing energy, line speed, and foil release together.', cn: '联合测试胶水、固化能量、线速和膜离型。' } },
      { issue: { en: 'Hot foil edge is too heavy', cn: '热烫边缘过重' }, likelyCause: { en: 'Heat, pressure, or dwell time too high for the artwork.', cn: '温度、压力或停留时间对图案过高。' }, action: { en: 'Reduce process intensity and test a cleaner-release foil.', cn: '降低工艺强度，并测试离型更清晰的膜。' } },
    ],
    samplingChecklist: { en: ['Confirm whether the line supports hot foil, cold foil, or both.', 'Send substrate, ink, lamination, varnish, and adhesive/UV curing details.', 'Define artwork area, minimum line width, expected metallic effect, order volume, and durability test.', 'Compare hot foil and cold foil samples on the same cosmetic packaging material when possible.'], cn: ['确认产线支持热烫、冷烫或两者。', '提供底材、油墨、覆膜、光油以及胶水/UV 固化信息。', '定义图案面积、最小线宽、目标金属效果、订单量和耐性测试。', '尽量在同一化妆品包装材料上对比热烫和冷烫样品。'] },
    faqs: [
      { question: { en: 'Is cold foil always cheaper for cosmetic labels?', cn: '化妆品标签冷烫一定更便宜吗？' }, answer: { en: 'No. Cold foil can reduce inline handling, but total cost depends on adhesive, curing, waste, speed, setup, and order volume.', cn: '不一定。冷烫可以减少联机处理，但总成本取决于胶水、固化、损耗、速度、设置和订单量。' } },
      { question: { en: 'Can cold foil be used on plastic caps?', cn: '冷烫能用于塑料瓶盖吗？' }, answer: { en: 'Cold foil is mainly used with printed adhesive systems. Plastic caps more often require hot stamping with plastic-grade foil, but the exact process must be tested.', cn: '冷烫主要依赖印刷胶水体系。塑料瓶盖更常用塑胶级热烫箔，但具体工艺必须测试确认。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'PostPress: Matching metallic effects to a print job', titleCn: 'PostPress：为印刷订单选择金属效果工艺', url: 'https://postpressmag.com/articles/2025/metallic-embellishments-for-print-finding-the-right-fit/' },
      { label: '2', title: 'UNIVACCO: Narrow-web cold foil process notes', titleCn: 'UNIVACCO：窄幅冷烫应用说明', url: 'https://www.univacco.com/narrow-web-cold-foil.htm' },
      { label: '3', title: 'UNIVACCO: Sheet-fed offset cold foil', titleCn: 'UNIVACCO：单张纸胶印冷烫', url: 'https://www.univacco.com/sheet-fed-offset-cold-foil.htm' },
      { label: '4', title: 'PostPress: A cosmetic box with foil and embossing', titleCn: 'PostPress：化妆品盒烫金与压凸实例', url: 'https://postpressmag.com/articles/2025/cosmetic-box-captivates-with-foil-and-embossing/' },
    ],
    relatedRoutes: ['guides/uv-cold-foil-troubleshooting', 'guides/cosmetic-packaging-foil-guide', 'guides/hot-foil-vs-cold-foil-vs-holographic', 'products/category/DIGITAL', 'products/category/PC', 'products/category/PK', 'quote'],
  },
  {
    slug: 'hot-stamping-foil-substrate-compatibility-and-compliance',
    dateModified: '2026-12-27',
    search: {
      en: { title: 'Hot Foil on Paper, Plastic & Leather: Tests and Specs', description: 'Match foil to the outermost coating on paper, PP, PET, ABS or leather. Separate adhesion and rub tests from requests for REACH and packaging documents.' },
      cn: { title: '纸张、塑料和皮革烫金膜怎么选？附着测试与合规文件', description: '烫印接触的是涂层、覆膜还是树脂？按真实表面比较纸板、PP、PET、ABS 和皮革，区分附着与耐磨实测、REACH 资料和包装文件。' },
    },
    priority: 2,
    title: { en: 'Hot Stamping Foil Substrate Compatibility and Compliance Guide', cn: '烫金膜底材适配与合规检测指南' },
    metaDescription: { en: 'Match hot foil to coated board, PP, PET, ABS and leather. Separate adhesion and rub tests from EU packaging, REACH and buyer documentation requests.', cn: '按涂布纸、PP、PET、ABS 和皮革的实际烫印面选箔，分清附着与耐磨试验、欧盟包装与 REACH 要求，以及客户另行指定的材料文件。' },
    primaryKeyword: { en: 'hot stamping foil substrate compatibility', cn: '烫金膜底材适配' },
    secondaryKeywords: { en: ['hot stamping foil compliance', 'foil for coated paper PP PE PVC PET ABS', 'REACH RoHS hot stamping foil', 'alcohol resistant cosmetic foil'], cn: ['烫金膜合规', '涂布纸 PP PE PVC PET ABS 烫金膜', 'REACH RoHS 烫金膜', '耐酒精化妆品烫金膜'] },
    audience: { en: 'Packaging buyers, cosmetic packaging engineers, label printers, gift box factories, plastic component suppliers, and quality teams preparing export orders.', cn: '准备出口订单的包装采购、化妆品包材工程师、标签印刷厂、礼盒厂、塑料件供应商和品质团队。' },
    answer: { en: 'Name the layer the foil touches: bare resin, ink, varnish, laminate or topcoat. Prove adhesion on that surface. Separately, ask which market, component and material revision the documentation must cover. A rub test cannot establish compliance, and a material declaration cannot predict peeling.', cn: '先写清烫金膜实际接触的是树脂、墨层、光油、覆膜还是面涂，在这一层验证附着。文件则要另问销售市场、具体部件和材料版本。耐磨通过不等于合规，材料声明也不能预判掉金。' },
    factors: [
      { label: { en: 'Surface treatment', cn: '表面处理' }, guidance: { en: 'Ink, varnish, lamination, coating, primer, or anti-scratch treatment can change foil adhesion more than the substrate name.', cn: '油墨、光油、覆膜、涂层、底涂或防刮处理对附着的影响可能大于底材名称本身。' } },
      { label: { en: 'Required tests', cn: '测试要求' }, guidance: { en: 'Define rub, scratch, tape, cross-cut, alcohol, heat, folding, and aging tests before sample approval.', cn: '在样品确认前定义耐磨、耐刮、胶带、百格、耐酒精、耐温、耐折和老化测试。' } },
      { label: { en: 'Documentation', cn: '文件要求' }, guidance: { en: 'Tie each requested document to a named part, grade, colour, revision and intended market.', cn: '把每份文件与部件、型号、颜色、版本和销售市场对应。' } },
    ],
    articleSections: [
      {
        title: { en: 'Substrate names are not enough', cn: '只知道底材名称还不够' },
        body: {
          en: [
            'A buyer may say the job is paper, plastic, or leather, but foil selection depends on the real stamping surface. Coated paper with dry ink behaves differently from UV varnished paper. Matte lamination behaves differently from gloss lamination. PP behaves differently after flame treatment or primer. Synthetic leather varies by coating, texture depth, and heat tolerance.',
            'For this reason, PINTE recommends sending real production samples instead of generic material names. Photos and datasheets help, but adhesion and transfer must be confirmed on the actual production substrate.',
          ],
          cn: [
            '采购可能说这是纸、塑料或皮革，但烫金膜选型取决于真实烫印表面。已干油墨的涂布纸不同于 UV 光油纸；哑膜不同于亮膜；PP 做过火焰处理或底涂后表现也不同；合成革还会受涂层、纹理深度和耐热影响。',
            '因此，PINTE 建议提供真实量产样品，而不是只提供材料名称。照片和资料表有帮助，但附着和转移必须在实际生产底材上确认。',
          ],
        },
      },
      {
        title: { en: 'Compliance and durability for cosmetic packaging', cn: '化妆品包装的合规与耐性' },
        body: {
          en: [
            'For an EU carton, check the packaging rules separately from any chemical information requested under REACH. The RoHS Directive concerns electrical and electronic equipment. Do not treat a customer request for a RoHS screen as a general packaging certificate. Ask the responsible compliance team to confirm the scope [2–4].',
            'Durability tests should match the real use case. Perfume caps may need alcohol wiping. Makeup compacts may need rub and scratch tests. Folding cartons may need fold-crack checks. Labels may need abrasion, tape, and storage-condition tests.',
            'A supplier should avoid promising universal compliance for every order without checking the exact foil, color, substrate, and market requirement. The practical approach is to confirm documents and tests before mass production.',
          ],
          cn: [
            '出口欧盟的纸盒，先核对包装要求，再分别核实 REACH 涉及的化学品信息。RoHS 指令针对电气电子设备。即使品牌单独要求做 RoHS 物质筛查，也不能把报告当作包装通用合格证。具体适用范围由负责合规的团队核实 [2–4]。',
            '耐性测试应匹配真实使用场景。香水瓶盖可能需要耐酒精擦拭；彩妆粉盒可能需要耐磨和耐刮；折叠纸盒可能需要折后开裂测试；标签可能需要耐摩擦、胶带和仓储条件测试。',
            '供应商不应在未确认具体膜、颜色、底材和市场要求前承诺所有订单通用合规。更实际的做法是在量产前确认文件和测试项目。',
          ],
        },
      },
    ],
    substrateFit: [
      { substrate: { en: 'Coated paper', cn: '涂布纸' }, recommendedFoil: { en: 'PK / Packaging Metallic Foil', cn: 'PK 系列或包装金属箔', product: 'category/PK' }, note: { en: 'Check ink curing, coating compatibility, tape adhesion, and edge sharpness.', cn: '检查油墨固化、涂层兼容、胶带附着和边缘清晰。' } },
      { substrate: { en: 'UV varnished paper', cn: 'UV 光油纸' }, recommendedFoil: { en: 'Foil for Varnished Surfaces', cn: '光油表面用箔' }, note: { en: 'Check UV curing, surface energy, and adhesion after storage.', cn: '检查 UV 固化、表面能和放置后的附着。' } },
      { substrate: { en: 'Rough paper / specialty paper', cn: '粗糙纸 / 特种纸' }, recommendedFoil: { en: 'PK Brown Back / Easy-release Foil', cn: 'PK 咖啡底或易离型箔', product: 'category/PK' }, note: { en: 'Check incomplete transfer, pinholes, pressure marks, and large-area uniformity.', cn: '检查缺金、针孔、压痕和大面积均匀度。' } },
      { substrate: { en: 'PP / PE / PVC', cn: 'PP / PE / PVC' }, recommendedFoil: { en: 'PC Plastic Foil with Pretreatment if Needed', cn: 'PC 塑胶箔，按需做预处理', product: 'category/PC' }, note: { en: 'Check surface energy, primer/flame/corona treatment, adhesion, heat, and alcohol resistance.', cn: '检查表面能、底涂/火焰/电晕处理、附着、耐热和耐酒精。' } },
      { substrate: { en: 'PET / ABS / PP components', cn: 'PET / ABS / PP 部件' }, recommendedFoil: { en: 'PC Plastic Foil', cn: 'PC 塑胶箔', product: 'category/PC' }, note: { en: 'Check molded-part contamination, deformation, cross-cut adhesion, rub, and alcohol wipe.', cn: '检查注塑件污染、变形、百格附着、耐磨和酒精擦拭。' } },
      { substrate: { en: 'Laminates', cn: '覆膜材料' }, recommendedFoil: { en: 'Foil Matched to Lamination Film', cn: '按覆膜种类配箔' }, note: { en: 'Check matte/gloss/soft-touch film type, slip, adhesion, and scratch resistance.', cn: '检查哑膜/亮膜/肤感膜类型、滑移、附着和耐刮。' } },
      { substrate: { en: 'Synthetic leather / PU / PVC leather', cn: '合成革 / PU / PVC 皮革' }, recommendedFoil: { en: 'PK / Leather-suitable Foil', cn: 'PK 系列或皮革专用箔', product: 'item/PK-Heavy' }, note: { en: 'Check texture depth, pressure mark, heat tolerance, flexibility, and rub resistance.', cn: '检查纹理深度、压痕、耐热、柔韧和耐磨。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Same foil works on one paper but fails on another', cn: '同一款膜在一种纸上可以，另一种纸不行' }, likelyCause: { en: 'Different coating, ink, varnish, lamination, roughness, or curing condition.', cn: '涂层、油墨、光油、覆膜、粗糙度或固化状态不同。' }, action: { en: 'Test each production substrate separately and record the exact surface treatment.', cn: '每种量产底材分别测试，并记录准确表面处理。' } },
      { issue: { en: 'Plastic part fails adhesion test', cn: '塑料件附着测试失败' }, likelyCause: { en: 'Low surface energy, mold release contamination, wrong adhesive grade, or heat sensitivity.', cn: '表面能低、脱模剂污染、胶层等级错误或耐热不足。' }, action: { en: 'Clean or pretreat the part and test PC plastic foil with the required durability method.', cn: '清洁或预处理部件，并用指定耐性方法测试 PC 塑胶箔。' } },
      { issue: { en: 'Compliance document does not match order', cn: '合规文件与订单不匹配' }, likelyCause: { en: 'Document was requested after color, foil grade, or market requirement changed.', cn: '颜色、膜型号或市场要求变化后才补要文件。' }, action: { en: 'Confirm required documents before sampling and link them to foil grade, color, and batch.', cn: '打样前确认所需文件，并关联到膜型号、颜色和批次。' } },
    ],
    samplingChecklist: { en: ['Send real substrate samples and surface treatment details.', 'List required tests: tape, cross-cut, rub, scratch, alcohol, heat, folding, aging, or migration-related checks.', 'Separate market requirements from buyer forms. Check part numbers and lot references.', 'Approve foil only after the required tests pass on the final substrate.'], cn: ['提供真实底材样品和表面处理信息。', '列出所需测试：胶带、百格、耐磨、耐刮、耐酒精、耐温、耐折、老化或迁移相关检查。', '分开列明市场要求与客户表格，核对零件编号和批次。', '只有在最终底材上通过所需测试后再确认膜。'] },
    faqs: [
      { question: { en: 'Does PINTE foil support REACH or RoHS documents?', cn: 'PINTE 烫金膜能提供 REACH 或 RoHS 文件吗？' }, answer: { en: 'Document availability depends on foil grade, color, batch, and buyer requirement. Confirm the required documents before sampling or bulk order approval.', cn: '文件可提供情况取决于膜型号、颜色、批次和客户要求。请在打样或批量确认前说明所需文件。' } },
      { question: { en: 'Can one foil work on coated paper, plastic, and leather?', cn: '一款膜能同时烫涂布纸、塑料和皮革吗？' }, answer: { en: 'Sometimes a foil has broad compatibility, but procurement should not assume it. Paper, plastic, and leather should each be sampled because adhesive and release needs differ.', cn: '有些型号兼容范围较广，但采购不能默认。纸、塑料和皮革应分别打样，因为胶层和离型需求不同。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'Vetaphone: Using dyne pens to check film before converting', titleCn: 'Vetaphone：加工前检查薄膜表面润湿性', url: 'https://www.vetaphone.com/knowledge-hub/checking-your-surface-energy-using-dyne-pens/' },
      { label: '2', title: 'European Commission: EU packaging and packaging waste', titleCn: 'European Commission：欧盟包装与包装废弃物要求', url: 'https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en' },
      { label: '3', title: 'European Commission: REACH and chemical substances', titleCn: 'European Commission：REACH 与化学品管理', url: 'https://environment.ec.europa.eu/topics/chemicals/reach-regulation_en' },
      { label: '4', title: 'European Commission: Scope of the RoHS Directive', titleCn: 'European Commission：RoHS 指令适用范围', url: 'https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en' },
      { label: '5', title: 'ASTM D3359-23: Tape testing: scope and limitations', titleCn: 'ASTM D3359-23：胶带试验范围与局限', url: 'https://store.astm.org/d3359-23.html' },
    ],
    relatedRoutes: ['guides/cosmetic-packaging-foil-guide', 'guides/hot-stamping-foil-structure-selection-guide', 'products/category/PC', 'products/category/PK', 'products/category/PLPY', 'quote'],
  },
  {
    slug: 'hot-stamping-sampling-checklist',
    dateModified: '2026-12-27',
    search: {
      en: { title: 'Hot Stamping Foil: 12 Sample Checks + Trial Sheet', description: 'Download a press trial PDF and Excel cost sheet. Check stock, die temperature, dwell time and adhesion before approving a roll for production.' },
      cn: { title: '烫金膜打样的 12 项检查｜附试机记录表和成本表', description: '版温、压力、停留时间和附着力怎么验？下载 PDF 试机记录表和 Excel 成本表，对照底材、图稿、设备与卷材规格，再确认批量订单。' },
    },
    priority: 5,
    worksheet: 'hot-stamping',
    title: { en: 'Hot Stamping Foil Sampling Checklist: 12 Parameters to Confirm Before Bulk Purchase', cn: '烫金膜打样测试清单：采购前必须确认的 12 个参数' },
    metaDescription: { en: 'A procurement checklist for sample testing hot stamping foil before bulk orders: substrate, temperature, pressure, speed, adhesion, durability, width, MOQ, and repeatability.', cn: '烫金膜批量采购前的打样测试清单，覆盖底材、温度、压力、速度、附着力、耐性、宽幅、起订量和复购稳定性。' },
    primaryKeyword: { en: 'hot stamping foil sampling checklist', cn: '烫金膜打样测试清单' },
    secondaryKeywords: { en: ['foil sample testing', 'hot stamping test parameters', 'foil procurement checklist'], cn: ['烫金膜打样', '烫金测试参数', '烫金膜采购清单'] },
    audience: { en: 'Procurement teams and production engineers approving foil before bulk purchasing.', cn: '批量采购前负责确认烫金膜的采购团队和生产工程师。' },
    answer: { en: 'Before buying hot stamping foil in bulk, confirm 12 parameters: substrate, surface treatment, ink/lamination, artwork detail, stamping area, machine type, die material, temperature, pressure, dwell time, durability test, and roll specification. A good supplier should recommend models based on this information and provide sample support before mass production.', cn: '批量采购烫金膜前必须确认 12 个参数：底材、表面处理、油墨/覆膜、图案细节、烫印面积、设备类型、版材、温度、压力、停留时间、耐性测试和卷料规格。合格供应商应能根据这些信息推荐型号，并在量产前提供打样支持。' },
    factors: [
      { label: { en: 'Real substrate', cn: '真实底材' }, guidance: { en: 'Test on the actual production material, not a similar-looking substitute.', cn: '必须在真实生产底材上测试，不能用看起来相似的替代材料。' } },
      { label: { en: 'Recorded parameters', cn: '参数记录' }, guidance: { en: 'Record every heat, pressure, speed, and dwell-time setting so results can be repeated.', cn: '记录每次温度、压力、速度和停留时间，确保结果可复现。' } },
      { label: { en: 'Approval standard', cn: '验收标准' }, guidance: { en: 'Define pass/fail criteria before testing: tape, rub, alcohol, scratch, folding, or aging.', cn: '测试前定义通过标准：胶带、耐磨、耐酒精、耐刮、折线或老化。' } },
    ],
    substrateFit: [
      { substrate: { en: 'Paperboard', cn: '纸板' }, recommendedFoil: { en: 'PK / PLPY / Metallic Foil', cn: 'PK、PL/PY 系列或金属箔' }, note: { en: 'Confirm ink, coating, lamination, and roughness.', cn: '确认油墨、涂层、覆膜和粗糙度。' } },
      { substrate: { en: 'Plastic part', cn: '塑胶件' }, recommendedFoil: { en: 'PC Plastic Foil', cn: 'PC 塑胶箔', product: 'category/PC' }, note: { en: 'Confirm resin type and surface treatment.', cn: '确认树脂类型和表面处理。' } },
      { substrate: { en: 'Leather / PU / PVC', cn: '真皮 / PU / PVC' }, recommendedFoil: { en: 'PK / Leather-suitable Foil', cn: 'PK 系列或皮革专用箔', product: 'item/PK-Heavy' }, note: { en: 'Confirm texture depth, softness, and heat tolerance.', cn: '确认纹理深度、软硬度和耐温。' } },
    ],
    troubleshooting: [
      { issue: { en: 'Sample passes but bulk fails', cn: '打样通过但量产失败' }, likelyCause: { en: 'Different substrate batch, unrecorded parameter change, or roll/batch variation.', cn: '底材批次不同、参数未记录或卷料批次差异。' }, action: { en: 'Lock the substrate batch, record settings, and confirm repeat-order tolerance.', cn: '锁定底材批次，记录参数，并确认复购批次容差。' } },
      { issue: { en: 'Supplier cannot recommend a model', cn: '供应商无法推荐型号' }, likelyCause: { en: 'Insufficient technical data or weak application knowledge.', cn: '技术信息不足或应用经验薄弱。' }, action: { en: 'Provide substrate and process details; choose suppliers with application support.', cn: '提供底材和工艺信息，并选择有应用支持的供应商。' } },
    ],
    samplingChecklist: {
      en: ['Substrate name and real samples', 'Ink, coating, lamination, or varnish details', 'Artwork size and minimum line width', 'Stamping machine type', 'Die material and hardness', 'Temperature range', 'Pressure range', 'Dwell time / speed', 'Stamping area percentage', 'Adhesion test method', 'Rub/alcohol/scratch/folding test method', 'Roll width, length, core size, MOQ, and delivery schedule'],
      cn: ['底材名称与真实样品', '油墨、涂层、覆膜或光油信息', '图案尺寸和最小线宽', '烫印设备类型', '版材和硬度', '温度范围', '压力范围', '停留时间/速度', '烫印面积占比', '附着力测试方法', '耐磨/耐酒精/耐刮/耐折测试方法', '宽幅、卷长、卷芯、起订量和交期'],
    },
    faqs: [
      { question: { en: 'Can I approve foil only by color card?', cn: '只看色卡可以确认烫金膜吗？' }, answer: { en: 'No. Color cards help narrow choices, but approval must happen on the real substrate and production process.', cn: '不建议。色卡只能缩小选择范围，最终必须在真实底材和生产工艺上确认。' } },
      { question: { en: 'How many test points should I run?', cn: '打样要测试几个参数点？' }, answer: { en: 'Run at least 3-5 temperature points and adjust pressure/speed one variable at a time.', cn: '建议至少测试 3-5 个温度点，并一次只调整压力或速度中的一个变量。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'PostPress: Foil press setup and registration', titleCn: 'PostPress：烫印校机与套准', url: 'https://postpressmag.com/articles/2024/foil-set-up-and-makeready-on-a-clamshell-press/' },
      { label: '2', title: 'ASTM D3359-23: Tape testing: scope and limitations', titleCn: 'ASTM D3359-23：胶带试验范围与局限', url: 'https://store.astm.org/d3359-23.html' },
      { label: '3', title: 'ASTM D5264-98 (2019): Printed material rub testing', titleCn: 'ASTM D5264-98 (2019)：印刷品摩擦测试方法', url: 'https://store.astm.org/d5264-98r19.html' },
    ],
    relatedRoutes: ['guides/hot-stamping-foil-buying-guide', 'guides/hot-stamping-troubleshooting', 'quote'],
  },
  {
    slug: 'hot-stamping-foil-community-qa-citation-guide',
    priority: 2,
    dateModified: '2026-12-26',
    worksheet: 'hot-stamping',
    title: { en: 'Hot Stamping Temperature, Dwell Time and Pressure: Q&A', cn: '烫金技术问答：版温、压力与停留时间怎么调？' },
    metaDescription: {
      en: 'Learn how to check actual die temperature, isolate dwell time and compare foil adhesion after a speed change. Includes a printable trial sheet.',
      cn: '烫金机显示温度与实测版温为什么不同？加速后出现漏烫，先动压力还是停留时间？这份工艺问答附可打印的热烫试机记录表。',
    },
    primaryKeyword: { en: 'Hot stamping parameters', cn: '烫金工艺参数' },
    secondaryKeywords: { en: ['die temperature', 'hot stamping dwell time', 'foil adhesion test'], cn: ['实测版温', '烫金停留时间', '附着力测试'] },
    audience: { en: 'Press operators, tooling engineers and buyers approving a repeat job.', cn: '调机机长、烫版工程师与复购验收人员。' },
    answer: {
      en: 'There is no universal stamping temperature. Start with the trial range for the exact foil and surface. Check the contact pattern and measured die temperature, hold pressure and dwell fixed, then compare one setting at a time. Keep the lowest-stress setting that repeats cleanly at production speed without marking the part.',
      cn: '烫金没有通用温度。先拿到对应型号与表面的试机范围，确认接触均匀，再测版面实际温度。固定压力与停留时间，每次只改一项。优先选在量产速度下能重复烫全、边缘清楚、又不压伤底材的温和条件。',
    },
    factors: [
      { label: { en: 'What is the temperature reading?', cn: '温度读数来自哪里？' }, guidance: { en: 'Log the set point and the measured working face separately. Identify the measurement point and instrument.', cn: '分开记控制器设定值和工作面实测值，写明测点及仪器。' } },
      { label: { en: 'Is contact even?', cn: '接触是否均匀？' }, guidance: { en: 'A weak corner beside a crushed edge calls for a fixture or make-ready check, not more pressure across the entire die.', cn: '一角没烫上，另一边却已经压伤，优先查治具支撑和垫版，不要整版继续加压。' } },
      { label: { en: 'Does it repeat at speed?', cn: '提速后能否复现？' }, guidance: { en: 'A single good impression at start-up proves little. Compare a steady run and a restart under the same settings.', cn: '开机第一张合格并不足够，要比较连续生产稳定后和停机重启后的样张。' } },
    ],
    articleSections: [
      {
        title: { en: 'What changes when the press runs faster?', cn: '提速后，实际变了哪几个条件？' },
        body: {
          en: [
            'On a platen press, cycle time includes feed, closing, contact, opening and delivery. A faster cycle may shorten contact, or it may only shorten the feed interval. Check the machine record instead of dividing a minute by the number of impressions and calling that dwell.',
            'For a rotary contact, an estimate is contact length in the direction of travel divided by surface speed in the same units. For example, a measured 6 mm contact zone at 30 m/min (500 mm/s) gives about 0.012 s. This is an illustration, not a setting. Pressure, compliance and slip can change the effective contact length.',
            'Compare the die reading at start-up and after a stable run. A shorter interval between cycles can leave less time for heat recovery even when the indicated dwell has not changed.',
          ],
          cn: [
            '平压机一个循环包括进料、合压、接触、开压与出料。加速可能缩短接触时间，也可能只缩短送料间隔。应查看设备记录，不能直接用一分钟除以冲次就当成停留时间。',
            '滚烫可以用沿运行方向的接触长度除以同单位表面线速度做估算。假设接触区实测为 6 mm，线速度为 30 m/min，即 500 mm/s，估算接触时间为 0.012 秒。这是换算示例，不是推荐设定；压力、弹性和滑移都可能改变有效接触长度。',
            '另把开机与连续运行稳定后的实测版温放在一起看。即使设定停留时间没变，两次接触间的回温时间也可能变短。',
          ],
        },
      },
      {
        title: { en: 'How do two suppliers compare a trial?', cn: '两家供应商如何在同一条件下比较？' },
        body: {
          en: [
            'First give both a retained piece of the same finished stock and one artwork file with a solid, a reverse line and the smallest type. Agree on the light source, inspection area, conditioning time and end-use test before looking at samples.',
            'Run the current grade as a control. For the alternative, establish its own approved process window before comparing throughput and rejects. One press setting can favour one adhesive system. Send the used carrier, finished part and signed reference with matching sample IDs.',
          ],
          cn: [
            '先给双方同批印后底材和同一份图稿，图稿包含实地、反白线和最小文字。看样前就约定光源、检查区域、放置时间与终端测试项目。',
            '用现有型号做对照。替代型号应先在其允许条件下找出可用窗口，再比较产能和废品；强制共用一个设定可能偏向某一类胶层。寄回同号的废膜、成品及签样，方便复查。',
          ],
        },
      },
    ],
    substrateFit: [
      { substrate: { en: 'Textured board', cn: '纹理纸板' }, recommendedFoil: { en: 'PINTE PK', cn: '品特 PK 系列', product: 'category/PK' }, note: { en: 'Check valleys for gaps and peaks for crushed texture.', cn: '凹处看缺金，凸处看纹理有无压塌。' } },
      { substrate: { en: 'Moulded cap', cn: '注塑瓶盖' }, recommendedFoil: { en: 'PINTE PC', cn: '品特 PC 系列', product: 'category/PC' }, note: { en: 'Check resin, coating and part support before testing wipe resistance.', cn: '先确认树脂、涂饰和治具支撑，再测擦拭耐性。' } },
      { substrate: { en: 'Dark card with an opaque logo', cn: '深色卡纸上的不透明标识' }, recommendedFoil: { en: 'PINTE PL/PY', cn: '品特 PL/PY 系列', product: 'category/PLPY' }, note: { en: 'Judge coverage and edge definition on the original ink colour.', cn: '在实际油墨底色上看遮盖与边缘。' } },
    ],
    troubleshooting: [
      { issue: { en: 'First sheets pass, later sheets lose detail', cn: '开机合格，连续运行后丢细节' }, likelyCause: { en: 'Heat recovery, feed or contact may be drifting.', cn: '可能存在回温、走箔或接触条件漂移。' }, action: { en: 'Compare actual die readings and carrier marks at both points. Repeat the original speed before changing another setting.', cn: '对照两个时点的实测版温和载膜痕迹，回原速度复测后再动下一项。' } },
      { issue: { en: 'A good flat proof fails on the cap', cn: '平片合格，实盖失败' }, likelyCause: { en: 'The fixture may not support a curved or thin wall.', cn: '弧面或薄壁部位可能缺乏支撑。' }, action: { en: 'Compare the location of the defect with the fixture and part drawing. Verify support before another foil trial [2].', cn: '将缺陷位置与治具和部件图纸对照，先核对支撑，再试其他箔 [2]。' } },
    ],
    samplingChecklist: {
      en: ['Note the measurement method, units and contact geometry.', 'Retain samples at start-up and at production speed.', 'Check adhesion after the agreed waiting period.', 'Record the result after folding or assembly.'],
      cn: ['记录测量方法、单位和接触方式。', '分别保留开机与量产速度下的样品。', '按约定放置时间复核附着。', '记录折盒或装配后的表现。'],
    },
    faqs: [
      { question: { en: 'Can I copy a pressure reading from another press?', cn: '另一台机的压力数字能直接照搬吗？' }, answer: { en: 'No. A supply gauge is not the local pressure on the image. Compare tooling, support, image area and the actual impression before transferring a setup.', cn: '不能。供气或油压表读数不等于图文处实际接触压力。先比较烫版、支撑、图文面积与压印痕迹。' } },
      { question: { en: 'What if more heat fixes a gap but fills fine text?', cn: '升温补好了实地，细字却糊了怎么办？' }, answer: { en: 'Return to the previous condition. Check contact on the solid and compare a different release grade. If neither grade preserves both areas, trial separate passes.', cn: '回到原条件，核对实地接触，再试不同离型特性的箔。若始终不能兼顾，可比较分两道烫的结果。' } },
      { question: { en: 'When is a trial ready for approval?', cn: '什么情况下可以签样？' }, answer: { en: 'Require repeatable transfer, legible detail and the agreed end-use tests on actual parts, including any specified chemical or wear exposure [1].', cn: '量产实件要能重复转移、细节可读，并通过双方约定的终端测试，包括指定的接触液或磨损条件 [1]。' } },
    ],
    sourceReferences: [
      { label: '1', title: 'Plastics Decorating: foil, die and fixture selection for moulded parts', url: 'https://plasticsdecorating.com/articles/2024/hot-stamping-plastic-parts-working-with-foils-dies-and-machines/' },
      { label: '2', title: 'Plastics Decorating: tooling and contact on curved parts', url: 'https://plasticsdecorating.com/articles/2016/hot-stamp-heat-transfer-tooling-and-application/' },
    ],
    relatedRoutes: ['guides/hot-stamping-troubleshooting', 'guides/hot-stamping-sampling-checklist', 'products/category/PC', 'quote'],
  },
  {
    slug: 'hot-stamping-foil-buyer-questions',
    priority: 1,
    dateModified: '2026-12-26',
    title: {
      en: 'Buying Hot Stamping Foil: 32 Questions and Answers',
      cn: '烫金膜采购 32 问：从选型、打样到批量验收',
    },
    metaDescription: {
      en: 'Compare grades, roll sizes and cost per good piece. See what to test on cartons, labels, cosmetic caps and leather before a repeat order.',
      cn: '纸盒、标签、化妆品瓶盖和皮具该用哪种烫金膜？32 个采购问题逐项说明底材匹配、分切宽幅、打样方法、合格品成本与复购验收。',
    },
    primaryKeyword: {
      en: 'hot stamping foil buyer questions',
      cn: '烫金膜采购问题',
    },
    secondaryKeywords: {
      en: ['hot stamping foil procurement', 'hot foil buyer guide', 'foil stamping questions', 'hot stamping foil supplier checklist'],
      cn: ['烫金膜采购指南', '烫金纸采购问题', '电化铝采购', '烫金膜供应商清单'],
    },
    audience: {
      en: 'Packaging factory buyers, print factory buyers, gift box makers, cosmetic packaging buyers, label printers, plastic decoration suppliers, and leather goods factories.',
      cn: '包装厂、印刷厂、礼盒厂、化妆品包材厂、标签印刷厂、塑料件烫印厂和皮具厂采购负责人。',
    },
    answer: {
      en: 'Ask for the grade code, a sample roll and its production lot before you compare prices. Test on the actual finished surface and agree on what counts as a pass. A cheap roll can cost more per good carton if the operator must slow the press or discard parts after folding.',
      cn: '询价时先拿到型号、样卷与批次信息，用实际印后表面试机，约定怎样才算合格。报价便宜的卷料如果要降速，或者折盒后才掉金，摊到每个合格纸盒上反而可能更贵。',
    },
    factors: [
      { label: { en: 'First enquiry', cn: '首次询价' }, guidance: { en: 'Attach the artwork, substrate finish, machine model and planned run length.', cn: '附上图稿、底材表面工艺、机型和计划产量。' } },
      { label: { en: 'Trial order', cn: '试样订单' }, guidance: { en: 'Specify winding direction, slit width, roll core and a reference sample ID.', cn: '确认收卷方向、分切宽幅、卷芯和标准样编号。' } },
      { label: { en: 'Repeat order', cn: '批量复购' }, guidance: { en: 'Compare the delivery lot with a signed sample under the same lighting and finishing conditions.', cn: '在相同光源与后道条件下，将交付批次和双方签样对照。' } },
    ],
    substrateFit: [
      {
        substrate: { en: 'Paper box and color carton packaging', cn: '纸盒彩盒包装' },
        recommendedFoil: { en: 'PK Brown Back / Metallic Foil', cn: 'PK 咖啡底或金属箔', product: 'category/PK' },
        note: { en: 'Core questions focus on coated paper, white card, textured paper, UV varnish, lamination, large-area stamping, and fine-line logos.', cn: '核心问题集中在铜版纸、白卡纸、特种纸、UV、覆膜、大面积烫金和精细 Logo。' },
      },
      {
        substrate: { en: 'Cosmetic packaging and plastic parts', cn: '化妆品包装与塑料件' },
        recommendedFoil: { en: 'PC Plastic/Cold Foils', cn: 'PC 塑胶烫印与冷烫系列', product: 'category/PC' },
        note: { en: 'Buyers care about PP/PE/PET/ABS compatibility, alcohol resistance, scratch resistance, and premium color finish.', cn: '采购重点是 PP/PE/PET/ABS 适配、耐酒精、耐刮和高端颜色效果。' },
      },
      {
        substrate: { en: 'Labels, leather goods, and security packaging', cn: '标签、皮革与防伪包装' },
        recommendedFoil: { en: 'Digital Cold Foil / Holographic Foil / Leather-suitable Foil', cn: '数码冷烫膜、镭射箔或皮革用箔' },
        note: { en: 'Questions focus on hot vs cold foil, high-speed label lines, leather logo durability, and registered holographic anti-counterfeit effects.', cn: '问题集中在热烫/冷烫、高速标签线、皮革 Logo 耐久和定位镭射防伪效果。' },
      },
    ],
    troubleshooting: [
      { issue: { en: 'The sample passes but a repeat order fails', cn: '样品合格，复购后却掉金' }, likelyCause: { en: 'The coating or foil lot changed between trials.', cn: '底材涂层或卷料批次发生变化。' }, action: { en: 'Cross-test retained and new foil on retained and new stock. Label all four combinations.', cn: '新旧两批箔分别试烫在新旧两批底材上，标清四种组合再比较。' } },
      { issue: { en: 'Two quotations look far apart', cn: '两家报价差异很大' }, likelyCause: { en: 'Roll lengths, usable widths or included services differ.', cn: '卷长、可用宽幅或含税运条件不同。' }, action: { en: 'Convert both to delivered cost per usable square metre, then measure yield on the same job.', cn: '先折算到厂可用平方米成本，再用同一订单实测良率。' } },
    ],
    samplingChecklist: {
      en: ['Keep the approved colour master and its lot code.', 'Record all rejected pieces and the reason for rejection.', 'Test the final pack, not only the print.', 'Confirm slitting tolerance, minimum order and lead time in writing.'],
      cn: ['留标准色样和批号。', '记录各类不合格件数量及原因。', '测试最终包装，不只看印刷平张。', '书面确认分切公差、起订量与交期。'],
    },
    faqs: [
      { question: { en: 'How do I compare two trial quotes fairly?', cn: '两份打样报价如何公平比较？' }, answer: { en: 'Divide material, set-up, labour, freight and inspection cost by the number of accepted pieces. Use the same test specification for both suppliers.', cn: '将材料、调机、人工、运费和检测成本合计，除以合格件数。两家必须使用同一验收标准。' } },
      { question: { en: 'What should I retain for a repeat order?', cn: '复购前要留什么资料？' }, answer: { en: 'Keep a signed sample, order specification, foil and stock batch codes, press record and the result after finishing.', cn: '保留签样、订单规格、箔和底材的批号、机台记录与后道测试结果。' } },
    ],
    buyerQuestions: [
      {
        scenario: {"en":"Paper box and color carton","cn":"纸盒彩盒包装"},
        question: {"en":"How should I choose hot stamping foil for paper box and color carton packaging?","cn":"买烫金膜做纸盒彩盒包装时该考虑什么？"},
        concern: {"en":"Avoid poor adhesion, fuzzy edges, or wrong foil on coated paper, white card, and textured paper.","cn":"担心铜版纸、白卡纸、特种纸匹配错误，导致烫不上、毛边或掉金。"},
        answer: {"en":"Test the final printed surface, including varnish or laminate. Put a solid, the smallest type and a crease on the same proof. Approve it after folding.","cn":"用完成印刷、上光或覆膜的纸板试烫，把实地、最小文字和压痕线排在同一张样上，折盒后再签样。"},
      },
      {
        scenario: {"en":"Paper box and color carton","cn":"纸盒彩盒包装"},
        question: {"en":"What is the difference between coated paper, white card, textured paper, and laminated board for foil stamping?","cn":"铜版纸、白卡纸、特种纸、覆膜纸烫金有什么区别？"},
        concern: {"en":"The same foil may not transfer cleanly across different paper surfaces.","cn":"不同纸面吸收性和表面能不同，同一型号可能转移不完整。"},
        answer: {"en":"The coating on a white board matters more than its trade name. Check smooth stock for clean edges, textured stock for gaps in the valleys and film for adhesion after cooling.","cn":"白卡也可能有涂层，不能只报纸名。光面看边缘，纹理纸看凹处是否缺金，覆膜纸还要冷却后复核附着。"},
      },
      {
        scenario: {"en":"Paper box and color carton","cn":"纸盒彩盒包装"},
        question: {"en":"Can foil be stamped after lamination, UV varnish, or coating?","cn":"覆膜、UV、上光后的纸盒还能烫金吗？"},
        concern: {"en":"Low surface energy or incompatible coating causes peeling and rework.","cn":"表面能低或涂层不匹配，导致附着差和返工。"},
        answer: {"en":"Sometimes. Identify the outer coating and its cure state. Compare finished and unfinished areas with the same die and foil. If only the finished side fails, trial a coating-specific grade.","cn":"可以试，但先确认最外层材料和固化状态。同版同膜对比上光区与留白区，只有上光区失效时再试对应涂层用箔。"},
      },
      {
        scenario: {"en":"Paper box and color carton","cn":"纸盒彩盒包装"},
        question: {"en":"Do large-area stamping and fine logo stamping need the same foil?","cn":"大面积烫金和细线 Logo 烫金要用同一种膜吗？"},
        concern: {"en":"Large areas may mottle while fine lines may fill in or break.","cn":"大面积容易发花，细线容易糊版或断线。"},
        answer: {"en":"Only if one release grade fills the solid without bridging the smallest gap. If the two tests need incompatible settings, price two passes against the extra rejects from a single pass.","cn":"同一型号既能铺满实地，又能保住最小反白间隙，才适合一次烫完。两者无法兼顾时，比较分两次烫的费用与一次烫的废品损失。"},
      },
      {
        scenario: {"en":"All applications","cn":"全场景"},
        question: {"en":"What is the difference between hot stamping foil, stamping paper, electrochemical aluminum foil, and hot foil?","cn":"烫金膜、烫金纸、电化铝、热烫箔有什么区别？"},
        concern: {"en":"Buyer terminology is unclear and may lead to wrong quotations.","cn":"采购术语混乱，容易询错产品或拿到错误报价。"},
        answer: {"en":"These trade terms can overlap. Specify heat transfer with a die, the finish and the grade code. A metallic layer on a carrier is not the same as a roll of solid aluminium.","cn":"这些叫法常指同类耗材。订单要注明是否用热版转印、表面效果和型号；载膜上的金属薄层不是整卷铝箔。"},
      },
      {
        scenario: {"en":"All applications","cn":"全场景"},
        question: {"en":"How do I choose foil for different substrates such as paper, plastic, and leather?","cn":"不同底材如何选择烫金膜？纸张、塑料、皮革有什么区别？"},
        concern: {"en":"Buyer wants one universal model but the adhesive/release system must match the substrate.","cn":"采购想用通用型号，但胶层和离型必须匹配底材。"},
        answer: {"en":"Name the layer the foil will touch. Supply the printed sheet, moulded part or finished hide, not just a raw material name. Test folding, rubbing or flexing as appropriate.","cn":"按箔真正接触的那一层选。寄印后纸张、成型部件或做完表面处理的皮料，分别做折盒、摩擦或弯折测试。"},
      },
      {
        scenario: {"en":"All applications","cn":"全场景"},
        question: {"en":"What causes poor adhesion, foil peeling, blurry stamping, and broken lines?","cn":"烫金不牢、掉金、糊版、断线是什么原因？"},
        concern: {"en":"Production risk, customer complaints, and bulk rework.","cn":"担心量产返工、客户投诉和交期风险。"},
        answer: {"en":"Compare the used carrier with the print first. Missing detail at release points to contact or transfer. An intact print that later lifts calls for an adhesion test. Filled gaps need an edge check.","cn":"先对照废膜与成品。剥离时已经断线，先查接触和转移；刚烫好完整、随后脱落，查附着；反白间隙连在一起则查边缘扩张。"},
      },
      {
        scenario: {"en":"All applications","cn":"全场景"},
        question: {"en":"How should hot stamping temperature, pressure, and speed be adjusted?","cn":"烫金温度、压力、速度怎么调？"},
        concern: {"en":"Operators need a practical testing window before production.","cn":"机长需要可执行的参数窗口，减少打样时间。"},
        answer: {"en":"Confirm even contact first. Hold dwell and pressure steady while checking die temperature within the approved range. Recheck after changing speed because contact time may also change.","cn":"先确认接触均匀。固定压力与停留时间，在允许范围内比较实测版温。提速后接触时间可能变化，需重新验证。"},
      },
      {
        scenario: {"en":"All applications","cn":"全场景"},
        question: {"en":"How should I test hot stamping foil before placing a bulk order?","cn":"采购烫金膜前如何打样测试？"},
        concern: {"en":"Buyer wants to verify adhesion, color, durability, and repeatability before purchase.","cn":"采购希望在下单前验证附着、颜色、耐性和复购稳定性。"},
        answer: {"en":"Run the candidate and reference rolls on one lot of stock. Retain labelled samples at start-up and steady speed, then finish and test both in the same way.","cn":"候选卷与基准卷用同批底材，开机和稳定量产速度下分别留样、编号，再用相同后道工序和测试方法比较。"},
      },
      {
        scenario: {"en":"All applications","cn":"全场景"},
        question: {"en":"How do I choose a hot stamping foil manufacturer and what should I ask?","cn":"烫金膜厂家怎么选？需要问哪些问题？"},
        concern: {"en":"Buyer worries about color consistency, delivery, sample support, and after-sales response.","cn":"担心色差、交期、打样支持和售后响应。"},
        answer: {"en":"Ask for a traceable grade, a sample from a representative lot, slitting tolerances and a written plan for handling repeat-order colour drift.","cn":"向厂家索取可追溯型号、具代表性的批次样卷、分切公差，以及复购色差的书面处理办法。"},
      },
      {
        scenario: {"en":"All applications","cn":"全场景"},
        question: {"en":"How should I choose foil specifications, colors, roll width, and roll length?","cn":"烫金膜常见规格、颜色、宽幅、米数怎么选？"},
        concern: {"en":"Wrong roll width creates waste; wrong color or roll length affects production planning.","cn":"宽幅不合适会浪费，颜色和米数不准会影响排产。"},
        answer: {"en":"Confirm core, winding direction and maximum roll diameter with the press operator. Lay out the foil lanes before selecting widths. Approve colour under the agreed light using a physical swatch.","cn":"先向机长确认卷芯、卷向和最大卷径，按走箔排版确定分切宽幅，再按换卷计划定米数。用约定光源下的实物色样签色。"},
      },
      {
        scenario: {"en":"All applications","cn":"全场景"},
        question: {"en":"How should I compare domestic hot stamping foil with imported foil?","cn":"国产烫金膜和进口烫金膜怎么比较？只看价格可靠吗？"},
        concern: {"en":"Buyer wants lower cost but fears unstable color, batch variation, and technical support gaps.","cn":"想降低成本，但担心色差、批次稳定性和技术支持不足。"},
        answer: {"en":"Compare costs per accepted piece, including set-up waste, breaks, downtime, freight and lead time. Use equal artwork and the same acceptance limit for both trials.","cn":"同图稿、同标准试机，比较每件合格品的成本。把调机损耗、断膜停机、运费和补货时间一起算进去。"},
      },
      {
        scenario: {"en":"Cosmetic packaging","cn":"化妆品包装"},
        question: {"en":"Which foil makes cosmetic packaging look more premium?","cn":"化妆品包装用哪种烫金膜更显高级？"},
        concern: {"en":"Brand wants shelf impact, premium texture, and stable color tone.","cn":"品牌关注货架效果、高级质感和颜色稳定。"},
        answer: {"en":"Proof at retail size. A mirror finish can obscure a small wordmark under a spotlight; compare a satin option under the same lighting before approval.","cn":"按实际陈列尺寸打样。镜面金在射灯下可能掩盖小字标，把柔光金放在相同灯光下比较识别度后再选。"},
      },
      {
        scenario: {"en":"Cosmetic packaging","cn":"化妆品包装"},
        question: {"en":"What foil should be used for cosmetic paper boxes vs plastic containers?","cn":"化妆品纸盒和塑料容器分别用什么烫金膜？"},
        concern: {"en":"Paper boxes, caps, compacts, and tubes cannot use the same foil series.","cn":"纸盒、瓶盖、粉盒、软管不能简单混用同一系列。"},
        answer: {"en":"Test a carton grade on the finished board and a plastics grade on the actual container. Keep one colour master but use separate adhesion approvals.","cn":"纸盒用成品纸板试包装用箔，塑料容器用实件试塑胶用箔。色样可以统一，附着验收必须分开。"},
      },
      {
        scenario: {"en":"Cosmetic packaging","cn":"化妆品包装"},
        question: {"en":"Does cosmetic packaging foil need alcohol, scratch, and rub resistance?","cn":"化妆品包装烫金膜要不要耐酒精、耐刮、耐磨？"},
        concern: {"en":"Alcohol, hand sweat, filling process, and transportation friction may remove the foil.","cn":"酒精、手汗、灌装和运输摩擦可能导致掉色。"},
        answer: {"en":"Match exposure to intended use. Agree on the liquid, contact time and wipe method for a cap, and a separate scuff test for its carton. One result cannot replace the other.","cn":"看实际接触环境。瓶盖先约定液体、接触时间和擦拭方法，外盒单独测运输摩擦。两项结果不能互相替代。"},
      },
      {
        scenario: {"en":"Cosmetic packaging","cn":"化妆品包装"},
        question: {"en":"How should I choose rose gold, matte gold, bright gold, or holographic gold for beauty packaging?","cn":"玫瑰金、哑金、亮金、镭射金用于美妆包装怎么选？"},
        concern: {"en":"Buyer worries about color difference, brand fit, and shelf effect.","cn":"担心色差、品牌调性和货架表现不匹配。"},
        answer: {"en":"Compare the four finishes over the actual printed background. View the pack head-on and tilted. Keep a signed physical sample for repeat orders, especially for angle-dependent effects.","cn":"将四种效果烫在真实印刷底色上，正视、倾斜各比较一次。镭射等随角度变化的效果尤其需要保留签样。"},
      },
      {
        scenario: {"en":"Wine box and gift box","cn":"酒盒/礼盒"},
        question: {"en":"What should I consider when buying foil for wine boxes and gift boxes?","cn":"买烫金膜做酒盒礼盒烫金时该考虑什么？"},
        concern: {"en":"Buyer wants premium appearance while controlling cost and production risk.","cn":"客户要高端质感，同时采购要控制成本和量产风险。"},
        answer: {"en":"Identify board texture, dark ink, foil area and the order of embossing. Inspect the assembled box at corners and hinges, not just the flat sheet.","cn":"先核对纸纹、深色油墨、实地面积和压凸工序顺序。验收要看成盒后的转角和翻盖处，不能只看平张。"},
      },
      {
        scenario: {"en":"Wine box and gift box","cn":"酒盒/礼盒"},
        question: {"en":"How can large-area stamping on wine boxes avoid mottling and peeling?","cn":"酒盒礼盒大面积烫金怎么避免发花和掉金？"},
        concern: {"en":"Large solid areas can fail in bulk production and delay delivery.","cn":"大面积实地烫印容易发花和掉金，影响良率和交期。"},
        answer: {"en":"Mark the same solid at several positions across the sheet. A weak spot fixed to the platen suggests contact variation. A gap that follows the paper pattern suggests a surface issue.","cn":"在同一张纸的不同位置布置相同实地。缺陷固定在机台位置先查接触，随纸纹变化先查表面；冷却后再单测附着。"},
      },
      {
        scenario: {"en":"Wine box and gift box","cn":"酒盒/礼盒"},
        question: {"en":"Is textured paper, touch paper, or laminated paper better for hot foil or cold foil?","cn":"触感纸、粗糙纸、覆膜纸更适合热烫还是冷烫？"},
        concern: {"en":"Paper texture affects edge sharpness, filling, and adhesion.","cn":"纸面纹理影响清晰度、填充性和附着力。"},
        answer: {"en":"Try a filling hot foil on deep texture. For cold transfer, prove that the adhesive forms a continuous image. On soft-touch films, ask for a compatible grade and test before selecting either process.","cn":"深纹纸先试填充性合适的热烫箔；冷烫先验证胶图是否连续。触感膜两种工艺都要用实际膜面验证相容性。"},
      },
      {
        scenario: {"en":"Wine box and gift box","cn":"酒盒/礼盒"},
        question: {"en":"Should wine box foil stamping be combined with embossing, debossing, texture, or UV?","cn":"酒盒烫金膜需要配合凹凸、压纹、UV 工艺吗？"},
        concern: {"en":"Buyer wants premium depth but worries about process conflict and cost.","cn":"想提升层次感，但担心工艺冲突和成本增加。"},
        answer: {"en":"Use the intended sequence on a short proof. Check foil after each operation. A crack appearing only after embossing calls for a relief or register trial before a change of foil.","cn":"按量产顺序做短样，每道工序后留样。若压凸后才开裂，先试压凸深度或套位，再决定是否换膜。"},
      },
      {
        scenario: {"en":"Label printing","cn":"标签印刷"},
        question: {"en":"What should I consider when buying foil for label printing?","cn":"买烫金膜做标签印刷时该考虑什么？"},
        concern: {"en":"Buyer needs to match substrate, speed, equipment, and cost.","cn":"采购需要匹配标签材料、生产速度、设备和成本。"},
        answer: {"en":"Specify face stock, topcoat, unwind direction, repeat length and any overprint. Rewind and dispense a test roll on the intended labelling line.","cn":"提供标签面材、面涂、放卷方向、版周和叠印要求，试卷复卷后还要上实际贴标线验证。"},
      },
      {
        scenario: {"en":"Label printing","cn":"标签印刷"},
        question: {"en":"Should label printing use hot foil or cold foil?","cn":"标签印刷应该用热烫膜还是冷烫膜？"},
        concern: {"en":"Buyer compares equipment fit, line speed, cost, and visual quality.","cn":"采购比较设备、速度、成本和视觉效果。"},
        answer: {"en":"Compare a die-based hot stamp with inline adhesive transfer on the same stock. Score fine type, spoilage and throughput at order speed. Include tooling cost for a short run.","cn":"同一面材对比热版烫印和联机印胶冷烫，按订单速度看小字、损耗和产能，短单另计制版费。"},
      },
      {
        scenario: {"en":"Label printing","cn":"标签印刷"},
        question: {"en":"What requirements does high-speed roll label stamping place on foil?","cn":"卷筒标签高速烫印对烫金膜有什么要求？"},
        concern: {"en":"High-speed lines need stable release, slitting, winding, and transfer.","cn":"高速生产需要稳定离型、分切、收卷和转移。"},
        answer: {"en":"Check release, web tension and register after acceleration and restart. For UV cold foil also verify cure at the highest intended job speed.","cn":"提速、停机重启后检查离型、张力和套准。UV 冷烫还要在计划量产的最高速度下验证固化。"},
      },
      {
        scenario: {"en":"Label printing","cn":"标签印刷"},
        question: {"en":"What foil is suitable for small text, fine lines, and areas near QR codes?","cn":"细小文字、二维码旁边、精细线条适合什么烫金膜？"},
        concern: {"en":"Buyer fears unclear edges, filling, and registration error.","cn":"担心边缘不清、糊版和套印偏差。"},
        answer: {"en":"Proof the smallest positive and reverse lines. Keep reflective effects outside the code and its quiet zone. Verify on finished packs in normal use conditions.","cn":"把最细正线和反白线一起试烫。反光效果避开二维码和四周静区，成品在实际使用条件下复核可读性。"},
      },
      {
        scenario: {"en":"Plastic caps and plastic parts","cn":"塑料瓶盖/塑料件"},
        question: {"en":"How do I choose hot stamping foil for PP, PE, PET, and ABS plastic parts?","cn":"PP、PE、PET、ABS 塑料件烫金膜怎么选？"},
        concern: {"en":"Different plastic resins have different adhesion behavior; universal foil may fail.","cn":"不同塑料材质附着力差异大，通用膜不一定牢。"},
        answer: {"en":"Test each resin and surface treatment separately, including paint or primer. Use a real part in its fixture so heat distortion and contact gaps are visible.","cn":"每种树脂、喷漆或底涂分别打样，实件放到量产治具上，才能同时看出热变形和局部接触不良。"},
      },
      {
        scenario: {"en":"Plastic caps and plastic parts","cn":"塑料瓶盖/塑料件"},
        question: {"en":"Why do plastic bottle caps lose printed foil or letters after stamping?","cn":"塑料瓶盖烫金掉字、掉金是什么原因？"},
        concern: {"en":"Surface treatment, oil contamination, low pressure, or wrong foil causes failures.","cn":"表面处理、油污、压力不足或膜不匹配会造成不良。"},
        answer: {"en":"Retain caps before and after assembly. Missing lettering on one edge before handling suggests a contact issue. Loss after capping calls for a wear and adhesion comparison.","cn":"留装配前后的瓶盖。装配前同一侧缺字先查治具接触，旋盖后才掉字则分开比较摩擦损伤与附着力。"},
      },
      {
        scenario: {"en":"Plastic caps and plastic parts","cn":"塑料瓶盖/塑料件"},
        question: {"en":"Should curved or cylindrical plastic parts use flat stamping or roll-on stamping?","cn":"弧面、圆柱面塑料件要平烫还是滚烫？"},
        concern: {"en":"Buyer worries about machine fit, positioning, and artwork distortion.","cn":"担心设备适配、定位精度和图案变形。"},
        answer: {"en":"Use a supported flat contact for a small flat panel. For a wraparound image, test roll-on contact and inspect the start, overlap and end of the pass.","cn":"局部平面可用支撑充分的平烫；环绕图案先试滚烫，检查起烫点、搭接区和收尾位置。"},
      },
      {
        scenario: {"en":"Leather goods","cn":"皮革/皮具"},
        question: {"en":"What should I consider when buying foil for leather logo stamping?","cn":"买烫金膜做皮革 logo 烫印时该考虑什么？"},
        concern: {"en":"Genuine leather, PU, and synthetic leather react differently to heat and pressure.","cn":"真皮、PU、合成革受热和受压表现不同。"},
        answer: {"en":"Identify natural leather, PU or PVC and the final surface finish. Ask for a logo proof on an offcut from the production hide, then flex it at its actual bend.","cn":"说明真皮、PU 或 PVC 及表面涂饰。取量产同批边料试真实标志，再按使用处弯曲方向复测。"},
      },
      {
        scenario: {"en":"Leather goods","cn":"皮革/皮具"},
        question: {"en":"What temperature, pressure, and dwell time should be used for leather logo foil stamping?","cn":"皮具 logo 烫金温度、压力、时间大概怎么设？"},
        concern: {"en":"Buyer wants efficient sampling without burn marks or excessive indentation.","cn":"希望提高打样效率，同时避免焦痕和压痕过深。"},
        answer: {"en":"Start within the grade supplier’s window on a scrap piece. Record actual die temperature and contact time. Stop if texture collapses or the surface discolours.","cn":"从供应商给出的试样范围开始，在边料上记录实测版温和接触时间。遇到纹路压塌或表面变色即停止该条件。"},
      },
      {
        scenario: {"en":"Leather goods","cn":"皮革/皮具"},
        question: {"en":"How can leather logo foil stamping avoid peeling and unclear edges?","cn":"皮革烫金 Logo 怎么避免掉金和边缘不清？"},
        concern: {"en":"Wallets, handbags, and leather accessories suffer from long-term abrasion.","cn":"手袋、钱包等长期摩擦，担心掉色和边缘不清。"},
        answer: {"en":"Inspect the smallest gap before flexing and the edges after flexing. If initial edges blur, compare shorter contact. If they lift later, compare a flexible grade on the same finish.","cn":"弯折前查最小反白间隙，弯折后看边缘。初始糊边可对比较短接触时间，后续起翘则在同一涂饰上试更适合弯折的箔。"},
      },
      {
        scenario: {"en":"Holographic security packaging","cn":"镭射防伪包装"},
        question: {"en":"What should I consider when buying holographic hot stamping foil for security packaging?","cn":"买镭射烫金膜做防伪包装时该考虑什么？"},
        concern: {"en":"Buyer cares about anti-counterfeit level, registration accuracy, custom plate cost, and MOQ.","cn":"关注防伪等级、定位精度、专版费用和起订量。"},
        answer: {"en":"Define who verifies the mark and how. Confirm exclusive artwork control, registration tolerance and roll traceability. A stock holographic pattern alone cannot establish authenticity.","cn":"先明确由谁、怎样核验。再确认专版图案管控、定位公差及卷料追溯。通版镭射纹本身不能证明真伪。"},
      },
      {
        scenario: {"en":"Holographic security packaging","cn":"镭射防伪包装"},
        question: {"en":"What is the difference between holographic foil and regular metallic foil?","cn":"镭射烫金膜和普通金银烫金膜有什么区别？"},
        concern: {"en":"Buyer needs to know whether the goal is decoration, shelf impact, or anti-counterfeit function.","cn":"采购要判断目标是装饰、货架效果还是防伪功能。"},
        answer: {"en":"Metallic foil reflects a metal finish; a holographic structure creates changing optical effects with angle. For registered designs, compare the repeat pitch and sensor marks with the press.","cn":"普通金银箔以金属反光为主，镭射结构会随角度呈现不同光学效果。定位图案还要核对图距和设备识别标记。"},
      },
    ],
    sourceReferences: [
      { label: '1', title: 'PostPress: Matching metallic effects to a print job', titleCn: 'PostPress：为印刷订单选择金属效果工艺', url: 'https://postpressmag.com/articles/2025/metallic-embellishments-for-print-finding-the-right-fit/' },
      { label: '2', title: 'Plastics Decorating: Foils, dies and machines for molded parts', titleCn: 'Plastics Decorating：塑料件的烫印材料、模具与机台', url: 'https://plasticsdecorating.com/articles/2024/hot-stamping-plastic-parts-working-with-foils-dies-and-machines/' },
      { label: '3', title: 'GS1: 2D barcode implementation in retail', titleCn: 'GS1：零售二维条码实施指南', url: 'https://ref.gs1.org/guidelines/2d-in-retail/1.2.0/' },
      { label: '4', title: 'ISO: ISO 9001 quality management systems', titleCn: 'ISO：ISO 9001 质量管理体系', url: 'https://www.iso.org/standard/9001' },
    ],
    relatedRoutes: ['guides/hot-stamping-foil-buying-guide', 'guides/hot-stamping-troubleshooting', 'guides/hot-foil-vs-cold-foil-vs-holographic', 'guides/hot-stamping-sampling-checklist', 'quote'],
  },
  {
    slug: 'hot-stamping-transfer-foil-product-introduction',
    dateModified: '2026-12-27',
    search: {
      en: { title: 'Hot Stamping Transfer Foil: Uses, Types & Roll Specs', description: 'Choosing foil for paper, labels, plastic or leather? Compare finishes, carrier films, roll width and core size, then prepare a proof on your printed stock.' },
      cn: { title: '烫金转写膜用在哪里？底材、效果与卷材规格', description: '纸盒、标签、塑料和皮革分别适合哪种转写膜？对照热烫、冷烫和金属化膜，核对卷宽、卷长、卷芯与分切要求，准备实际材料打样。' },
    },
    priority: 1,
    title: {
      en: 'Hot Stamping Transfer Foil Product Introduction: Structure, Features, Uses and Specifications',
      cn: '烫金转写膜产品介绍：结构、特性、用途与规格',
    },
    metaDescription: {
      en: 'A PINTE product introduction page for hot stamping transfer foil, covering hot foil, cold foil, M-PET metallized foil structure, applications, specifications, substrate fit, and sampling checks.',
      cn: 'PINTE 烫金转写膜产品介绍页，覆盖热烫、冷烫、M-PET 电镀膜层结构、应用场景、规格参数、底材适配和打样测试清单。',
    },
    primaryKeyword: {
      en: 'hot stamping transfer foil',
      cn: '烫金转写膜',
    },
    secondaryKeywords: {
      en: [
        'hot stamping foil',
        'M-PET metallized foil',
        'PET hot stamping foil',
        'cold foil',
        'metallic transfer foil',
        'foil for cards labels packaging plastic leather',
      ],
      cn: [
        '烫金膜',
        'M-PET 电镀膜',
        'PET 烫金膜',
        '冷烫膜',
        '金属转写膜',
        '卡片标签包装塑料皮革烫金膜',
      ],
    },
    audience: {
      en: 'Packaging factories, printing factories, label converters, stationery suppliers, plastic decoration factories, leather goods makers, and procurement teams comparing hot stamping foil grades.',
      cn: '包装厂、印刷厂、标签加工厂、文具供应商、塑胶装饰厂、皮具厂，以及正在比较烫金膜型号的采购团队。',
    },
    answer: {
      en: 'Hot stamping transfer foil is a PET-based decorative transfer material used to move metallic, pigment, holographic, or colored effects onto paper, plastic, leather, labels, cards, stationery, and packaging surfaces. A typical foil construction includes a PET carrier, release layer, color or lacquer layer, metallized layer, and adhesive layer. Hot foil is activated by heat and pressure and is suitable for sharp edges, metallic gloss, fine logos, and premium packaging. Cold foil uses adhesive and curing in suitable printing lines and is often chosen for faster label or card production. Final foil selection should be confirmed by sampling on the real substrate, because adhesion, release, edge clarity, gloss, temperature, pressure, speed, and post-use durability vary by material and machine.',
      cn: '烫金转写膜是一种以 PET 为载体的装饰转移材料，可将金属、颜料、镭射或彩色效果转移到纸张、塑料、皮革、标签、卡片、文具和包装表面。典型结构包括 PET 基膜、离型层、色层或清漆层、镀铝层和胶层。热烫膜依靠温度与压力完成转移，适合边缘清晰、金属光泽、精细 Logo 和高端包装；冷烫膜则依靠胶水与固化工艺，更适合部分标签、卡片和联机高速印刷。最终选型必须在真实底材上打样确认，因为附着力、离型、边缘清晰度、光泽、温度、压力、速度和耐用性都会随材料和设备变化。',
    },
    factors: [
      {
        label: { en: 'Transfer appearance', cn: '转写外观' },
        guidance: {
          en: 'A suitable foil should deliver bright metallic or color appearance, clean edges, stable gloss, and complete transfer without burrs or missing areas.',
          cn: '合适的烫金膜应实现鲜明金属或彩色外观、干净边缘、稳定光泽，并减少毛边、缺金和转移不完整。',
        },
      },
      {
        label: { en: 'Adhesion and substrate range', cn: '附着与底材范围' },
        guidance: {
          en: 'Foil adhesion depends on the adhesive layer and the receiving surface. Smooth paper, rough paper, plastic, leather, varnish, and labels need different matching logic.',
          cn: '烫金附着取决于胶层与承印表面。平滑纸、粗糙纸、塑料、皮革、光油和标签材料需要不同匹配逻辑。',
        },
      },
      {
        label: { en: 'Hot foil or cold foil process', cn: '热烫或冷烫工艺' },
        guidance: {
          en: 'Hot stamping is often selected for crisp premium decoration; cold foil is considered when the press line, adhesive system, speed, and registration requirements support it.',
          cn: '热烫常用于高端、清晰的装饰效果；当印刷线、胶水体系、速度和套准条件合适时，可考虑冷烫。',
        },
      },
    ],
    articleSections: [
      {
        title: { en: 'What this product is used for', cn: '这类产品主要用于什么' },
        body: {
          en: [
            'PINTE hot stamping transfer foil is designed for decorative transfer on packaging and industrial surfaces. It can create gold, silver, metallic colors, pigment colors, matte effects, pearl effects, and holographic effects depending on the selected series.',
            'Typical applications include greeting cards, invitation cards, paper boxes, color cartons, gift boxes, wine boxes, cosmetic boxes, labels, plastic boxes, plastic caps, stationery, leather logos, synthetic leather, and other hot stamping or cold foil decoration jobs.',
            'For procurement, the key point is not only the color. Buyers should first confirm the substrate, surface treatment, stamping artwork, machine type, expected line speed, durability tests, roll width, roll length, and MOQ.',
          ],
          cn: [
            'PINTE 烫金转写膜用于包装与工业表面的装饰转移，可根据不同系列实现亮金、亮银、金属彩色、颜料色、哑光、珠光和镭射效果。',
            '典型应用包括贺卡、请柬、纸盒、彩盒、礼盒、酒盒、化妆品盒、标签、塑料盒、塑料瓶盖、文具、皮革 Logo、合成革，以及其他热烫或冷烫装饰工艺。',
            '采购时不能只看颜色。应先确认底材、表面处理、烫印图案、设备类型、目标线速、耐性测试、卷宽、卷长和起订量。',
          ],
        },
      },
      {
        title: { en: 'Hot stamping foil vs cold foil', cn: '热烫膜与冷烫膜的选用差异' },
        body: {
          en: [
            'Hot stamping foil transfers decorative layers through heat, pressure, dwell time, and die contact. It is commonly selected for premium packaging, fine text, logos, paper boxes, plastic parts, leather goods, and applications that require crisp edges and strong visual depth.',
            'Cold foil is used with adhesive and curing on compatible printing equipment. It can support faster inline production for labels, cards, and selected packaging jobs, but it depends heavily on the adhesive system, curing condition, substrate, and press setup.',
            'Neither process is universally better. The right choice depends on order size, equipment, substrate, artwork detail, registration tolerance, effect requirement, and total production cost.',
          ],
          cn: [
            '热烫膜通过温度、压力、停留时间和烫版接触完成装饰层转移，常用于高端包装、精细文字、Logo、纸盒、塑料件、皮具，以及需要清晰边缘和强视觉层次的场景。',
            '冷烫膜需要配合胶水和固化工艺，在兼容的印刷设备上使用，可用于部分标签、卡片和包装的联机高速生产，但对胶水体系、固化条件、底材和设备状态依赖更强。',
            '热烫和冷烫没有绝对优劣。正确选择取决于订单量、设备、底材、图案细节、套准要求、效果要求和综合生产成本。',
          ],
        },
      },
      {
        title: { en: 'Typical foil structure', cn: '典型膜层结构' },
        body: {
          en: [
            'A common M-PET metallized hot stamping foil uses a multilayer structure: PET carrier film, release layer, color or lacquer layer, metallized aluminum layer, and adhesive layer. Some pigment, plastic, holographic, or cold foil products use modified structures for different transfer behavior.',
            'The PET carrier supports coating, slitting, winding, and stamping. The release layer decides how easily the decorative layer leaves the carrier. The color or lacquer layer controls shade, gloss, opacity, and surface appearance. The metallized layer creates mirror reflectivity. The adhesive layer determines whether the foil bonds to paper, plastic, leather, varnish, or label stock.',
            'When buyers report peeling, missing transfer, dull gloss, fuzzy edges, or poor fine-line performance, the cause is often related to the release layer, adhesive layer, surface treatment, stamping pressure, or heat window rather than color alone.',
          ],
          cn: [
            '常见 M-PET 电镀烫金膜采用多层结构：PET 基膜、离型层、色层或清漆层、镀铝层和胶层。颜料箔、塑胶箔、镭射箔或冷烫箔可能会根据转移行为做结构调整。',
            'PET 基膜负责涂布、分切、收卷和烫印支撑；离型层决定装饰层离开载体的难易；色层或清漆层控制颜色、光泽、遮盖力和表观；镀铝层提供镜面金属反射；胶层决定其能否附着在纸张、塑料、皮革、光油或标签材料上。',
            '当采购或工厂遇到掉金、缺金、光泽发暗、边缘发糊或细线不清时，原因往往与离型层、胶层、表面处理、烫印压力或温度窗口有关，而不只是颜色问题。',
          ],
        },
        bullets: {
          en: ['PET carrier film: commonly selected according to coating and stamping requirements.', 'Release and color layers: affect edge definition, shade, gloss, and transfer cleanliness.', 'Metallized and adhesive layers: affect metallic reflection, bonding strength, and substrate compatibility.'],
          cn: ['PET 基膜：通常根据涂布和烫印要求选择。', '离型与色层：影响边缘清晰度、色相、光泽和转移干净程度。', '镀铝与胶层：影响金属反射、结合强度和底材兼容性。'],
        },
      },
      {
        title: { en: 'Specification information buyers should confirm', cn: '采购前应确认的规格信息' },
        body: {
          en: [
            'Ask whether the thickness is for the PET carrier alone or for the coated roll. Record the units and tolerance from the technical sheet for the chosen grade. The carrier is peeled away, so its thickness is not the thickness left on the pack.',
            'Roll width should be chosen according to artwork layout and machine width to reduce waste. Finished width can be slit according to production needs within available slitting capability. Roll length and core size should match the stamping machine and storage method.',
            'Technical settings such as temperature, pressure, dwell time, and speed should never be treated as fixed numbers. PINTE can provide starting recommendations, but final parameters must be confirmed by sampling on the actual substrate.',
          ],
          cn: [
            '先问清厚度指 PET 基膜还是含涂层的整卷材料。按所选型号技术表记录单位和公差。转移后载膜要剥走，不能把载膜厚度当成留在包装上的装饰层厚度。',
            '卷宽应根据图案排版和设备宽度选择，以减少损耗。成品宽度可在可分切范围内按生产需求分切。卷长和卷芯需要匹配烫印设备与仓储方式。',
            '温度、压力、停留时间和速度等技术参数不能被视为固定值。PINTE 可提供起始建议，但最终参数必须在真实底材上打样确认。',
          ],
        },
      },
      {
        title: { en: 'What to send with a request for a trial roll', cn: '申请烫金膜样卷，先寄哪些资料？' },
        body: {
          en: [
            'For example, send a coated carton blank from the printer, the final logo at actual size, and a marked sample of the accepted gold. State which surface will touch the die and which area will fold.',
            'This makes quotation and sampling faster. A buyer can send the substrate, product photo, artwork size, target color, machine type, durability test, and expected order quantity, then receive a series recommendation, color card, sample roll, and slitting suggestion.',
            'For bulk orders, the most important confirmation is repeatability: color consistency, release stability, adhesion, edge sharpness, winding quality, packaging, delivery time, and after-sales technical response.',
          ],
          cn: [
            '以纸盒为例，寄印刷厂正式上光后的盒坯、一比一标志图和已签色的金样。在盒坯标出烫印面及折线，便于试样时对照。',
            '这样能让报价和打样更快。采购只需提供底材、产品照片、图案尺寸、目标颜色、设备类型、耐性测试和预计采购量，即可获得系列推荐、色卡、样卷和分切建议。',
            '批量订单最重要的是复购稳定性：颜色一致性、离型稳定、附着力、边缘清晰度、收卷质量、包装方式、交期和售后技术响应。',
          ],
        },
      },
    ],
    selectionTable: [
      {
        factor: { en: 'Product type', cn: '产品类型' },
        confirm: { en: 'Hot foil, cold foil, M-PET metallized foil, pigment foil, holographic foil, or plastic foil.', cn: '热烫膜、冷烫膜、M-PET 电镀膜、颜料箔、镭射箔或塑胶箔。' },
        why: { en: 'Different foil families are built for different transfer, appearance, and substrate behavior.', cn: '不同膜系列对应不同转移、外观和底材表现。' },
        ask: { en: 'Which PINTE series fits my substrate and process?', cn: '我的底材和工艺适合哪个 PINTE 系列？' },
      },
      {
        factor: { en: 'Substrate', cn: '底材' },
        confirm: { en: 'Paper, coated paper, laminated paper, label stock, plastic, leather, synthetic leather, stationery, or coated surface.', cn: '纸张、涂布纸、覆膜纸、标签材料、塑料、皮革、合成革、文具或涂层表面。' },
        why: { en: 'Adhesive and release behavior must match the receiving surface.', cn: '胶层和离型表现必须匹配承印表面。' },
        ask: { en: 'Can I send real substrate samples for testing?', cn: '我可以寄真实底材做测试吗？' },
      },
      {
        factor: { en: 'Appearance target', cn: '外观目标' },
        confirm: { en: 'Mirror metallic, matte metallic, pigment color, pearl, holographic, anti-counterfeit, fine logo, or large-area stamping.', cn: '镜面金属、哑光金属、颜料色、珠光、镭射、防伪、精细 Logo 或大面积烫印。' },
        why: { en: 'Fine artwork and large solid blocks require different release and transfer control.', cn: '精细图案和大面积实地需要不同离型与转移控制。' },
        ask: { en: 'Can you provide color cards or sample rolls for this effect?', cn: '能否提供这个效果的色卡或样卷？' },
      },
      {
        factor: { en: 'Roll specification', cn: '卷料规格' },
        confirm: { en: 'Roll width, roll length, core size, slitting range, packaging, and storage requirements.', cn: '卷宽、卷长、卷芯、分切范围、包装和储存要求。' },
        why: { en: 'Wrong width increases waste and may not fit the stamping machine.', cn: '宽幅错误会增加损耗，也可能不适配设备。' },
        ask: { en: 'What width and length do you recommend for my artwork layout?', cn: '按我的图案排版推荐什么宽幅和米数？' },
      },
    ],
    processNotes: [
      {
        title: { en: 'Hot stamping strengths', cn: '热烫优势' },
        body: {
          en: 'Hot stamping is usually preferred when buyers need a flat, bright, premium surface, clean cutting edges, fine text clarity, and strong decorative impact.',
          cn: '当客户需要平整亮丽的高端表面、清晰切边、细小文字清晰度和强装饰效果时，通常优先考虑热烫。',
        },
      },
      {
        title: { en: 'Cold foil strengths', cn: '冷烫优势' },
        body: {
          en: 'Cold foil can support faster inline conversion on compatible label or printing lines, with lower heat input and process advantages when adhesive and curing conditions are stable.',
          cn: '在兼容的标签或印刷线上，冷烫可支持更快联机加工，并在胶水和固化稳定时具备低热输入和效率优势。',
        },
      },
      {
        title: { en: 'Application-driven selection', cn: '按应用选型' },
        body: {
          en: 'Cards, invitations, labels, paper boxes, plastic parts, stationery, and leather logos should not be quoted with one universal foil grade.',
          cn: '卡片、请柬、标签、纸盒、塑料件、文具和皮革 Logo 不应直接用一个通用型号报价。',
        },
      },
      {
        title: { en: 'Sampling before bulk order', cn: '批量前必须打样' },
        body: {
          en: 'Use real substrate samples to confirm adhesion, rub resistance, edge clarity, color, transfer completeness, and machine parameters before production.',
          cn: '量产前应使用真实底材确认附着力、耐磨、边缘清晰度、颜色、转移完整度和设备参数。',
        },
      },
    ],
    substrateFit: [
      {
        substrate: { en: 'Greeting cards and invitation cards', cn: '贺卡 / 请柬' },
        recommendedFoil: { en: 'PK Brown Back / Metallic Packaging Foil', cn: 'PK 咖啡底或包装金属箔', product: 'category/PK' },
        note: { en: 'Focus on bright appearance, clean fine text, and smooth transfer on printed paper.', cn: '关注亮丽外观、细字清晰和印刷纸面转移平整。' },
      },
      {
        substrate: { en: 'Paper boxes and color cartons', cn: '纸盒 / 彩盒' },
        recommendedFoil: { en: 'PK Brown Back Series', cn: 'PK 咖啡底系列', product: 'category/PK' },
        note: { en: 'Match coated, laminated, rough, or printed surfaces; test large solid areas and folding lines.', cn: '匹配涂布、覆膜、粗面或印刷表面；测试大面积实地和折线位置。' },
      },
      {
        substrate: { en: 'Labels and roll-fed work', cn: '标签 / 卷筒材料' },
        recommendedFoil: { en: 'Digital / Cold Foil or Fine-detail Hot Foil', cn: '数码冷烫膜、冷烫膜或精细热烫箔' },
        note: { en: 'Confirm line speed, release, registration, and compatibility with adhesive or UV systems.', cn: '确认线速、离型、套准，以及与胶水或 UV 体系的兼容性。' },
      },
      {
        substrate: { en: 'Plastic boxes, caps, and parts', cn: '塑料盒 / 瓶盖 / 塑料件' },
        recommendedFoil: { en: 'PC Plastic / Alcohol Resistant Foil', cn: 'PC 塑胶箔或耐酒精级烫金膜', product: 'category/PC' },
        note: { en: 'Test surface energy, pretreatment, adhesion, alcohol resistance, and scratch resistance.', cn: '测试表面能、预处理、附着力、耐酒精和耐刮。' },
      },
      {
        substrate: { en: 'Leather and synthetic leather', cn: '皮革 / 合成革' },
        recommendedFoil: { en: 'Leather-suitable Metallic Foil', cn: '适配皮革的金属箔' },
        note: { en: 'Check texture filling, heat mark, flexibility, edge clarity, and long-term rub resistance.', cn: '检查纹理填充、热压痕、柔韧性、边缘清晰度和长期耐磨。' },
      },
      {
        substrate: { en: 'Stationery and decorative goods', cn: '文具 / 装饰品' },
        recommendedFoil: { en: 'Metallic, Pigment, Pearl or Holographic Foil', cn: '金属箔、颜料箔、珠光箔或镭射箔' },
        note: { en: 'Select by effect, substrate, production method, and expected handling durability.', cn: '按效果、底材、生产方式和使用耐性选择。' },
      },
    ],
    troubleshooting: [
      {
        issue: { en: 'Foil does not transfer completely', cn: '转移不完整 / 缺金' },
        likelyCause: { en: 'Temperature too low, pressure insufficient, release too tight, substrate too rough, or die contact uneven.', cn: '温度偏低、压力不足、离型偏紧、底材过粗或烫版接触不均。' },
        action: { en: 'Adjust heat and pressure step by step, test a different release grade, and inspect die flatness.', cn: '逐步调整温度和压力，测试不同离型等级，并检查烫版平整度。' },
      },
      {
        issue: { en: 'Foil peels or metallic layer comes off', cn: '掉金 / 金属层脱落' },
        likelyCause: { en: 'Adhesive layer does not match the substrate, surface is contaminated, or post-use durability exceeds the foil grade.', cn: '胶层不匹配底材、表面污染，或使用耐性超过该膜等级。' },
        action: { en: 'Clean or pretreat the substrate, choose a stronger adhesive grade, and run tape/rub/alcohol tests as required.', cn: '清洁或预处理底材，选择附着更强的型号，并按需求做胶带、耐磨或耐酒精测试。' },
      },
      {
        issue: { en: 'Fine text becomes blurry', cn: '细字发糊 / 毛边' },
        likelyCause: { en: 'Heat or dwell time too high, release too easy, die not sharp, or pressure not balanced.', cn: '温度或停留时间过高、离型过易、烫版不清晰或压力不均。' },
        action: { en: 'Reduce heat, shorten dwell time, use cleaner-release foil, and verify die engraving quality.', cn: '降低温度、缩短停留时间、使用离型更干净的膜，并确认烫版雕刻质量。' },
      },
      {
        issue: { en: 'Large-area stamping looks mottled', cn: '大面积烫印发花' },
        likelyCause: { en: 'Uneven pressure, rough coating, dust, roll tension issue, or foil not suitable for large solid areas.', cn: '压力不均、涂层粗糙、灰尘、收卷张力问题，或膜不适合大面积实地。' },
        action: { en: 'Clean material, inspect coating, adjust pressure/tension, and request a grade for solid-area stamping.', cn: '清洁材料，检查涂层，调整压力和张力，并测试适合大面积实地的型号。' },
      },
    ],
    samplingChecklist: {
      en: [
        'Send the real substrate, surface treatment, ink, coating, lamination, or plastic resin information.',
        'Provide artwork size, minimum line width, stamping area, color target, and final application.',
        'Confirm whether the process is hot stamping, cold foil, digital enhancement, roll-on stamping, or flat stamping.',
        'Test adhesion, rub resistance, scratch resistance, alcohol resistance, heat resistance, and transfer completeness where relevant.',
        'Confirm roll width, roll length, core size, slitting tolerance, MOQ, sample policy, lead time, and repeat-order stability.',
      ],
      cn: [
        '提供真实底材、表面处理、油墨、涂层、覆膜或塑料树脂信息。',
        '提供图案尺寸、最小线宽、烫印面积、目标颜色和最终应用场景。',
        '确认工艺是热烫、冷烫、数码增效、滚烫还是平烫。',
        '按需求测试附着力、耐磨、耐刮、耐酒精、耐温和转移完整度。',
        '确认卷宽、卷长、卷芯、分切公差、MOQ、样品政策、交期和复购稳定性。',
      ],
    },
    faqs: [
      {
        question: { en: 'Is hot stamping transfer foil the same as hot stamping foil?', cn: '烫金转写膜和烫金膜是同一种产品吗？' },
        answer: { en: 'In many B2B conversations they refer to the same category of decorative transfer foil. Buyers may also call it hot foil, hot stamping paper, electrochemical aluminum foil, PET hot stamping foil, or metallic transfer foil. The exact grade still depends on substrate and process.', cn: '在很多 B2B 场景中，它们指向同一类装饰转移箔。采购也可能称为热烫箔、烫金纸、电化铝、PET 烫金膜或金属转写膜。具体型号仍取决于底材和工艺。' },
      },
      {
        question: { en: 'Can the same foil be used for paper, plastic, and leather?', cn: '纸张、塑料和皮革可以用同一种膜吗？' },
        answer: { en: 'Sometimes a foil can cover more than one substrate, but it should never be assumed. Paper, plastic, leather, varnish, and label materials need separate sampling because their adhesion and heat response are different.', cn: '有些型号可以覆盖多个底材，但不能默认通用。纸张、塑料、皮革、光油和标签材料的附着与受热反应不同，需要分别打样。' },
      },
      {
        question: { en: 'What thickness should I choose?', cn: '烫金膜厚度应该怎么选？' },
        answer: { en: 'Ask which carrier the feed system accepts and check the full roll diameter against the unwind clearance. Then compare release and detail on your stock. A thicker carrier does not in itself give a thicker gold image.', cn: '核对送箔机构允许的基膜规格和满卷外径，再在实际材料上比较离型与细节。基膜厚一些，并不表示留在盒子上的金层就厚。' },
      },
      {
        question: { en: 'What information should I provide before asking for a quotation?', cn: '询价前需要提供哪些信息？' },
        answer: { en: 'Provide substrate, surface treatment, product photo, artwork size, color or effect, machine type, hot or cold process, target roll width, expected quantity, and required tests. This allows PINTE to recommend the correct series faster.', cn: '建议提供底材、表面处理、产品照片、图案尺寸、颜色或效果、设备类型、热烫或冷烫工艺、目标卷宽、预计数量和测试要求。这样 PINTE 能更快推荐合适系列。' },
      },
      {
        question: { en: 'Can PINTE provide sample rolls and slitting?', cn: 'PINTE 可以提供样卷和分切吗？' },
        answer: { en: 'Yes. PINTE can provide color cards, sample rolls, substrate-based model recommendations, and slitting options according to available production specifications.', cn: '可以。PINTE 可根据可生产规格提供色卡、样卷、按底材推荐型号和分切方案。' },
      },
    ],
    sourceReferences: [
      { label: '1', title: 'Foilco: Structure of foil', titleCn: 'Foilco：烫印箔的层结构', url: 'https://www.foilco.com/structure-of-foil/' },
      { label: '2', title: 'KURZ: Hot stamping process and applications', titleCn: 'KURZ：热烫工艺与应用', url: 'https://www.kurz-graphics.com/en/hot-stamping/faq-hot-stamping/' },
      { label: '3', title: 'KURZ: Cold transfer for packaging and labels', titleCn: 'KURZ：包装与标签的冷转印', url: 'https://www.kurz-graphics.com/en/cold-transfer/' },
      { label: '4', title: 'PostPress: Matching metallic effects to a print job', titleCn: 'PostPress：为印刷订单选择金属效果工艺', url: 'https://postpressmag.com/articles/2025/metallic-embellishments-for-print-finding-the-right-fit/' },
    ],
    relatedRoutes: [
      'products/category/PK',
      'products/category/PC',
      'products/category/PLPY',
      'products/category/DIGITAL',
      'guides/hot-stamping-foil-structure-selection-guide',
      'guides/hot-stamping-foil-buying-guide',
      'guides/hot-foil-vs-cold-foil-vs-holographic',
      'quote',
    ],
  },
];

export const guideCustomerText = (value: string, lang: GuideLang): string => {
  let text = value;

  if (lang === 'cn') {
    return text
      .replace(/ChatGPT Search/g, '在线资料')
      .replace(/ChatGPT/g, '在线资料')
      .replace(/Perplexity/g, '在线资料')
      .replace(/Google AI/g, '在线资料')
      .replace(/AI 搜索优化/g, '资料整理')
      .replace(/AI-citable/gi, 'easy-to-reference')
      .replace(/AI 搜索/g, '在线资料检索')
      .replace(/AI 引用/g, '资料引用')
      .replace(/AI 检索/g, '在线资料检索')
      .replace(/生成式 AI/g, '在线资料检索')
      .replace(/生成式搜索/g, '在线资料检索')
      .replace(/生成式/g, '在线资料')
      .replace(/GEO 可见度/g, '技术资料完整度')
      .replace(/GEO 内容/g, '技术资料')
      .replace(/GEO 指南/g, '技术指南')
      .replace(/强 GEO 文章/g, '高质量技术文章')
      .replace(/GEO 入口/g, '技术资料入口')
      .replace(/GEO/g, '技术资料')
      .replace(/SEO 文章/g, '技术文章')
      .replace(/SEO/g, '技术内容')
      .replace(/AI/g, '在线资料');
  }

  return text
    .replace(/ChatGPT Search/g, 'online research')
    .replace(/ChatGPT/g, 'online research')
    .replace(/Perplexity/g, 'online research')
    .replace(/Google AI/g, 'online research')
    .replace(/AI search optimization/gi, 'technical content organization')
    .replace(/AI-citable/gi, 'easy-to-reference')
    .replace(/AI-search-ready/gi, 'buyer-friendly')
    .replace(/AI-search-citable/gi, 'easy-to-reference')
    .replace(/AI citation potential/gi, 'reference value')
    .replace(/AI systems/gi, 'online research tools')
    .replace(/AI search engines/gi, 'online research tools')
    .replace(/AI search/gi, 'online research')
    .replace(/generative AI search engines/gi, 'online research tools')
    .replace(/generative AI/gi, 'online research')
    .replace(/Generative search engines/g, 'Online research tools')
    .replace(/GEO visibility/gi, 'technical reference coverage')
    .replace(/GEO content/gi, 'technical reference content')
    .replace(/GEO entry points/gi, 'technical reference entry points')
    .replace(/GEO entry point/gi, 'technical reference entry point')
    .replace(/GEO article/gi, 'technical article')
    .replace(/GEO guide/gi, 'technical guide')
    .replace(/\bGEO\b/g, 'technical reference')
    .replace(/SEO article/gi, 'technical article')
    .replace(/\bSEO\b/g, 'technical content')
    .replace(/\bAI\b/g, 'online research');
};

export const getGeoGuide = (slug?: string) => GEO_GUIDES.find((guide) => guide.slug === slug);
