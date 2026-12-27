import type { CatalogItem, ProductId } from '../types';

export type ProductSeoLang = 'cn' | 'en';

type ProductSeoProfile = Pick<
  CatalogItem,
  | 'seoTitle'
  | 'search'
  | 'compatibleSubstrates'
  | 'colors'
  | 'specifications'
  | 'processes'
  | 'technicalParameters'
  | 'qualityTests'
  | 'applications'
  | 'moq'
  | 'samplePolicy'
  | 'customizationLeadTime'
  | 'imageAlt'
  | 'faqs'
>;

const COMMON_EN = {
  moq: 'MOQ depends on color, finish, roll width, and customization scope. Standard colors and sample rolls are available for evaluation before bulk orders.',
  samplePolicy: 'Color cards, sample rolls, slitting options, and substrate-based model recommendations are available before bulk purchase.',
  customizationLeadTime: 'Custom color, effect, width, and substrate matching typically require sampling and confirmation before production.',
};

const COMMON_CN = {
  moq: '起订量取决于颜色、效果、宽幅和定制范围。常规颜色和样卷可先用于打样评估。',
  samplePolicy: '批量采购前可提供色卡、样卷、分切规格和按底材推荐型号服务。',
  customizationLeadTime: '定制颜色、效果、宽幅和底材适配通常需要先打样确认后再安排生产。',
};

const PAPER_TESTS_EN = ['Adhesion', 'Rub resistance', 'Scratch resistance', 'Heat resistance', 'Transfer completeness', 'Edge definition', 'Color consistency'];
const PAPER_TESTS_CN = ['附着力', '耐磨', '耐刮', '耐温', '转移完整度', '边缘清晰度', '颜色一致性'];
const PLASTIC_TESTS_EN = ['Adhesion', 'Cross-cut tape test', 'Alcohol resistance', 'Rub resistance', 'Scratch resistance', 'Boiling water resistance when required', 'Transfer completeness'];
const PLASTIC_TESTS_CN = ['附着力', '百格胶带测试', '耐酒精', '耐磨', '耐刮', '按需水煮测试', '转移完整度'];

const PROFILES: Record<ProductSeoLang, Record<string, ProductSeoProfile>> = {
  en: {
    'G-Hex': {
      seoTitle: 'Hexagonal Glitter Powder for Screen Printing & Packaging',
      compatibleSubstrates: ['Printed board', 'Coated labels', 'Tested textile stock'],
      colors: ['Metallic', 'Holographic', 'Iridescent'],
      specifications: [
        { label: 'Cut', value: 'Hexagonal' },
        { label: 'Particle size', value: 'Confirm nominal and maximum size in µm' },
        { label: 'Pack unit', value: 'Confirm net weight per colour' },
      ],
      processes: ['Screen printing in a binder', 'Scatter coating on adhesive'],
      technicalParameters: [
        { label: 'Screen', value: 'Compare the largest particles with the clear opening, not mesh count alone. Check for blocked areas on repeat prints.' },
        { label: 'Binder', value: 'Keep the binder, loading and drying conditions constant when comparing two cuts. Inspect a blank alongside both prints.' },
      ],
      qualityTests: ['Screen passage', 'Colour bleed', 'Dry rub-off', 'Fold inspection'],
      applications: ['Gift cartons', 'Decorative labels', 'Cards', 'Textile prints'],
      moq: 'Confirm the minimum per cut and colour, not just the total weight.',
      samplePolicy: 'Send your binder type, mesh opening and finish reference. Agree on sample weight and shipping before dispatch.',
      customizationLeadTime: 'Confirm the production date after approval of the cut and colour.',
      imageAlt: 'Hexagonal glitter powder for decorative prints and packaging',
      faqs: [
        { question: 'Why does a print lose sparkle after drying?', answer: 'Compare the wet and dried print with an approved sample under the same light. Check particle coverage and whether the binder obscures the reflective faces before changing colour.' },
        { question: 'Does a screen trial qualify this glitter for nail polish?', answer: 'No. A packaging trial only tests that print. Ask for grade-specific end-use documentation and have your formulator check the intended base separately.' },
      ],
    },
    'G-Strip': {
      seoTitle: 'Decorative Sequins for Fabrics, Trims & Craft Designs',
      compatibleSubstrates: ['Fabric swatches', 'Trims', 'Craft backing'],
      colors: ['Match the physical colour reference'],
      specifications: [
        { label: 'Profile', value: 'Confirm shape and edge finish' },
        { label: 'Dimensions', value: 'Length and width in mm' },
        { label: 'Attachment', value: 'Confirm hole layout if sewn' },
      ],
      processes: ['Stitching on punched designs', 'Bonding after a compatibility trial'],
      technicalParameters: [
        { label: 'Flexibility', value: 'Bend a decorated swatch at the intended seam. Check for edge lift and distortion against an untouched control.' },
        { label: 'Appearance', value: 'Compare the assembled pattern under the agreed lighting, not only the loose pieces in a bag.' },
      ],
      qualityTests: ['Attachment retention', 'Edge condition', 'Flexibility', 'Colour match'],
      applications: ['Garment details', 'Decorative trims', 'Craft panels'],
      moq: 'Confirm the minimum per shape, size and finish and the counting or weighing unit.',
      samplePolicy: 'Send a dimensioned drawing, backing sample and attachment method to agree on a small test set.',
      customizationLeadTime: 'Check the schedule after shape and sample approval. Confirm any tooling requirement first.',
      imageAlt: 'Decorative sequins for fabric trim and craft panels',
      faqs: [
        { question: 'What should a sequin drawing show?', answer: 'Give outside dimensions, the viewing face and any hole position and diameter. Include a finished sample if pieces overlap.' },
        { question: 'How do I check the attachment on fabric?', answer: 'Use the production backing and fastening method. Compare loose or tilted pieces before and after the agreed flex or care test.' },
      ],
    },
    'PK-Universal': {
      seoTitle: 'Gold Hot Stamping Foil for Paper Packaging - 640mm x 120m',
      compatibleSubstrates: ['Paper', 'Coated paper', 'White card', 'OPP laminated paper', 'Printed cartons', 'Gift box board', 'Label stock'],
      colors: ['Gold', 'Silver', 'Rose gold', 'Matte gold', 'Matte silver', 'Black', 'Red', 'Blue', 'Custom color'],
      specifications: [
        { label: 'Standard width', value: '640mm; slitting can be discussed by machine width' },
        { label: 'Standard length', value: '120m sample/standard roll; bulk roll options available by order' },
        { label: 'Thickness', value: 'Approx. 12 micron, subject to product grade' },
        { label: 'Core size', value: 'Common hot stamping foil core sizes available; confirm with machine requirement' },
      ],
      processes: ['Hot stamping', 'Flat stamping', 'Round/rotary stamping', 'Partial transfer', 'Logo and border stamping'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 95-110°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 130-160°C; must be confirmed by sampling' },
        { label: 'Pressure / speed', value: 'Adjust according to paper smoothness, ink, varnish, stamping area, and machine speed' },
        { label: 'Machine type', value: 'Manual, platen, flatbed, automatic, cylinder, and rotary hot stamping machines' },
      ],
      qualityTests: PAPER_TESTS_EN,
      applications: ['Paper gift boxes', 'Cosmetic folding cartons', 'Greeting cards', 'Pharma boxes', 'Labels'],
      imageAlt: 'PK gold hot stamping foil rolls for paper cartons',
      faqs: [
        { question: 'Why does foil peel off on paper packaging?', answer: 'Common causes include unsuitable foil adhesive, low temperature, insufficient pressure, wet ink, varnish incompatibility, or surface contamination. Test on the actual printed paper before bulk purchase.' },
        { question: 'Can this foil stamp on laminated paper?', answer: 'It can be tested on OPP or laminated paper, but adhesion depends on the lamination surface. Tape and rub tests are recommended before production.' },
        { question: 'What temperature should be used?', answer: 'Use the recommended range only as a starting point. Final temperature must be confirmed by sampling with your substrate, machine, pressure, and speed.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PK-Heavy': {
      seoTitle: 'Strong Adhesion Hot Stamping Foil for Textured Paper, Leather and Luxury Boxes',
      compatibleSubstrates: ['Rough paper', 'Textured specialty paper', 'Kraft paper', 'Dark ink paper', 'PU leather', 'PVC leather', 'Genuine leather', 'Book cover material'],
      colors: ['Bright gold', 'Matte gold', 'Silver', 'Rose gold', 'Black', 'Red', 'Blue', 'Custom metallic color'],
      specifications: [
        { label: 'Standard width', value: '640mm; custom slitting can be discussed' },
        { label: 'Standard length', value: '120m standard/sample roll; bulk roll length by order' },
        { label: 'Thickness', value: 'Approx. 15 micron thickened grade, subject to final product confirmation' },
        { label: 'Core size', value: 'Confirm according to hot stamping machine' },
      ],
      processes: ['Hot stamping', 'Leather logo stamping', 'Embossing combination', 'Partial transfer', 'Large-area stamping'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 100-120°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 140-170°C; must be confirmed by sampling' },
        { label: 'Pressure / dwell time', value: 'Rough and textured surfaces may need careful pressure and dwell-time adjustment' },
        { label: 'Machine type', value: 'Manual, platen, flatbed, automatic and rotary hot stamping machines' },
      ],
      qualityTests: ['Adhesion', '3M tape pull test', 'Rub resistance', 'Scratch resistance', 'Alcohol resistance when required', 'Transfer completeness on texture'],
      applications: ['Wine boxes', 'Luxury gift boxes', 'Book covers', 'Leather logos', 'Textured paper packaging'],
      imageAlt: 'PK foil for stamping dark printed and textured stock',
      faqs: [
        { question: 'Why does rough paper need a special foil?', answer: 'Texture valleys can cause missing transfer. A stronger adhesive and more suitable release behavior help the foil fill uneven paper surfaces.' },
        { question: 'Can this foil be used for leather logo stamping?', answer: 'Yes, it can be sampled on PU, PVC or genuine leather. Temperature, pressure and dwell time must be adjusted to avoid burning or deep marks.' },
        { question: 'Will heavy ink cause blackening or oxidation?', answer: 'PK Heavy is designed for dark and heavy ink surfaces, but the actual result should still be confirmed on the real printed substrate.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PK-Matte': {
      seoTitle: 'Matte Gold Hot Stamping Foil for Luxury Paper Packaging and Tags',
      search: {
        title: 'Matte Gold Hot Stamping Foil for Tags | 640 mm x 120 m',
        description: 'Compare matte gold and silver foil on coated paper, gift boxes and tags. Check the standard roll size, slitting options and press settings for a trial.',
      },
      compatibleSubstrates: ['Coated paper', 'White card', 'Art paper', 'Luxury tags', 'Business card stock', 'Electronics packaging board'],
      colors: ['Matte gold', 'Matte silver', 'Satin gold', 'Satin silver', 'Custom matte color'],
      specifications: [
        { label: 'Standard width', value: '640mm; slitting options by order' },
        { label: 'Standard length', value: '120m / bulk roll options' },
        { label: 'Thickness', value: 'Subject to matte foil grade and sampling confirmation' },
        { label: 'Core size', value: 'Confirm with machine requirement' },
      ],
      processes: ['Hot stamping', 'Partial transfer', 'Logo stamping', 'Fine detail stamping'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 100-115°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 135-165°C; must be confirmed by sampling' },
        { label: 'Pressure / speed', value: 'Control heat and pressure to keep the matte finish clean and avoid gloss variation' },
        { label: 'Machine type', value: 'Platen, flatbed, automatic and rotary hot stamping machines' },
      ],
      qualityTests: PAPER_TESTS_EN,
      applications: ['Luxury tags', 'Business cards', 'Electronics packaging', 'Minimalist gift boxes'],
      imageAlt: 'PK matte gold foil colour sample for paper tags',
      faqs: [
        { question: 'How is matte foil different from glossy metallic foil?', answer: 'Matte foil gives a softer satin metallic effect with lower mirror reflection. It is often used for understated luxury packaging.' },
        { question: 'Can matte foil be scratched?', answer: 'Scratch resistance depends on foil grade, substrate and post-process handling. A rub and scratch test is recommended before production.' },
        { question: 'What temperature should be used?', answer: 'Use the suggested range as a starting point only. Confirm by sampling with the actual paper, die and machine speed.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PK-Holo': {
      seoTitle: 'Holographic Hot Stamping Foil for Security Labels and Paper Packaging',
      compatibleSubstrates: ['Paper packaging', 'Coated paper', 'Labels', 'Toothpaste boxes', 'Tobacco packaging', 'Alcohol packaging', 'Security label stock'],
      colors: ['Holographic silver', 'Holographic gold', 'Rainbow', 'Laser effect', 'Custom holographic effect'],
      specifications: [
        { label: 'Standard width', value: '640mm; custom slitting can be discussed' },
        { label: 'Standard length', value: '120m / bulk roll options' },
        { label: 'Thickness', value: 'Subject to holographic foil construction and confirmation sample' },
        { label: 'Core size', value: 'Confirm according to machine' },
      ],
      processes: ['Hot stamping', 'Holographic transfer', 'Anti-counterfeit decorative stamping', 'Partial transfer'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 95-110°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 130-160°C; must be confirmed by sampling' },
        { label: 'Pressure / speed', value: 'Control pressure and tension to keep holographic effect stable and avoid missing transfer' },
        { label: 'Machine type', value: 'Flatbed, platen, automatic, cylinder and rotary hot stamping machines' },
      ],
      qualityTests: ['Adhesion', 'Rub resistance', 'Scratch resistance', 'Holographic effect consistency', 'Registration check when required', 'Transfer completeness'],
      applications: ['Security labels', 'Tobacco packaging', 'Alcohol packaging', 'Toothpaste boxes', 'Promotional cartons'],
      imageAlt: 'Gold, silver and holographic foil rolls for packaging',
      faqs: [
        { question: 'Is holographic foil mainly decorative or anti-counterfeit?', answer: 'A stock rainbow finish is decorative. A security project needs a defined custom feature, registration tolerance and a way for the intended verifier to check the mark.' },
        { question: 'Can holographic foil be used on paper boxes?', answer: 'Yes. Test on the actual printed or laminated paper to confirm adhesion, edge definition and holographic effect.' },
        { question: 'Does holographic foil need special machine settings?', answer: 'Use supplier ranges only as starting points. Holographic effect stability depends on substrate, pressure, temperature and foil tension.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PC-Standard': {
      seoTitle: 'Silver Hot Stamping Foil for Plastic Caps, ABS and Acrylic Parts',
      compatibleSubstrates: ['ABS', 'PS', 'PVC', 'PMMA acrylic', 'PET film', 'PP', 'PE', 'Plastic caps', 'Appliance panels'],
      colors: ['Gold', 'Silver', 'Black', 'Red', 'Blue', 'Holographic', 'Matte metallic', 'Custom color'],
      specifications: [
        { label: 'Standard width', value: '640mm; slitting can be discussed by part and machine width' },
        { label: 'Standard length', value: '120m sample/standard roll; bulk roll options available' },
        { label: 'Thickness', value: 'Subject to plastic foil grade and confirmation sample' },
        { label: 'Core size', value: 'Confirm according to plastic hot stamping machine' },
      ],
      processes: ['Hot stamping', 'Round stamping', 'Plastic part decoration', 'Partial transfer', 'Logo stamping'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 120-150°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 180-210°C; must be confirmed by sampling' },
        { label: 'Pressure / speed', value: 'Adjust by resin type, surface energy, part shape and logo area' },
        { label: 'Machine type', value: 'Flat stamping, roll-on stamping, round stamping and plastic part decoration machines' },
      ],
      qualityTests: PLASTIC_TESTS_EN,
      applications: ['Plastic caps', 'Appliance panels', 'Pen barrels', 'Switches', 'ABS decorative parts'],
      imageAlt: 'PC hot stamping foil for plastic caps and ABS parts',
      faqs: [
        { question: 'Can this foil stamp on plastic?', answer: 'Yes, it is designed for common plastic substrates such as ABS, PS, PVC and acrylic. PP and PE usually require sampling because surface energy can vary.' },
        { question: 'Why does foil peel from plastic parts?', answer: 'Common causes include wrong foil grade, low surface energy, oil contamination, insufficient heat or pressure, or lack of surface treatment.' },
        { question: 'What temperature should be used for plastic stamping?', answer: 'Use the recommended range as a starting point only. Confirm by sampling because plastic resin, part shape, pressure and machine speed all affect the result.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PC-Alcohol': {
      seoTitle: 'Alcohol Resistant Hot Stamping Foil for Cosmetic Packaging and Plastic Caps',
      compatibleSubstrates: ['ABS', 'PS', 'PVC', 'PMMA acrylic', 'PET film', 'PP', 'PE', 'Cosmetic plastic packaging', 'Bottle caps'],
      colors: ['Gold', 'Silver', 'Rose gold', 'Black', 'Red', 'Blue', 'Matte metallic', 'Custom cosmetic color'],
      specifications: [
        { label: 'Standard width', value: '640mm; slitting can be discussed' },
        { label: 'Standard length', value: '120m / bulk roll options' },
        { label: 'Thickness', value: 'Subject to alcohol-resistant grade and test confirmation' },
        { label: 'Core size', value: 'Confirm according to machine' },
      ],
      processes: ['Hot stamping', 'Plastic logo stamping', 'Cosmetic packaging decoration', 'Partial transfer'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 130-160°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 190-230°C; must be confirmed by sampling' },
        { label: 'Pressure / speed', value: 'Adjust according to plastic resin, surface treatment, artwork and durability requirement' },
        { label: 'Machine type', value: 'Flat stamping, round stamping and roll-on plastic decoration machines' },
      ],
      qualityTests: PLASTIC_TESTS_EN,
      applications: ['Lipstick tubes', 'Compacts', 'Mascara caps', 'Perfume caps', 'Skincare packaging', 'Plastic cosmetic containers'],
      imageAlt: 'PC-Alcohol hot stamping foil for cosmetic packaging',
      faqs: [
        { question: 'Why does cosmetic packaging need alcohol-resistant foil?', answer: 'Perfume, skincare, cleaning and filling processes may contact alcohol. Alcohol-resistant foil helps reduce rubbing, peeling and logo loss after exposure.' },
        { question: 'Can this foil be used on PP or PE?', answer: 'It can be sampled, but PP and PE are low surface energy plastics and may need surface treatment or grade adjustment.' },
        { question: 'What tests should cosmetic packaging run?', answer: 'Run cross-cut tape, alcohol rubbing, scratch, rub and transfer-completeness tests on the actual plastic part.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PC-Cold': {
      seoTitle: 'Cold Foil for Digital UV Varnish, Screen Printing and Plastic Packaging',
      compatibleSubstrates: ['Compatible UV foiling varnish', 'Digitally printed foil adhesive', 'Screen printed UV adhesive', 'PET film', 'PVC film', 'ABS', 'PS', 'PP', 'PE', 'Packaging materials'],
      colors: ['Gold', 'Silver', 'Holographic', 'Red', 'Blue', 'Black', 'Matte metallic', 'Custom color'],
      specifications: [
        { label: 'Standard width', value: '640mm; custom slitting can be discussed' },
        { label: 'Standard length', value: '120m / bulk roll options' },
        { label: 'Thickness', value: 'Subject to cold foil grade and UV varnish compatibility test' },
        { label: 'Core size', value: 'Confirm according to cold foil or digital enhancement system' },
      ],
      processes: ['Cold foil', 'Digital cold foil', 'Screen printing cold foil', 'UV varnish transfer', 'Digital transfer without a hot die'],
      technicalParameters: [
        { label: 'Process window', value: 'Depends on UV adhesive/varnish, curing energy, machine speed and substrate; must be confirmed by sampling' },
        { label: 'Temperature', value: 'Cold foil does not rely on hot stamping die temperature; confirm by process system' },
        { label: 'Pressure / speed', value: 'Adjust by UV varnish thickness, curing, foil release and line speed' },
        { label: 'Machine type', value: 'Digital cold foil systems, screen printing cold foil lines and UV varnish transfer processes' },
      ],
      qualityTests: ['Adhesion', 'Rub resistance', 'Alcohol resistance when required', 'Scratch resistance', 'UV varnish compatibility', 'Transfer completeness', 'Fine line clarity'],
      applications: ['Digital packaging enhancement', 'Short-run cartons', 'Cosmetic labels', 'UV varnish foil transfer', 'Plastic packaging decoration'],
      imageAlt: 'PC-Cold foil for digital and screen-printed UV adhesive',
      faqs: [
        { question: 'Is cold foil the same as hot stamping foil?', answer: 'No. Cold foil transfers through adhesive or UV varnish systems instead of a heated die. Compatibility with the varnish and curing system must be tested.' },
        { question: 'Does cold foil need plate making?', answer: 'Jetting the adhesive avoids a metal stamping die. Screen printing still needs a patterned screen. Toner foiling uses another bonding mechanism; qualify it separately.' },
        { question: 'Why does cold foil transfer unevenly?', answer: 'Common causes include UV varnish mismatch, insufficient curing, poor wetting, incorrect pressure, or unsuitable foil release.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PL-Glossy': {
      seoTitle: 'Glossy Pigment Hot Stamping Foil for Dark Paper Gift Boxes',
      compatibleSubstrates: ['Paper', 'Coated paper', 'Black card', 'Kraft card', 'Laminated paper', 'Gift boxes', 'Cosmetic boxes', 'Selected plastic parts after testing'],
      colors: ['White', 'Black', 'Red', 'Blue', 'Gold tone', 'Silver tone', 'Pearl', 'Custom Pantone/RAL color'],
      specifications: [
        { label: 'Standard width', value: '640mm; slitting can be discussed' },
        { label: 'Standard length', value: '120m standard/sample roll; bulk roll length by order' },
        { label: 'Thickness', value: 'Subject to pigment foil grade and opacity requirement' },
        { label: 'Core size', value: 'Confirm according to machine' },
      ],
      processes: ['Hot stamping', 'Pigment foil transfer', 'Large-area color stamping', 'Logo stamping', 'Partial transfer'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 100-130°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 140-170°C; must be confirmed by sampling' },
        { label: 'Speed reference', value: 'PL/PY pigment foil can be tested on production speed; actual window depends on machine and substrate' },
        { label: 'Machine type', value: 'Flatbed, platen, automatic and rotary hot stamping machines' },
      ],
      qualityTests: PAPER_TESTS_EN,
      applications: ['Gift boxes', 'Cosmetic boxes', 'Greeting cards', 'Dark card packaging', 'Brand color logos'],
      imageAlt: 'Glossy PL pigment foil for dark cards',
      faqs: [
        { question: 'Why choose pigment foil instead of metallic foil?', answer: 'Pigment foil is useful when opaque color coverage matters more than metallic reflection, especially on dark or colored substrates.' },
        { question: 'Can pigment foil cover black paper?', answer: 'Yes, high-coverage pigment foil is designed for stronger opacity, but final coverage must be tested on the actual black card or coated paper.' },
        { question: 'Can colors be customized?', answer: 'Custom Pantone or RAL color matching can be discussed. Sampling is required to confirm color and adhesion.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PY-Matte': {
      seoTitle: 'Matte Pigment Hot Stamping Foil for Gift Boxes and Premium Paper Packaging',
      compatibleSubstrates: ['Paper', 'Coated paper', 'Black card', 'Kraft card', 'Gift box paper', 'Greeting cards', 'Selected plastic parts after testing'],
      colors: ['Matte white', 'Matte black', 'Matte red', 'Matte blue', 'Pearl', 'Custom matte Pantone/RAL color'],
      specifications: [
        { label: 'Standard width', value: '640mm; slitting can be discussed' },
        { label: 'Standard length', value: '120m / bulk roll options' },
        { label: 'Thickness', value: 'Subject to matte pigment grade and opacity requirement' },
        { label: 'Core size', value: 'Confirm according to machine' },
      ],
      processes: ['Hot stamping', 'Matte pigment transfer', 'Partial transfer', 'Brand color stamping'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 100-130°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 140-170°C; must be confirmed by sampling' },
        { label: 'Pressure / speed', value: 'Avoid excessive heat or pressure to preserve matte texture and edge clarity' },
        { label: 'Machine type', value: 'Flatbed, platen, automatic and rotary hot stamping machines' },
      ],
      qualityTests: PAPER_TESTS_EN,
      applications: ['Premium gift boxes', 'Minimalist packaging', 'Greeting cards', 'Book covers', 'Brand logo stamping'],
      imageAlt: 'Matte PY pigment foil for paper gift boxes',
      faqs: [
        { question: 'What is matte pigment foil used for?', answer: 'It is used when the design needs opaque, non-metallic, elegant color coverage on paper packaging.' },
        { question: 'Is matte pigment foil suitable for dark substrates?', answer: 'It can provide stronger coverage than many metallic foils, but color and opacity must be checked on the real substrate.' },
        { question: 'Can I write or print over it?', answer: 'Some matte pigment surfaces may support further processing, but overprinting or writing performance must be tested for the exact grade.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
    'PL-White': {
      seoTitle: 'Pearl White Pigment Hot Stamping Foil for Dark Card and Cosmetic Boxes',
      compatibleSubstrates: ['Black card', 'Dark colored card', 'Coated paper', 'Gift box paper', 'Cosmetic boxes', 'Laminated paper', 'Selected plastic parts after testing'],
      colors: ['Bright white', 'Pearl white', 'Gloss white', 'Custom light pigment color'],
      specifications: [
        { label: 'Standard width', value: '640mm; slitting can be discussed' },
        { label: 'Standard length', value: '120m / bulk roll options' },
        { label: 'Thickness', value: 'Subject to white pigment coverage requirement' },
        { label: 'Core size', value: 'Confirm according to machine' },
      ],
      processes: ['Hot stamping', 'White pigment transfer', 'High-opacity color stamping', 'Logo stamping', 'Partial transfer'],
      technicalParameters: [
        { label: 'Flat stamping temperature', value: 'Recommended starting range 100-130°C; must be confirmed by sampling' },
        { label: 'Round/rotary temperature', value: 'Recommended starting range 140-170°C; must be confirmed by sampling' },
        { label: 'Pressure / speed', value: 'Confirm by opacity, edge definition and adhesion tests on dark substrate' },
        { label: 'Machine type', value: 'Flatbed, platen, automatic and rotary hot stamping machines' },
      ],
      qualityTests: PAPER_TESTS_EN,
      applications: ['Dark card packaging', 'Cosmetic boxes', 'Gift boxes', 'Greeting cards', 'High-contrast logos'],
      imageAlt: 'Pearl white pigment foil for dark packaging',
      faqs: [
        { question: 'Can white pigment foil cover dark paper?', answer: 'It is designed for higher opacity than standard metallic foil, but coverage depends on substrate color, surface treatment and stamping settings.' },
        { question: 'Why does white foil look uneven?', answer: 'Uneven pressure, rough surface, insufficient heat or unsuitable foil grade can cause missing spots. Test pressure and dwell time on real dark card.' },
        { question: 'Can white pigment foil be customized?', answer: 'Custom light or pearl-like pigment colors can be discussed. Sampling is required before bulk order.' },
        { question: 'Can PINTE send samples?', answer: COMMON_EN.samplePolicy },
      ],
      ...COMMON_EN,
    },
  },
  cn: {
    'G-Hex': {
      seoTitle: '六角金葱粉：丝网印刷与礼盒包装闪粉',
      compatibleSubstrates: ['印刷纸板', '涂布标签', '经打样的织物'],
      colors: ['金属色', '镭射', '幻彩'],
      specifications: [
        { label: '切片', value: '六角形' },
        { label: '粒径', value: '确认标称与最大尺寸（微米）' },
        { label: '包装', value: '按颜色确认每包净重' },
      ],
      processes: ['混入胶浆丝印', '涂胶后撒粉'],
      technicalParameters: [
        { label: '过网', value: '用最大粒径核对网孔净开口，不只看目数。连续印刷后检查是否有局部堵网。' },
        { label: '胶浆', value: '比较两种粒径时，保持同一胶浆、加粉比例与干燥条件，旁边留一张未加粉的空白对照。' },
      ],
      qualityTests: ['过网情况', '渗色', '干后摩擦掉粉', '折痕检查'],
      applications: ['礼品盒', '装饰标签', '贺卡', '织物印花'],
      moq: '按粒径、颜色分别确认起订量，不只看总重量。',
      samplePolicy: '提供胶浆类型、网孔尺寸和目标效果，寄出前确认样品重量和运费。',
      customizationLeadTime: '按确认的粒径与颜色核对生产排期。',
      imageAlt: '用于丝印装饰和礼盒包装的六角金葱粉',
      faqs: [
        { question: '为什么干后没有刚印好时闪？', answer: '在同一光线下对照湿样、干样与签样。先看单位面积的颗粒覆盖率，再看胶层是否遮住反光面，不要直接换颜色。' },
        { question: '丝印测试合格可以直接用于指甲油吗？', answer: '不可以。包装测试只说明该印样表现。须核对具体型号的用途资料，由配方团队另行评估实际底液。' },
      ],
    },
    'G-Strip': {
      seoTitle: '织物、服装饰边与手工装饰亮片',
      compatibleSubstrates: ['织物样片', '饰边', '手工制品底板'],
      colors: ['按实物色样确认'],
      specifications: [
        { label: '片形', value: '确认轮廓及边缘处理' },
        { label: '尺寸', value: '以毫米注明长、宽' },
        { label: '固定方式', value: '缝制款需确认孔位' },
      ],
      processes: ['带孔款缝制', '验证相容性后粘合'],
      technicalParameters: [
        { label: '柔韧性', value: '沿成品预定缝位弯折样片，与未处理样对照，检查翘边和变形。' },
        { label: '外观', value: '在约定光线下比较排好图案后的效果，不只隔着包装袋看散片。' },
      ],
      qualityTests: ['固定牢度', '边缘状态', '柔韧性', '颜色比对'],
      applications: ['服装局部装饰', '饰边', '手工作品'],
      moq: '按形状、尺寸和效果核对起订量，注明按片还是按重量计价。',
      samplePolicy: '提供尺寸图、实际面料和固定方式，确认小批试样数量。',
      customizationLeadTime: '先核对是否需另开刀模，确认片形与实样后再安排交期。',
      imageAlt: '用于织物饰边及手工作品的装饰亮片',
      faqs: [
        { question: '亮片打样图要标哪些尺寸？', answer: '标出外轮廓尺寸和正面方向。需要缝制时标明孔位和孔径；亮片会相互搭接时，请附成品参考样。' },
        { question: '如何验证亮片在织物上的牢度？', answer: '采用量产面料和实际固定方式，在约定的弯折或护理测试前后，分别检查是否松动、歪斜或脱落。' },
      ],
    },
    'PK-Universal': {
      seoTitle: '纸盒彩盒用金色烫金膜 - 640mm x 120m',
      compatibleSubstrates: ['纸张', '铜版纸', '白卡纸', 'OPP 覆膜纸', '印刷纸盒', '礼盒纸板', '标签材料'],
      colors: ['金', '银', '玫瑰金', '哑金', '哑银', '黑', '红', '蓝', '定制色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可按设备宽幅沟通分切' },
        { label: '标准长度', value: '120m 样卷/标准卷；大货卷长按订单确认' },
        { label: '厚度', value: '约 12 micron，具体以型号和样品确认为准' },
        { label: '卷芯', value: '常规烫金膜卷芯可供选择，需按设备确认' },
      ],
      processes: ['热烫', '平烫', '圆压圆/滚烫', '局部转印', 'Logo 与边框烫印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 95-110°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 130-160°C；需按底材打样确认' },
        { label: '压力 / 速度', value: '按纸张平滑度、油墨、光油、烫印面积和设备速度调整' },
        { label: '适用机器', value: '手动机、平压平、全自动、圆压圆和轮转烫金设备' },
      ],
      qualityTests: PAPER_TESTS_CN,
      applications: ['纸质礼盒', '化妆品折叠盒', '贺卡', '药盒', '标签'],
      imageAlt: '纸盒彩盒用 PK 金色烫金膜卷材',
      faqs: [
        { question: '为什么纸盒烫金会掉金？', answer: '常见原因包括胶层不匹配、温度低、压力不足、油墨未干、光油不兼容或表面污染。批量采购前应在真实印刷纸上测试。' },
        { question: '能不能烫覆膜纸？', answer: '可以打样测试 OPP 或覆膜纸，但附着力取决于覆膜表面，建议做胶带和耐磨测试。' },
        { question: '需要多少温度？', answer: '温度范围只能作为起点，最终需结合底材、设备、压力和速度打样确认。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PK-Heavy': {
      seoTitle: '粗糙纸与皮革 Logo 用强附着烫金膜',
      compatibleSubstrates: ['粗糙纸张', '纹理特种纸', '牛皮纸', '重油墨纸', 'PU 皮革', 'PVC 皮革', '真皮', '精装书封面材料'],
      colors: ['亮金', '哑金', '银', '玫瑰金', '黑', '红', '蓝', '定制金属色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可沟通定制分切' },
        { label: '标准长度', value: '120m 标准/样卷；大货卷长按订单确认' },
        { label: '厚度', value: '约 15 micron 加厚等级，最终以样品确认为准' },
        { label: '卷芯', value: '按烫金设备确认' },
      ],
      processes: ['热烫', '皮革 Logo 烫印', '凹凸组合', '局部转印', '大面积烫印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 100-120°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 140-170°C；需按底材打样确认' },
        { label: '压力 / 停留时间', value: '粗糙和纹理底材需谨慎调整压力和停留时间' },
        { label: '适用机器', value: '手动机、平压平、全自动和圆压圆烫金设备' },
      ],
      qualityTests: ['附着力', '3M 胶带拉扯测试', '耐磨', '耐刮', '按需耐酒精', '纹理表面转移完整度'],
      applications: ['酒盒', '高档礼盒', '精装书封面', '皮具 Logo', '特种纸包装'],
      imageAlt: '重墨纸与纹理纸用 PK 系列烫金膜',
      faqs: [
        { question: '粗糙纸为什么要用专门烫金膜？', answer: '纹理凹位容易漏烫，需要更合适的胶层和离型表现来填充不平整纸面。' },
        { question: '能不能用于皮革 Logo？', answer: '可在 PU、PVC 或真皮上打样测试。需调整温度、压力和时间，避免烫伤或压痕过深。' },
        { question: '重油墨会不会发黑氧化？', answer: 'PK Heavy 针对深色和重油墨表面设计，但仍需在真实印刷底材上确认效果。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PK-Matte': {
      seoTitle: '高端纸质包装和吊牌用哑金烫金膜',
      search: {
        title: '纸盒与吊牌用哑金烫金膜｜640 mm x 120 m',
        description: '对照哑金、哑银和缎面效果，查看 PK 哑光系列标准卷宽、卷长与分切选项。用实际纸张试烫细字和标志，确认温度、压力及光泽。',
      },
      compatibleSubstrates: ['铜版纸', '白卡纸', '艺术纸', '高档吊牌', '名片纸', '电子产品包装纸板'],
      colors: ['哑金', '哑银', '缎面金', '缎面银', '定制哑光色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可按订单沟通分切' },
        { label: '标准长度', value: '120m / 大货卷长可选' },
        { label: '厚度', value: '按哑光箔型号和打样确认' },
        { label: '卷芯', value: '按设备需求确认' },
      ],
      processes: ['热烫', '局部转印', 'Logo 烫印', '精细图案烫印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 100-115°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 135-165°C；需按底材打样确认' },
        { label: '压力 / 速度', value: '控制温度和压力，保持哑光质感并避免光泽差异' },
        { label: '适用机器', value: '平压平、全自动和圆压圆烫金设备' },
      ],
      qualityTests: PAPER_TESTS_CN,
      applications: ['高档吊牌', '名片', '电子产品包装', '极简礼盒'],
      imageAlt: '纸质吊牌用 PK 哑金烫金膜色样',
      faqs: [
        { question: '哑光箔和亮面金属箔有什么区别？', answer: '哑光箔呈现更柔和的缎面金属效果，镜面反射更低，常用于低调高级包装。' },
        { question: '哑光箔耐刮吗？', answer: '耐刮表现取决于型号、底材和后加工处理，量产前建议做耐磨和耐刮测试。' },
        { question: '需要多少温度？', answer: '建议温度只是起点，需用真实纸张、烫版和机器速度打样确认。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PK-Holo': {
      seoTitle: '防伪标签和纸盒包装用镭射烫金膜',
      compatibleSubstrates: ['纸盒包装', '铜版纸', '标签材料', '牙膏盒', '烟包', '酒包', '防伪标签材料'],
      colors: ['镭射银', '镭射金', '彩虹', '激光效果', '定制镭射效果'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可沟通定制分切' },
        { label: '标准长度', value: '120m / 大货卷长可选' },
        { label: '厚度', value: '按镭射膜结构和确认样品为准' },
        { label: '卷芯', value: '按设备确认' },
      ],
      processes: ['热烫', '镭射转移', '防伪装饰烫印', '局部转印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 95-110°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 130-160°C；需按底材打样确认' },
        { label: '压力 / 速度', value: '控制压力和张力，保持镭射效果稳定并避免漏烫' },
        { label: '适用机器', value: '平压平、全自动、圆压圆和轮转烫金设备' },
      ],
      qualityTests: ['附着力', '耐磨', '耐刮', '镭射效果一致性', '按需套位检测', '转移完整度'],
      applications: ['防伪标签', '烟包', '酒包', '牙膏盒', '促销彩盒'],
      imageAlt: '金色、银色和镭射包装烫金膜卷材',
      faqs: [
        { question: '镭射烫金膜是装饰还是防伪？', answer: '通用彩虹图案用于装饰。防伪项目还要约定专属特征、套位公差以及谁用什么方法验真。' },
        { question: '镭射膜能用于纸盒彩盒吗？', answer: '可以，应在真实印刷或覆膜纸上确认附着力、边缘清晰度和镭射效果。' },
        { question: '镭射膜需要特殊参数吗？', answer: '供应商参数只能作为起点，镭射效果稳定性取决于底材、压力、温度和张力。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PC-Standard': {
      seoTitle: '塑料瓶盖、ABS 和亚克力件用银色烫金膜',
      compatibleSubstrates: ['ABS', 'PS', 'PVC', 'PMMA 亚克力', 'PET 胶片', 'PP', 'PE', '塑料瓶盖', '家电面板'],
      colors: ['金', '银', '黑', '红', '蓝', '镭射', '哑光金属', '定制色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可按工件和设备宽幅沟通分切' },
        { label: '标准长度', value: '120m 样卷/标准卷；大货卷长可选' },
        { label: '厚度', value: '按塑胶箔型号和确认样品为准' },
        { label: '卷芯', value: '按塑胶烫印设备确认' },
      ],
      processes: ['热烫', '圆面烫印', '塑料件装饰', '局部转印', 'Logo 烫印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 120-150°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 180-210°C；需按底材打样确认' },
        { label: '压力 / 速度', value: '按树脂类型、表面能、工件形状和 Logo 面积调整' },
        { label: '适用机器', value: '平烫、滚烫、圆面烫印和塑胶件装饰设备' },
      ],
      qualityTests: PLASTIC_TESTS_CN,
      applications: ['塑料瓶盖', '家电面板', '圆珠笔杆', '开关插座', 'ABS 装饰件'],
      imageAlt: '塑料瓶盖与 ABS 件用 PC 烫金膜',
      faqs: [
        { question: '能不能烫塑料？', answer: '可以，适用于 ABS、PS、PVC、亚克力等常见塑料。PP、PE 表面能较低，通常需要打样确认。' },
        { question: '塑料件为什么会掉金？', answer: '常见原因包括型号不匹配、表面能低、油污、温度或压力不足、缺少表面处理。' },
        { question: '塑料烫印需要多少温度？', answer: '建议范围只能作为起点，需根据树脂、工件形状、压力和速度打样确认。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PC-Alcohol': {
      seoTitle: '化妆品包装和塑料瓶盖用耐酒精烫金膜',
      compatibleSubstrates: ['ABS', 'PS', 'PVC', 'PMMA 亚克力', 'PET 胶片', 'PP', 'PE', '化妆品塑料包材', '瓶盖'],
      colors: ['金', '银', '玫瑰金', '黑', '红', '蓝', '哑光金属', '美妆定制色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可沟通分切' },
        { label: '标准长度', value: '120m / 大货卷长可选' },
        { label: '厚度', value: '按耐酒精型号和测试确认为准' },
        { label: '卷芯', value: '按设备确认' },
      ],
      processes: ['热烫', '塑胶 Logo 烫印', '化妆品包装装饰', '局部转印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 130-160°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 190-230°C；需按底材打样确认' },
        { label: '压力 / 速度', value: '按塑料树脂、表面处理、图案和耐性要求调整' },
        { label: '适用机器', value: '平烫、圆面烫印和塑胶滚烫装饰设备' },
      ],
      qualityTests: PLASTIC_TESTS_CN,
      applications: ['口红管', '粉饼盒', '睫毛膏盖', '香水盖', '护肤品包装', '化妆品塑料容器'],
      imageAlt: '化妆品塑料包装用 PC 耐酒精烫金膜',
      faqs: [
        { question: '化妆品包装为什么要耐酒精烫金膜？', answer: '香水、护肤品、清洁和灌装过程可能接触酒精，耐酒精型号有助于减少擦拭后掉金和 Logo 脱落。' },
        { question: '能不能烫 PP 或 PE？', answer: '可以打样测试，但 PP 和 PE 表面能较低，可能需要表面处理或调整型号。' },
        { question: '化妆品包材要做哪些测试？', answer: '建议在真实塑料件上做百格、酒精擦拭、耐刮、耐磨和转移完整度测试。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PC-Cold': {
      seoTitle: '数码 UV 光油、丝印冷烫和塑料包装用冷烫膜',
      compatibleSubstrates: ['配套 UV 烫金光油', '数码喷印胶层', '丝印 UV 胶水层', 'PET 胶片', 'PVC 胶片', 'ABS', 'PS', 'PP', 'PE', '包装材料'],
      colors: ['金', '银', '镭射', '红', '蓝', '黑', '哑光金属', '定制色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可沟通定制分切' },
        { label: '标准长度', value: '120m / 大货卷长可选' },
        { label: '厚度', value: '按冷烫型号和 UV 光油适配测试确认' },
        { label: '卷芯', value: '按冷烫或数码增效设备确认' },
      ],
      processes: ['冷烫', '数码冷烫', '丝印冷烫', 'UV 光油转印', '数码免热烫版转印'],
      technicalParameters: [
        { label: '工艺窗口', value: '取决于 UV 胶水/光油、固化能量、设备速度和底材；必须打样确认' },
        { label: '温度', value: '冷烫不依赖热烫版温度，需按具体工艺系统确认' },
        { label: '压力 / 速度', value: '按 UV 光油厚度、固化、离型和线速度调整' },
        { label: '适用机器', value: '数码冷烫系统、丝印冷烫线和 UV 光油转移工艺' },
      ],
      qualityTests: ['附着力', '耐磨', '按需耐酒精', '耐刮', 'UV 光油适配', '转移完整度', '细线清晰度'],
      applications: ['数码包装增效', '短单彩盒', '化妆品标签', 'UV 光油烫金', '塑料包装装饰'],
      imageAlt: '数码与丝印 UV 胶层用 PC-Cold 冷烫膜',
      faqs: [
        { question: '冷烫膜和热烫膜一样吗？', answer: '不一样。冷烫依靠胶水或 UV 光油体系转移，不依赖加热烫版，必须测试光油和固化系统适配。' },
        { question: '冷烫需要制版吗？', answer: '数码喷胶无需金属烫版，丝印仍需制作网版。碳粉烫印的结合方式不同，应另行试样。' },
        { question: '冷烫为什么转移不均？', answer: '常见原因包括 UV 光油不匹配、固化不足、润湿差、压力不当或离型不合适。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PL-Glossy': {
      seoTitle: '深色纸质礼盒用亮面颜料烫金膜',
      compatibleSubstrates: ['纸张', '铜版纸', '黑卡', '牛卡', '覆膜纸', '礼盒', '化妆品盒', '部分塑料件需打样'],
      colors: ['白', '黑', '红', '蓝', '金色调', '银色调', '珠光', 'Pantone/RAL 定制色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可沟通分切' },
        { label: '标准长度', value: '120m 标准/样卷；大货卷长按订单确认' },
        { label: '厚度', value: '按颜料箔型号和遮盖要求确认' },
        { label: '卷芯', value: '按设备确认' },
      ],
      processes: ['热烫', '颜料箔转印', '大面积色箔烫印', 'Logo 烫印', '局部转印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 100-130°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 140-170°C；需按底材打样确认' },
        { label: '速度参考', value: 'PL/PY 颜料箔可结合生产速度测试；实际窗口取决于机器和底材' },
        { label: '适用机器', value: '平压平、全自动和圆压圆烫金设备' },
      ],
      qualityTests: PAPER_TESTS_CN,
      applications: ['礼盒', '化妆品盒', '贺卡', '深色卡纸包装', '品牌色 Logo'],
      imageAlt: '深色卡纸用 PL 亮面颜料箔',
      faqs: [
        { question: '为什么选择颜料箔而不是金属箔？', answer: '当高遮盖纯色比金属反光更重要时，颜料箔更适合，尤其适合深色或有底色的材料。' },
        { question: '颜料箔能盖住黑卡吗？', answer: '高遮盖颜料箔用于提升不透明度，但最终遮盖力必须在真实黑卡或涂布纸上测试。' },
        { question: '颜色可以定制吗？', answer: '可沟通 Pantone 或 RAL 对色，需先打样确认颜色和附着力。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PY-Matte': {
      seoTitle: '礼盒和高端纸质包装用哑面颜料烫金膜',
      compatibleSubstrates: ['纸张', '铜版纸', '黑卡', '牛卡', '礼盒纸', '贺卡', '部分塑料件需打样'],
      colors: ['哑白', '哑黑', '哑红', '哑蓝', '珠光', 'Pantone/RAL 哑光定制色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可沟通分切' },
        { label: '标准长度', value: '120m / 大货卷长可选' },
        { label: '厚度', value: '按哑面颜料型号和遮盖要求确认' },
        { label: '卷芯', value: '按设备确认' },
      ],
      processes: ['热烫', '哑面颜料转印', '局部转印', '品牌色烫印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 100-130°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 140-170°C；需按底材打样确认' },
        { label: '压力 / 速度', value: '避免过高温压影响哑面质感和边缘清晰度' },
        { label: '适用机器', value: '平压平、全自动和圆压圆烫金设备' },
      ],
      qualityTests: PAPER_TESTS_CN,
      applications: ['高端礼盒', '极简包装', '贺卡', '书刊封面', '品牌 Logo 烫印'],
      imageAlt: '纸质礼盒用 PY 哑面颜料箔',
      faqs: [
        { question: '哑面颜料箔适合什么用途？', answer: '适合在纸质包装上呈现不透明、非金属、低调高级的品牌色。' },
        { question: '哑面颜料箔适合深色底材吗？', answer: '相比很多金属箔，颜料箔有更强遮盖潜力，但颜色和遮盖力仍需在真实底材上确认。' },
        { question: '能否后续书写或印刷？', answer: '部分哑面颜料表面可支持后加工，但具体书写或过印表现必须按型号测试。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
    'PL-White': {
      seoTitle: '黑卡和化妆品盒用珠光白颜料烫金膜',
      compatibleSubstrates: ['黑卡', '深色卡纸', '铜版纸', '礼盒纸', '化妆品盒', '覆膜纸', '部分塑料件需打样'],
      colors: ['亮白', '珠光白', '亮面白', '浅色颜料定制色'],
      specifications: [
        { label: '标准宽幅', value: '640mm；可沟通分切' },
        { label: '标准长度', value: '120m / 大货卷长可选' },
        { label: '厚度', value: '按白色颜料遮盖要求确认' },
        { label: '卷芯', value: '按设备确认' },
      ],
      processes: ['热烫', '白色颜料转印', '高遮盖色箔烫印', 'Logo 烫印', '局部转印'],
      technicalParameters: [
        { label: '平烫温度', value: '建议起始范围 100-130°C；需按底材打样确认' },
        { label: '圆压圆/滚烫温度', value: '建议起始范围 140-170°C；需按底材打样确认' },
        { label: '压力 / 速度', value: '需在深色底材上按遮盖力、边缘和附着力测试确认' },
        { label: '适用机器', value: '平压平、全自动和圆压圆烫金设备' },
      ],
      qualityTests: PAPER_TESTS_CN,
      applications: ['黑卡包装', '化妆品盒', '礼盒', '贺卡', '高对比 Logo'],
      imageAlt: '深色包装用珠光白颜料箔',
      faqs: [
        { question: '白色颜料箔能盖住深色纸吗？', answer: '白色颜料箔比普通金属箔更适合高遮盖，但具体效果取决于底材颜色、表面处理和烫印参数。' },
        { question: '白色烫印为什么不均匀？', answer: '压力不均、纸面粗糙、温度不足或型号不匹配都可能造成漏点，应在真实黑卡上测试。' },
        { question: '珠光白可以定制吗？', answer: '可沟通浅色或珠光类颜料效果，批量前需先打样确认。' },
        { question: '能否寄样？', answer: COMMON_CN.samplePolicy },
      ],
      ...COMMON_CN,
    },
  },
};

export const getProductSeoProfile = (id: string, lang: ProductSeoLang): ProductSeoProfile | undefined =>
  PROFILES[lang]?.[id];

// PC-Cold is cross-listed under plastics but its process belongs to digital/cold foil.
export function findCatalogItem(catalog: Record<ProductId, CatalogItem[]>, id: string) {
  for (const series of Object.keys(catalog) as ProductId[]) {
    const item = catalog[series].find(candidate => candidate.id === id);
    if (item) return { item, seriesId: id === 'PC-Cold' ? 'DIGITAL' as const : series };
  }
}

export const mergeProductSeoProfile = <T extends CatalogItem>(
  item: T,
  lang: ProductSeoLang
): T => {
  const profile = getProductSeoProfile(item.id, lang);
  if (!profile) return item;
  return {
    ...item,
    ...profile,
    name: profile.seoTitle || item.name,
    applications: profile.applications || item.applications,
    params: item.params || profile.specifications,
  };
};
