

import { ProductId, ProductDetail, CatalogItem, SolutionData, CulturePost, UILabels } from '../types';

interface ContentData {
  NAV_MENU_ITEMS: { id: string; label: string; hasDropdown?: boolean }[];
  HERO_SLIDES: any[];
  COMPANY_STATS: any[];
  PRODUCT_DATA: Record<ProductId, ProductDetail>;
  CATALOG_DATA: Record<ProductId, CatalogItem[]>;
  SOLUTIONS_DATA: Record<string, SolutionData>;
  SERIES_INFO: Record<string, { title: string, rollImg: string, features: string[] }>;
  COMPANY_ADVANTAGES: any[];
  CULTURE_POSTS: CulturePost[];
  UI: UILabels;
  FAQ_ITEMS: { q: string, a: string }[];
  NOTICES: { id: string, title: string, text: string }[];
  SERVICE_GRID: { icon: string, title: string, en: string, desc: string }[];
  DASHBOARD_STATS: { img: string, label: string, value: string, unit: string }[];
}

const coldFoilEn: CatalogItem = {
  id: 'PC-Cold',
  name: 'PC Digital/Screen Printing Cold Foil',
  subtitle: 'Digital UV and screen-printed adhesive transfer',
  description: 'PC-Cold is a cold foil for labels, short-run cartons and plastic packaging. Test the foil with the actual UV adhesive, coating and curing system at production speed.',
  image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/pccold.png',
  tags: ['UV cold foil', 'Digital embellishment', 'Screen printing'],
  features: [
    { title: 'Digital', desc: 'Jet a compatible adhesive or varnish without a hot stamping die.' },
    { title: 'Screen printing', desc: 'Select a screen and stencil for the required adhesive film.' },
    { title: 'Trial checks', desc: 'Inspect fine lines, solid coverage and rub resistance after curing.' },
  ],
  applications: ['Labels', 'Short-run cartons', 'Plastic packaging'],
};

const coldFoilCn: CatalogItem = {
  id: 'PC-Cold',
  name: 'PC 数码与丝印冷烫膜',
  subtitle: '数码 UV 增效与丝网印胶转移',
  description: 'PC-Cold 冷烫膜适用于标签、短版彩盒及塑料包装打样。请用实际 UV 胶、涂层和固化设备，在量产速度下确认转移效果。',
  image: coldFoilEn.image,
  tags: ['UV 冷烫', '数码增效', '丝印冷烫'],
  features: [
    { title: '数码冷烫', desc: '喷印配套胶液或光油，无需金属热烫版。' },
    { title: '丝印冷烫', desc: '需要网版，按目标胶层厚度选择网目和版膜。' },
    { title: '试样检查', desc: '固化后检查细线清晰度、实地覆盖和耐擦性。' },
  ],
  applications: ['标签', '短版彩盒', '塑料包装'],
};

// ==========================================
// ENGLISH CONTENT (Default)
// ==========================================
export const CONTENT_EN: ContentData = {
  NAV_MENU_ITEMS: [
    { id: 'home', label: 'Home' },
    { id: 'solutions', label: 'Solutions', hasDropdown: true },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products', hasDropdown: true },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
    { id: 'onlinetour', label: 'Online Tour' }
  ],
  HERO_SLIDES: [
  {
    "id": 1,
    "image": "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/%E8%83%8C%E6%99%AF.png",
    "title": "Hot Stamping Foil <br/><span class=\"text-pinte-gold\">Manufacturer</span>",
    "subtitle": "Foil for Paper Packaging, Labels, Plastic Parts and Leather Logos",
    "description": "PINTE manufactures hot stamping foil, cold foil, holographic foil, pigment foil and electro aluminum foil for packaging converters, printers and brand suppliers. Match foil by substrate, finish, machine process and required durability tests before bulk orders.",
    "buttonText": "Product Center"
  },
  {
    "id": 2,
    "image": "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/IMG_1376.jpg",
    "title": "20,000m² <br/><span class=\"text-blue-400\">R&D Production Base</span>",
    "subtitle": "Advanced Coating Production Equipment",
    "description": "Our Dongguan team runs coating trials and checks release, transfer and adhesion on customer substrates before confirming a grade for repeat orders.",
    "buttonText": "Online Factory Tour"
  },
  {
    "id": 3,
    "image": "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/bbb.jpg",
    "title": "Trusted <br/><span class=\"text-green-400\">OEM/ODM Manufacturer</span>",
    "subtitle": "Technology Core, Quality Rooted, Customer Centric",
    "description": "Four philosophies passed down through generations are our belief in service.",
    "buttonText": "Partnership Inquiry"
  }
],
  COMPANY_STATS: [
    { targetValue: "1999", label: "Founded In", icon: "Building2" },
    { targetValue: "180,000+", suffix: "+", label: "Monthly Output (m)", icon: "TrendingUp" },
    { targetValue: "20,000+", suffix: "+", label: "Factory Area (㎡)", icon: "Factory" },
    { targetValue: "10+", suffix: "+", label: "Patents", icon: "Lightbulb" },
  ],
  PRODUCT_DATA:{
  "PK": {
    "id": "PK",
    "name": "PK Brown Back Series",
    "subtitle": "BROWN BACK SERIES",
    "description": "PK brown-back hot stamping foil is a starting point for paper cartons, textured gift boxes and selected coated leather goods. Send the actual printed or laminated stock with a drawing of the finest lettering and largest solid. Compare coverage in the grain, clean release around small text and adhesion after folding before selecting a grade.",
    "heroImage": "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pk.png",
    "features": [
      {
        "title": "Anti-Oxidation",
        "desc": "Special coating prevents oxidation on dark/heavy ink surfaces.",
        "icon": "Zap"
      },
      {
        "title": "Strong Adhesion",
        "desc": "Optimized for rough paper, embossed leather, etc.",
        "icon": "Layers"
      },
      {
        "title": "Stable Release",
        "desc": "Clean stripping, sharp edges, suitable for large areas.",
        "icon": "CheckCircle2"
      }
    ],
    "params": [
      {
        "label": "Thickness",
        "value": "12μm / 15μm"
      },
      {
        "label": "Standard Roll",
        "value": "0.64m x 120m"
      },
      {
        "label": "Type",
        "value": "Universal / Heavy Duty"
      },
      {
        "label": "Resistance",
        "value": "Anti-oxidation / Scratch"
      }
    ],
    "substrates": [
      "Rough Paper",
      "Specialty Paper",
      "Artificial Leather (PU/PVC)",
      "Real Leather",
      "Leatherette Paper",
      "Tactile Paper"
    ],
    "applications": [
      "Wine Boxes",
      "Cosmetic Packaging",
      "Leather Tags",
      "Hardcover Books"
    ],
    "colors": [
      "Gold",
      "Silver",
      "Matte Gold",
      "Matte Silver",
      "Rose Gold"
    ],
    "temp": {
      "flat": "95 - 105°C",
      "round": "140 - 170°C"
    }
  },
  "PC": {
    "id": "PC",
    "name": "PC Plastic/Cold Foils Series",
    "subtitle": "PLASTIC/COLD FOILS SERIES",
    "description": "PC hot stamping foil is designed for plastic packaging, cosmetic caps and appliance parts. Identify the resin, mould release, paint or topcoat on the stamping surface. Trial ABS, PP and PVC separately. For a cap that will contact fragrance, specify the liquid, contact time and rub method before comparing the standard and alcohol-resistant grades.",
    "heroImage": "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pc.png",
    "features": [
      {
        "title": "Alcohol Resistant",
        "desc": "Withstands alcohol wiping, meets cosmetic packaging standards.",
        "icon": "Droplet"
      },
      {
        "title": "Good Slitting",
        "desc": "Neat edges, no burrs, no foil dusting.",
        "icon": "Box"
      },
      {
        "title": "UV Compatible",
        "desc": "Supports subsequent stamping on UV varnish surfaces.",
        "icon": "Layers"
      }
    ],
    "params": [
      {
        "label": "Thickness",
        "value": "12μm"
      },
      {
        "label": "Standard Roll",
        "value": "0.64m x 120m"
      },
      {
        "label": "Gloss",
        "value": "High Gloss / Mirror"
      },
      {
        "label": "Test",
        "value": "3M Tape Cross-Cut"
      }
    ],
    "substrates": [
      "ABS",
      "PS",
      "PVC",
      "PMMA (Acrylic)",
      "PP",
      "PE Tube"
    ],
    "applications": [
      "Lipstick Tubes",
      "Compacts",
      "Mascara Tubes",
      "Facial Cleanser Tubes",
      "Appliance Panels"
    ],
    "colors": [
      "Metallic",
      "Holographic",
      "Brushed"
    ],
    "temp": {
      "flat": "100 - 160°C",
      "round": "180 - 230°C"
    }
  },
  "PLPY": {
    "id": "PLPY",
    "name": "PL/PY Pigment Foils",
    "subtitle": "PIGMENT FOILS",
    "description": "PL and PY pigment foils produce solid colour rather than a mirror-like metallic reflection. Compare glossy PL and matte PY on the actual dark board, coated paper or label. Check opacity, fine lettering, rub marks and colour under the lighting used for approval. For a regulated application, request documentation for the exact grade and end use.",
    "heroImage": "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pl.png",
    "features": [
      {
        "title": "High Coverage",
        "desc": "Easily covers dark substrates without transparency.",
        "icon": "Layers"
      },
      {
        "title": "Pure Color",
        "desc": "No metallic interference, restoring true design colors.",
        "icon": "Star"
      },
      {
        "title": "Dual Texture",
        "desc": "Available in PL (Glossy) & PY (Matte).",
        "icon": "CheckCircle2"
      }
    ],
    "params": [
      {
        "label": "Type",
        "value": "Pigment Foil"
      },
      {
        "label": "Surface",
        "value": "Glossy (PL) / Matte (PY)"
      },
      {
        "label": "Standard Roll",
        "value": "0.64m x 120m"
      },
      {
        "label": "Test reports",
        "value": "Check by grade and end use"
      }
    ],
    "substrates": [
      "Coated Paper",
      "Cardboard",
      "Art Paper",
      "Leatherette Paper",
      "Leather"
    ],
    "applications": [
      "Greeting Cards",
      "Gift Boxes",
      "Tags",
      "Pencils",
      "Coding"
    ],
    "colors": [
      "Black",
      "White",
      "Red",
      "Blue",
      "Pantone Custom"
    ],
    "temp": {
      "flat": "100 - 150°C",
      "round": "150 - 190°C"
    }
  },
  "DIGITAL": {
    "id": "DIGITAL",
    "name": "Digital / Cold Foil",
    "subtitle": "DIGITAL & COLD FOIL",
    "description": "Choose a cold foil by the layer that receives it. Digital embellishment jets a compatible adhesive or varnish; screen transfer prints it through a stencil. For a label or short-run carton, provide the press model, adhesive, curing system, stock and target speed. Test edges, solids, release and overprinting. Toner-reactive foiling is a separate process.",
    "heroImage": "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/chanpinpc.png",
    "features": [
      {
        "title": "Digital imaging",
        "desc": "No hot die; screen transfer still requires a stencil.",
        "icon": "Zap"
      },
      {
        "title": "Strong 3D Effect",
        "desc": "Achieves relief-like effects with build-up varnish.",
        "icon": "Layers"
      },
      {
        "title": "High Precision",
        "desc": "Check fine lines and dots on the approved proof.",
        "icon": "CheckCircle2"
      }
    ],
    "params": [
      {
        "label": "Process",
        "value": "UV Cold / Digital"
      },
      {
        "label": "Equipment",
        "value": "MGI / Scodix / Screen Press"
      },
      {
        "label": "Speed",
        "value": "Match line speed to cure"
      },
      {
        "label": "Gloss",
        "value": "High Brightness"
      }
    ],
    "substrates": [
      "UV Varnish Surface",
      "Digitally printed foil adhesive",
      "Screen-printed UV adhesive"
    ],
    "applications": [
      "Business Cards",
      "Packaging Mockups",
      "Labels",
      "Creative Print"
    ],
    "colors": [
      "Gold",
      "Silver",
      "Holographic Plain"
    ],
    "temp": {
      "flat": "UV Curing",
      "round": "Cold Transfer"
    }
  },
  "GLITTER": {
    "id": "GLITTER",
    "name": "Glitter Powder Series",
    "subtitle": "PREMIUM GLITTER",
    "description": "Specify glitter powder by particle size, shape, colour and the binder used on the finished item. For printed gift boxes and decorative labels, compare sparkle and coverage after the binder has dried, then check particle loss during rubbing and folding. Request end-use information before selecting a grade for a sensitive application.",
    "heroImage": "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/BST-005.jpg",
    "features": [
      {
        "title": "Solvent Resistant",
        "desc": "No fading or melting in nail polish or glue.",
        "icon": "Droplet"
      },
      {
        "title": "Regular Shape",
        "desc": "Standard hexagonal shape, neat edges.",
        "icon": "Box"
      },
      {
        "title": "Full Specs",
        "desc": "Sizes from 1/4\" to 1/500\".",
        "icon": "Star"
      }
    ],
    "params": [
      {
        "label": "Material",
        "value": "PET / PVC / Alum"
      },
      {
        "label": "Heat Res",
        "value": "180°C - 260°C"
      },
      {
        "label": "Shape",
        "value": "Hex / Square / Strip"
      },
      {
        "label": "Test reports",
        "value": "Check by grade and end use"
      }
    ],
    "substrates": [
      "Paper",
      "Fabric",
      "Plastic",
      "Nail Polish",
      "Ink"
    ],
    "applications": [
      "Xmas Decor",
      "Screen Print",
      "Nail Art",
      "Injection",
      "Cards"
    ],
    "colors": [
      "Holographic",
      "Rainbow",
      "Metallic",
      "Iridescent"
    ],
    "temp": {
      "flat": "Room Temp",
      "round": "Injection Temp"
    }
  }
},
  CATALOG_DATA: {
    PK: [
      {
        id: 'PK-Universal',
        name: 'PK Universal',
        subtitle: 'Classic Formula, All-Round Application',
        description: 'PK Universal is one of PINTE best-sellers with excellent versatility. Provides outstanding gloss and adhesion on coated paper, cardboard, and OPP laminates.',
        content: 'Market-proven for years with a stable formula. Excellent performance on high-speed machines, light release, clean edges, and minimal dusting. The top choice for packaging inventory.',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pk.png',
        detailImage: '',
        tags: ['Best Seller', 'General Use'],
        features: [
          { title: 'Broad Applicability', desc: 'Compatible with 90% of paper and laminates' },
          { title: 'High Gloss', desc: 'Mirror-like effect elevates packaging' },
          { title: 'Easy Operation', desc: 'Wide temperature window (95-130°C)' }
        ],
        params: [
          { label: 'Thickness', value: '12 micron' },
          { label: 'Standard Width', value: '640mm' },
          { label: 'Length', value: '120m / 3000m' },
          { label: 'Shelf Life', value: '2 Years (Cool/Dry)' }
        ],
        applications: ['Tobacco', 'Pharma Boxes', 'Cosmetic Folding Cartons', 'Greeting Cards'],
        temp: { flat: '95 - 110°C', round: '130 - 160°C' }
      },
      {
        id: 'PK-Heavy',
        name: 'PK Heavy Duty',
        subtitle: 'Anti-Oxidation Formula for Heavy Ink',
        description: "PK Heavy Duty is a trial option for paper with dense, dark ink coverage. Check that the ink has dried or cured before stamping and compare the foil with an unprinted control.",
        content: "For textured paper, include a fine line and a solid in the same proof. Inspect the recesses for skips and the edges for spread before approving the grade.",
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/PKseries.jpg',
        detailImage: '',
        tags: ['Anti-Oxidation', 'Strong Adhesion'],
        features: [
          { title: 'Anti-Oxidation', desc: 'Compare colour immediately after stamping and after conditioning' },
          { title: 'Adhesion', desc: 'Agree on tape type, dwell and peel method before testing' },
          { title: 'Rough Surface', desc: 'Fills paper texture for flat stamping' }
        ],
        params: [
          { label: 'Thickness', value: '15 micron (Thickened)' },
          { label: 'Standard Width', value: '640mm' },
          { label: 'Glue Type', value: 'Special Acrylic Resin' }
        ],
        applications: ['Wine Labels', 'Book Covers', 'Leather Logos', 'Luxury Boxes'],
        temp: { flat: '100 - 120°C', round: '140 - 170°C' }
      },
      {
        id: 'PK-Matte',
        name: 'PK Matte Series',
        subtitle: 'Understated Luxury, Silky Texture',
        description: 'Provides a non-mirror matte metallic texture. Smooth, silky surface that resists fingerprints. Suitable for minimalist, high-end designs.',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/product/Bumble.png',
        detailImage: '',
        tags: ['Matte Finish'],
        features: [
          { title: 'Anti-Fingerprint', desc: 'Matte finish, dirt and scratch resistant' },
          { title: 'Diffuse Reflection', desc: 'Soft glow, visually comfortable' }
        ],
        applications: ['Electronics Packaging', 'Luxury Tags', 'Business Cards'],
        temp: { flat: '100 - 115°C', round: '135 - 165°C' }
      },
      {
        id: 'PK-Holo',
        name: 'PK Holographic Plain',
        subtitle: 'Light Magic, Security Choice',
        description: 'Uses high-precision molding to create rainbow-like halo effects. Seamless holographic plain foils enhance tech feel and offer security features.',
        image: 'https://www.pintecl.com/images/guides/source/hot-stamping-foil-metallic-roll-library-1200x675.webp',
        detailImage: '',
        tags: ['Security', 'Visual Effect'],
        features: [
          { title: 'High Brightness', desc: 'High diffraction efficiency, vivid colors' },
          { title: 'Seamless', desc: 'Continuous embossing, no seam lines' }
        ],
        applications: ['Toothpaste Boxes', 'Security Labels', 'Tobacco/Alcohol Packaging'],
        temp: { flat: '95 - 110°C', round: '130 - 160°C' }
      }
    ],
    PC: [
        {
          id: 'PC-Standard',
          name: 'PC Standard Plastic Foil',
          subtitle: 'General Plastic Solution',
          description: 'Suitable for general ABS, PS, Acrylic. Clear stamping edges, no burrs. Ideal for appliance panels and stationery.',
          image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pc.png',
          detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/PCdetail.jpg',
          features: [
            { title: 'Versatile', desc: 'Fits many hard plastics' },
            { title: 'Easy Release', desc: 'Non-stick on high speed stamping' }
          ],
          applications: ['Appliance Panels', 'Pen Barrels', 'Switches'],
          temp: { flat: '120 - 150°C', round: '180 - 210°C' }
        },
        {
          id: 'PC-Alcohol',
          name: 'PC Alcohol Resistant',
          subtitle: 'Cosmetic Grade',
          description: "PC-Alcohol is a hot stamping foil for cosmetic caps and lipstick tubes. Check adhesion and rub resistance on the finished part with the actual fragrance or agreed alcohol solution.",
          image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/PCalo.png',
          detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/PCdetail.jpg',
          tags: ['Cosmetic Grade', 'Chemical Resistant'],
          features: [
            { title: 'Alcohol rub test', desc: 'Agree on liquid, concentration, load, rub count and rejection criteria' },
            { title: 'High Gloss', desc: 'Comparable to direct plating' }
          ],
          applications: ['Lipstick Tubes', 'Compacts', 'Mascara Caps'],
          temp: { flat: '130 - 160°C', round: '190 - 230°C' }
        },
        coldFoilEn
    ],
    PLPY: [
        {
          id: 'PL-Glossy',
          name: 'PL Glossy Pigment',
          subtitle: 'Vivid Color, High Coverage',
          description: 'PL glossy pigment foil gives dark cartons a solid, high-gloss colour. Check opacity, edge definition and scuff marks on the printed stock after folding.',
          image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/PL-Glossy.png',
          detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/plpydetail.jpg',
          features: [{title: 'Color', desc: 'Vivid'}],
          temp: { flat: '100-130°C', round: '140-170°C'}
        },
        {
          id: 'PY-Matte',
          name: 'PY Matte Pigment',
          subtitle: 'Elegant Matte, Writeable',
          description: 'PY matte pigment foil gives paper gift boxes a low-glare colour finish. For a writable panel, test the intended pen, drying time and smearing on the finished surface.',
          image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pymatte.jpg',
          detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/plpydetail.jpg',
          features: [{title: 'Matte', desc: 'Elegant'}],
          temp: { flat: '100-130°C', round: '140-170°C'}
        },
        {
          id: 'PL-White',
          name: 'PL Gloss White / Pearl',
          subtitle: 'Pure Opaque',
          description: 'PL white and pearl pigment foils contrast with dark cards and cosmetic cartons. Proof the two finishes side by side to compare show-through, sheen and small lettering.',
          image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/PL-2000.png',
          detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/plpydetail.jpg',
          features: [{title: 'Opaque', desc: 'High Coverage'}],
          temp: { flat: '100-130°C', round: '140-170°C'}
        }
    ],
    DIGITAL: [
        coldFoilEn
    ],
    GLITTER: [
        {
          id: 'G-Hex',
          name: 'Hexagon Glitter',
          description: 'Hexagonal glitter for decorative packaging. Confirm particle size, sparkle, binder compatibility and rub-off on a dried sample.',
          image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/glitter1.jpg',
          detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/glitter2.png',
        },
        {
          id: 'G-Strip',
          name: 'Decorative Sequins',
          description: 'Decorative sequins for textile and craft applications. Agree on shape and size, then test attachment and flexibility on the finished material.',
          image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/sequin.jpg',
          detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/sequindetail.jpg',
        }
    ]
  },
  SOLUTIONS_DATA: {
    'pkg_bags': {
        id: 'pkg_bags',
        title: 'Packaging & Bag Solutions',
        series: 'PK',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/%E5%8C%85%E8%A3%85.png',
        description: 'Check the foil on the flat sheet, then again on the folded bag with its handles fitted. Keep fold cracks separate from scuffs caused by packing.',
        features: ['Fold position', 'Handle contact', 'Solid coverage'],
        painPoints: ['Crease Flaking', 'Handle Wear']
    },
    'special_paper': {
        id: 'special_paper',
        title: 'Specialty Paper Solutions',
        series: 'PK',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/qdqqd_1766550933958.jpg',
        description: 'Proof PK Heavy on the actual texture. Compare a solid panel with fine lettering, then inspect the sheet for flattened grain.',
        features: ['Texture coverage', 'Fine edges', 'Grain retention'],
        painPoints: ['Substrate Showing', 'Burrs', 'Poor Adhesion']
    },
    'leather': {
        id: 'leather',
        title: 'Leather Stamping Solutions',
        series: 'PK',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pige.png',
        description: 'Choose the trial foil for the finished face, not just the leather name. Compare the logo before and after sewing and bending.',
        features: ['Grain and finish', 'Letter spacing', 'Flex after assembly'],
        painPoints: ['Aging/Peeling', 'Crack on Bend']
    },
    'plastic_surface': {
        id: 'plastic_surface',
        title: 'Plastic Surface Solutions',
        series: 'PC',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/sujiaopc2.png',
        description: 'Match the PC grade to the resin, coating and part geometry. Test adhesion, dry rub and alcohol contact separately on finished parts.',
        features: ['Contact pattern', 'Dry rub', 'Liquid exposure'],
        painPoints: ['Scratches Off', 'Poor Weatherability']
    },
    'digital_cold': {
        id: 'digital_cold',
        title: 'Digital/Cold Foil Solutions',
        series: 'PC',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/digital%20pc.png',
        description: 'For MGI or Scodix, specify the machine, finishing module and polymer. For screen printing, specify the adhesive and curing sequence. Test foil release on each line before ordering.',
        features: ['Digital jetting', 'Screen printing', 'Raised effects'],
        painPoints: ['High Plate Cost', 'Slow Lead Time']
    },
    'bottles': {
        id: 'bottles',
        title: 'Bottle & Glass Solutions',
        series: 'PC',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/%E5%A1%91%E6%96%99pc.png',
        description: 'Check the cap top and sidewall separately. On glass, identify the printable coating or primer before choosing a foil and setting up a rolling trial.',
        features: ['Part support', 'Wrap register', 'Wear after filling'],
        painPoints: ['Draw Cracks', 'Transport Wear']
    },
    'gift_pkg': {
        id: 'gift_pkg',
        title: 'Gift Packaging Solutions',
        series: 'PLPY',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pypl%E7%A4%BC%E5%93%81.png',
        description: 'Compare metallic foil with opaque pigment colors on the same wrap. Check the assembled lid and base together under the agreed light.',
        features: ['Solid coverage', 'Fine lettering', 'Color match'],
        painPoints: ['Ink Odor', 'Slow Drying']
    },
    'reverse_uv': {
        id: 'reverse_uv',
        title: 'Reverse UV/Tactile Solutions',
        series: 'PJ',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/%E9%80%86%E5%90%91uv.png',
        description: 'Compare the gloss, matte and transition zones on the same printed sheet. A PJ trial must use your actual varnish or laminate.',
        features: ['Surface mapping', 'Coating adhesion', 'Edge definition'],
        painPoints: ['UV Adhesion Fail', 'Bubbling']
    }
  },
  SERIES_INFO: {
    'PK': {
        title: 'PK Series Solution',
        rollImg: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/PKseries.jpg', 
        features: [
            'Excellent Color Expression',
            'Good Slitting, Stable Release',
            'Good Coverage',
            'Glossy & Matte Textures',
            'Excellent Color Control',
            'Wide Substrate Compatibility'
        ]
    },
    'PC': {
        title: 'PC Plastic Series Solution',
        rollImg: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/chanpinpc.png', 
        features: [
            'Dual Component Color Layer, Corrosion Res',
            'Good Slitting, Stable Release',
            'Compatible with UV/Digital',
            'Fits PVC, APET',
            'Excellent Abrasion Resistance',
            'Wide Substrate Compatibility'
        ]
    },
    'PLPY': {
        title: 'PL/PY Pigment Solution',
        rollImg: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pl.png', 
        features: [
            'Excellent Color Expression',
            'Good Slitting, Stable Release',
            'Good Coverage',
            'Wide Substrate Compatibility',
            'Glossy & Matte Textures',
            'Excellent Color Control'
        ]
    },
    'PJ': {
        title: 'PJ Paper/Plastic Solution',
        rollImg: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/105A0149.jpg',
        features: [
            'Excellent Color Expression',
            'Good Slitting, Stable Release',
            'Good Coverage',
            'Paper/Plastic Universal',
            'Excellent Abrasion Resistance',
            'Excellent Color Control'
        ]
    }
  },
  COMPANY_ADVANTAGES: [
    {
      title: "Best Technology",
      en: "BEST TECHNOLOGY",
      icon: "Cpu",
      desc: "Advanced imported coating machines, perfect QC center, professional color management & R&D labs ensure precise colors and easy operation."
    },
    {
      title: "Best Product",
      en: "BEST PRODUCT",
      icon: "Crown",
      desc: "Focused on high-end foil R&D, suitable for rough paper, specialty paper, faux leather, PP, PE, PU, ABS, PVC, wood, etc."
    },
    {
      title: "Best Team",
      en: "BEST TEAM",
      icon: "Users",
      desc: "High quality talent pool, with over 20% in R&D and over 40% in sales and service."
    },
    {
      title: "Best Service",
      en: "BEST SERVICE",
      icon: "HeartHandshake",
      desc: "Sufficient inventory and professional after-sales team provide personalized customization, ensuring fast response for all needs."
    }
  ],
  CULTURE_POSTS: [
    {
      id: 'culture-1',
      image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1000&auto=format&fit=crop',
      title: '2024 Annual Team Building',
      desc: 'Gather strength, surpass ourselves. Growing through challenges, moving forward in collaboration. #TeamBuilding #PinTeLife',
      date: '2024-05-20',
      author: 'HR Dept',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HR',
      likes: 128,
      tags: ['TeamBuilding', 'Outdoor']
    },
    {
      id: 'culture-2',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop',
      title: 'PINTE 10th Anniversary Gala',
      desc: 'Thank you for being with us. Ten years of sharpening our sword, we continue to cultivate the foil industry.',
      date: '2023-12-15',
      author: 'Admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      likes: 342,
      tags: ['Anniversary', 'Party']
    },
    {
      id: 'culture-3',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop',
      title: 'Total Quality Management Week',
      desc: 'Quality is the lifeline. Through systematic learning, we reinforce the "Craftsmanship Spirit".',
      date: '2024-03-10',
      author: 'Quality QC',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=QC',
      likes: 89,
      tags: ['Training', 'Quality']
    },
    {
      id: 'culture-4',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop',
      title: 'R&D Tech Exchange',
      desc: 'Discussing eco-friendly material applications with industry experts. Innovation never stops!',
      date: '2024-04-05',
      author: 'R&D Center',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=RD',
      likes: 156,
      tags: ['Tech', 'Innovation']
    },
    {
      id: 'culture-5',
      image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?q=80&w=1000&auto=format&fit=crop',
      title: 'Employee Recognition Awards',
      desc: 'Every effort deserves to be seen. Congrats to our 2023 "Gold Craftsman" winners!',
      date: '2024-01-20',
      author: 'HR Dept',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HR2',
      likes: 210,
      tags: ['Awards', 'Employee']
    },
    {
      id: 'culture-6',
      image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=1000&auto=format&fit=crop',
      title: 'Office Tea Time',
      desc: 'Sweet recharge amidst busy work. Work hard, play hard! ☕️🍰',
      date: '2024-06-01',
      author: 'Admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      likes: 450,
      tags: ['Life', 'TeaTime']
    }
  ],
  UI: {
    nav: {
      home: "Home",
      solutions: "Solutions",
      products: "Products",
      about: "About Us",
      contact: "Contact",
      onlineTour:"onlineTour",
      getQuote: "Get Quote",
      viewAllProducts: "View All Series"
    },
    hero: {
      onlineTour: "Online Tour",
      productionLine: "Production Line"
    },
    solutions: {
      title: "Worried about customization?",
      subtitle: "PINTE® develops services for different customer types",
      cards: {
        distributor: { title: "Distributor/Wholesaler", desc: "1-on-1 support, free product training, market consulting, stable supply." },
        designer: { title: "Designer/Studio", desc: "Matching product plans within 36h, referencing success cases, direct communication with designers." },
        ecommerce: { title: "Personal E-commerce", desc: "All-day online support, shipping within 7 days, transparent logistics." }
      },
      backButton: "Back to Solutions",
      downloadPdf: "Download PDF",
      appAdvantage: "Application Advantages",
      getDatasheet: "Get Technical Datasheet"
    },
    about: {
      factoryLabel: "Dongguan Best Craftwork Products Co., Ltd · Production Base",
      profileTitle: "Company Profile",
      vision: "An high-tech enterprise integrating <span class=\"text-pinte-blue\">R&D, production and sales</span>",
      history: "The Hot Stamping Division of Dongguan Best Craftwork Products Co., Ltd. was established in 2020, a year filled with both opportunities and challenges. Our flagship brand, Pinte, shines like a pearl in the industry, focusing on the production of high-end hot stamping foils. Our product range covers various types, including coffee-backing foils, PC-backing foils, and pigment foils.Since our inception in 1998, we began by deeply cultivating the glitter powder sector. Today, we have evolved into a leading industry benchmark known for the most comprehensive product categories and advanced technology. With a 200,000 m² self-owned workshop and fully automated production lines, we ensure a stable supply and exceptional product texture. Best adheres to the core philosophy of Mutual Achievement and Win-Win Cooperation. We strive for excellence in our operations through six key dimensions: Quality: Controlling quality from the source by selecting premium raw materials and refining every production link. Variety: Offering a comprehensive range of products to adapt to diverse customer needs across various fields. Specialization: Investing resources in R&D to upgrade craftsmanship and enhance product competitiveness. Speed: Ensuring high efficiency in inquiries and order processing to minimize clients' time costs. Precision: Demanding strict attention to detail to pursue ultimate perfection. Service: Providing all-around pre-sales and after-sales service to ensure clients feel genuinely cared for. Through these efforts, the Best Hot Stamping Division is dedicated to creating value for customers, achieving steady industry growth, and moving towards a brilliant future together. Core Capabilities: Comprehensive, Specialized, Fast, Precise, Superior We offer multi-color and multi-size customization suitable for packaging, apparel, automotive, and other fields. Precise temperature control and patented technologies guarantee color stability and reliable release properties, while efficient response and full-process quality control make cooperation effortless. From the dazzling embellishment of glitter powder to the high-end texture of hot stamping foils, Best always uses professional craftsmanship to empower your products.",
      visionTitle: "Our Vision",
      valuesTitle: "Core Values",
      achievementsTitle: "Our Achievements",
      partnersTitle: "Global Partners",
      cultureTitle: "Company Culture",
      cultureDesc: "Dedicated to bringing a family experience to every employee.",
      readMore: "Read More",
      yearsExp: "Years of R&D Exp"
    },
    products: {
      discoverTitle: "Discover <br/>Dream <br/>Packaging",
      discoverDesc: "Whether rough paper, smooth plastic, bottle caps, UV, specialty paper, or even automotive parts, we have the perfect solution. Unlock new color paradigms.",
      viewCatalog: "View Product Catalog",
      series: "SERIES",
      viewDetails: "View Details",
      backToList: "Back to List",
      getSample: "Get Sample",
      techSpecs: "Tech Specs",
      tempRec: "Stamping Temp",
      substrates: "Substrates",
      applications: "Applications",
      needHelp: "Need Technical Help?",
      contactEng: "Contact Engineer",
      tabs: { overview: "Overview", specs: "Specs", apps: "Apps" },
      flat: "Flat Stamp",
      round: "Rotary Stamp",
      viewFoilRange: "View All Foil Colors",
      searchPlaceholder: "Search foils..."
    },
    services: {
      title: "One-Stop Foil <br/> Solutions",
      subtitle: "We provide not just materials, but full technical support and custom services.",
      capabilities: "Main Service Capabilities",
      oemTitle: "OEM/ODM Service",
      oemDesc: "Processing Service",
      learnMore: "Learn More",
      dashboard: "Enterprise Real-time Dashboard",
      updated: "Data updated"
    },
    testimonials: {
      title: "Client Voices",
      subtitle: "We are committed to providing the best foil products to global customers. Hear what they say."
    },
    notes: {
      title: "Purchase & Usage <br/> Notices",
      subtitle: "Important Information"
    },
    faq: {
      title: "FAQ",
      subtitle: "Still have a question? Contact us via chat or email.",
      contactBtn: "Contact Support"
    },
    footer: {
      desc: "The Expert in High-End Hot Stamping Foils. <br/> Technology Core, Quality Rooted, Customer Centric.",
      quickLinks: "Quick Links",
      contactUs: "Contact Us",
      wechat: "WeChat",
      scan: "Scan to Contact",
      rights: "© 2026 Dongguan Best Craftwork Products Co., Ltd. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      sitemap: "Sitemap"
    },
    quote: {
      title: "Start Your Custom Solution",
      subtitle: "Tell us your needs and issues. PINTE engineers will match the best material and parameters for you.",
      back: "Back",
      projectDetails: "Project Details",
      appField: "Application Area",
      colorField: "Color/Effect Requirements",
      painPoints: "Current Pain Points (Multiple)",
      extraInfo: "Additional Info (Substrate/Machine)",
      contactInfo: "Contact Info",
      name: "Name",
      company: "Company Name",
      email: "Email",
      phone: "Phone Number",
      submit: "Send Request",
      submitting: "Sending...",
      successTitle: "Request Submitted!",
      successDesc: "Thank you for choosing PINTE. Our technical team has received your request and will email a preliminary solution within 24 hours.",
      backHome: "Back to Home",
      newRequest: "Submit New Request",
      placeholders: {
        select: "Please Select...",
        color: "e.g., Gloss Gold, Matte Silver...",
        desc: "Describe substrate (e.g., UV varnish, rough paper) or machine model...",
        name: "Your Name",
        company: "Company Full Name",
        email: "name@company.com",
        phone: "+1 ..."
      }
    }
  },
  FAQ_ITEMS: [
    { q: "What is the standard lead time?", a: "Standard products ship same/next day. Custom products usually take 5-14 business days." },
    { q: "Does PINTE provide free samples?", a: "Yes, we provide free 64cm x 20m sample rolls for testing. You only pay for shipping." },
    { q: "Which test reports can I request?", a: "Send the grade, end use and market. We can check the scope and date of available reports. An ISO 9001 management certificate does not replace product testing." },
    { q: "Can colors be customized?", a: "Yes, we support Pantone color matching." }
  ],
  NOTICES: [
    { id: '01', title: 'Size Tolerance', text: 'Due to measurement methods, 1-2cm error is within normal tolerance.' },
    { id: '02', title: 'About Color Diff', text: 'We minimize color difference, but displays vary. Please refer to actual samples.' },
    { id: '03', title: 'Stamping Advice', text: 'Adjust temp, speed, pressure based on substrate. Clean plate before stamping.' },
    { id: '04', title: 'Standard Storage', text: 'Store vertically. If horizontal, keep in original box to avoid pressure damage.' },
    { id: '05', title: 'Jumbo Roll Storage', text: 'Store suspended horizontally. Avoid ground contact to prevent moisture/damage.' },
    { id: '06', title: 'Oxidation/Spotting', text: 'Avoid direct stamping on heavy ink/pearl paper without protection, or choose PK Heavy.' },
    { id: '07', title: 'Surface Drying', text: 'Ensure ink/varnish/UV is fully cured/dried before stamping.' },
    { id: '08', title: 'Sample Request', text: 'Inform us of substrate, process, color, and area before requesting samples.' },
    { id: '09', title: 'Slitting Service', text: 'We generally do not provide slitting except for specific custom orders.' },
  ],
  SERVICE_GRID: [
    { icon: "Palette", title: 'Color Matching', en: 'Color Matching', desc: 'Pantone matching, 99% accuracy' },
    { icon: "Scissors", title: 'Precision Slitting', en: 'Precision Slitting', desc: 'Min width 10mm, smooth edges' },
    { icon: "Microscope", title: 'Lab Testing', en: 'Lab Testing', desc: 'Abrasion, alcohol, 3M tape tests' },
    { icon: "Truck", title: 'Global Shipping', en: 'Global Shipping', desc: 'Sea/Air/Land multimodal transport' },
    { icon: "Headphones", title: 'Tech Support', en: 'Technical Support', desc: '7x24hr Engineer Online' },
    { icon: "Settings", title: 'Machine Setup', en: 'Machine Setup', desc: 'Assist in optimizing machine params' },
  ],
  DASHBOARD_STATS: [
    { img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMGFhZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jYWxlbmRhci1jaGVjazItaWNvbiBsdWNpZGUtY2FsZW5kYXItY2hlY2stMiI+PHBhdGggZD0iTTggMnY0Ii8+PHBhdGggZD0iTTE2IDJ2NCIvPjxwYXRoIGQ9Ik0yMSAxNFY2YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjE0YTIgMiAwIDAgMCAyIDJoOCIvPjxwYXRoIGQ9Ik0zIDEwaDE4Ii8+PHBhdGggZD0ibTE2IDIwIDIgMiA0LTQiLz48L3N2Zz4=", label: "Daily Output", value: "60,000", unit: "m/Day" },
    { img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMGFhZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1iYWRnZS1qYXBhbmVzZS15ZW4taWNvbiBsdWNpZGUtYmFkZ2UtamFwYW5lc2UteWVuIj48cGF0aCBkPSJNMy44NSA4LjYyYTQgNCAwIDAgMSA0Ljc4LTQuNzcgNCA0IDAgMCAxIDYuNzQgMCA0IDQgMCAwIDEgNC43OCA0Ljc4IDQgNCAwIDAgMSAwIDYuNzQgNCA0IDAgMCAxLTQuNzcgNC43OCA0IDQgMCAwIDEtNi43NSAwIDQgNCAwIDAgMS00Ljc4LTQuNzcgNCA0IDAgMCAxIDAtNi43NloiLz48cGF0aCBkPSJtOSA4IDMgM3Y3Ii8+PHBhdGggZD0ibTEyIDExIDMtMyIvPjxwYXRoIGQ9Ik05IDEyaDYiLz48cGF0aCBkPSJNOSAxNmg2Ii8+PC9zdmc+", label: "R&D Investment", value: "15", unit: "%/Year" },
    { img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMGFhZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1kYXRhYmFzZS16YXAtaWNvbiBsdWNpZGUtZGF0YWJhc2UtemFwIj48ZWxsaXBzZSBjeD0iMTIiIGN5PSI1IiByeD0iOSIgcnk9IjMiLz48cGF0aCBkPSJNMyA1VjE5QTkgMyAwIDAgMCAxNSAyMS44NCIvPjxwYXRoIGQ9Ik0yMSA1VjgiLz48cGF0aCBkPSJNMjEgMTJMMTggMTdIMjJMMTkgMjIiLz48cGF0aCBkPSJNMyAxMkE5IDMgMCAwIDAgMTQuNTkgMTQuODciLz48L3N2Zz4=", label: "Turnover Efficiency", value: "98.5", unit: "% Rate" }
  ]
};

// ==========================================
// CHINESE CONTENT (Backup)
// ==========================================
export const CONTENT_ZH: ContentData = {
  NAV_MENU_ITEMS: [
    { id: 'home', label: '网站首页' },
    { id: 'solutions', label: '解决方案', hasDropdown: true },
    { id: 'about', label: '关于品特' },
    { id: 'products', label: '产品中心', hasDropdown: true },
    { id: 'blog', label: '博客' },
    { id: 'contact', label: '联系我们' },
    { id: 'onlinetour', label: '在线看厂' }
  ],
  HERO_SLIDES: [
    {
      id: 1,
      image: "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/%E8%83%8C%E6%99%AF.png",
      title: '烫金膜 / 电化铝 <br/><span class="text-pinte-gold">制造厂家</span>',
      subtitle: "适用于纸盒、标签、塑料件、皮革 Logo 和化妆品包装",
      description: "品特 PINTE 生产烫金膜、冷烫膜、镭射烫金膜、颜料箔和电化铝，服务包装厂、印刷厂、标签厂和品牌包材供应链。采购前可按底材、效果、设备和耐性测试进行打样确认。",
      buttonText: "产品中心"
    },
    {
      id: 2,
      image: "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/IMG_1376.jpg",
      title: '20,000m² <br/><span class="text-blue-400">自有研发基地</span>',
      subtitle: "先进的涂布生产设备",
      description: "东莞工厂设有涂布生产线与研发实验室。选型时可用客户提供的实际底材试烫，核对离型、转移和附着表现，再确定复购型号。",
      buttonText: "在线看厂"
    },
    {
      id: 3,
      image: "https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/bbb.jpg",
      title: '值得信赖的 <br/><span class="text-green-400">OEM/ODM 烫金制造商</span>',
      subtitle: "以技术为核心，以品质为根本，以客户为中心，以信誉为资本",
      description: "代代相传的四个理念是我们服务的信念",
      buttonText: "合作咨询"
    }
  ],
  COMPANY_STATS: [
    { targetValue: "1999", label: "公司成立于", icon: "Building2" },
    { targetValue: "180,000+", suffix: "+", label: "月均出货(米)", icon: "TrendingUp" },
    { targetValue: "20,000+", suffix: "+", label: "厂房面积(㎡)", icon: "Factory" },
    { targetValue: "10+", suffix: "+", label: "专利技术", icon: "Lightbulb" },
  ],
  PRODUCT_DATA: {
    PK: {
      id: 'PK',
      name: 'PK 咖啡底系列',
      subtitle: 'Brown Back Foil Series',
      description: "PK 咖啡底烫金膜可用于纸盒彩盒、压纹礼盒及部分带涂层的皮具打样。请提供印刷或覆膜后的实样，在同一张版上放入最细的字和最大实地。先看纹理低处有没有漏烫，再检查小字收边和折盒后附着情况，据此选型。",
      heroImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pk.png',
      features: [
        { title: '重油墨不氧化', desc: '特有涂层配方，防止在深色/重油墨表面氧化。', icon: "Zap" },
        { title: '强附着力', desc: '针对粗纹纸、压纹皮革等不平整表面优化。', icon: "Layers" },
        { title: '离型稳定', desc: '剥离干净，边缘锐利，适合大面积烫印。', icon: "CheckCircle2" },
      ],
      params: [
        { label: '厚度', value: '12μm / 15μm' },
        { label: '标准卷', value: '0.64m x 120m' },
        { label: '类型', value: '通用型 / 强力型' },
        { label: '耐抗性', value: '抗氧化 / 耐刮擦' },
      ],
      substrates: ['粗纹纸', '特种纸', '人造皮 (PU/PVC)', '真皮', '充皮纸', '触感纸'],
      applications: ['高档酒盒', '化妆品包装', '皮具吊牌', '精装书封面'],
      colors: ['亮金', '亮银', '哑金', '哑银', '玫瑰金'],
      temp: { flat: '95 - 105°C', round: '140 - 170°C' }
    },
    PC: {
      id: 'PC',
      name: 'PC 塑胶/冷烫系列',
      subtitle: 'Plastic/Cold Foils Series',
      description: "PC 塑胶烫金膜用于化妆品瓶盖、塑料包装及电器装饰件。选型前先确认树脂、脱模残留、喷漆或罩光层。ABS、PP、PVC 需要分别试烫。接触香水的瓶盖，应先约定测试液、接触时间和擦拭方法，再比较标准级与耐酒精级。",
      heroImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pc.png',
      features: [
        { title: '耐酒精', desc: '烫印后可耐酒精擦拭，符合化妆品包材标准。', icon: "Droplet" },
        { title: '分切性好', desc: '烫印边缘整齐，无毛边，无金粉脱落。', icon: "Box" },
        { title: '兼容UV', desc: '支持在UV光油表面进行后续烫印。', icon: "Layers" },
      ],
      params: [
        { label: '厚度', value: '12μm' },
        { label: '标准卷', value: '0.64m x 120m' },
        { label: '光泽度', value: '高亮 / 镜面' },
        { label: '测试', value: '3M胶带百格测试' },
      ],
      substrates: ['ABS', 'PS', 'PVC', 'PMMA (亚克力)', '过油纸张', ' 过油PET胶片'],
      applications: ['包装盒', '手机壳', '软管', '电子产品装饰件', '艺术纸'],
      colors: ['金属色', '全息色', '拉丝纹'],
      temp: { flat: '100 - 160°C', round: '180 - 230°C' }
    },
    PLPY: {
      id: 'PLPY',
      name: 'PL/PY 颜料箔',
      subtitle: 'PIGMENT FOILS',
      description: "PL 和 PY 颜料箔呈现实色，不同于镜面金属箔。在深色卡纸、涂布纸或标签上对比 PL 亮面和 PY 哑面时，要看遮盖力、细字和摩擦痕迹，并在签样光源下核对颜色。涉及特定用途或市场要求时，请按具体型号索取对应文件。",
      heroImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pl.png',
      features: [
        { title: '高遮盖力', desc: '轻松遮盖深色底材，不透底。', icon: "Layers" },
        { title: '色彩纯正', desc: '无金属光泽干扰，还原设计本色。', icon: "Star" },
        { title: '双重质感', desc: '提供 PL(亮面) 和 PY(哑面) 两种选择。', icon: "CheckCircle2" },
      ],
      params: [
        { label: '类型', value: '颜料箔 (Pigment)' },
        { label: '表面', value: 'Glossy (PL) / Matte (PY)' },
        { label: '标准卷', value: '0.64m x 120m' },
        { label: '检测文件', value: '按型号和用途核对' },
      ],
      substrates: ['铜版纸', '白卡纸', '艺术纸', '充皮纸', '皮革'],
      applications: ['贺卡', '礼品盒', '吊牌', '铅笔杆', '日期打码'],
      colors: ['黑', '白', '红', '蓝', '以及Pantone定制色'],
      temp: { flat: '100 - 150°C', round: '150 - 190°C' }
    },
    DIGITAL: {
      id: 'DIGITAL',
      name: '数码/冷烫系列',
      subtitle: 'DIGITAL & COLD FOIL',
      description: "冷烫膜要按接收箔层的材料来选。数码增效通常喷印配套胶液或光油，丝印冷烫则用网版印胶。标签、短版彩盒打样时，请提供设备型号、胶水、固化方式、底材和目标车速，核对细字、实地、剥离及后续套印。碳粉烫印属于另一种工艺，需另行匹配。",
      heroImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/chanpinpc.png',
      features: [
        { title: '数码成像', desc: '无需金属热烫版，丝印转移仍需网版。', icon: "Zap" },
        { title: '立体感强', desc: '配合堆金工艺，实现浮雕般效果。', icon: "Layers" },
        { title: '精细度高', desc: '细线与网点效果以实物签样为准。', icon: "CheckCircle2" },
      ],
      params: [
        { label: '工艺', value: 'UV冷烫 / 数码烫' },
        { label: '设备', value: 'MGI / Scodix / 丝印机' },
        { label: '速度', value: '按固化效果确认车速' },
        { label: '光泽', value: '极高亮度' },
      ],
      substrates: ['UV光油表面', '数码喷印胶层', '丝印 UV 胶层'],
      applications: ['个性化名片', '少量包装打样', '日化标签', '创意印刷品'],
      colors: ['亮金', '亮银', '全息素面'],
      temp: { flat: 'UV 固化', round: '冷压转移' }
    },
    GLITTER: {
      id: 'GLITTER',
      name: '金葱粉系列',
      subtitle: 'PREMIUM GLITTER',
      description: "选金葱粉先确定粒径、形状、颜色和成品使用的胶黏剂。礼盒和装饰标签打样，要等胶层干燥后再看闪度和覆盖范围，还要检查摩擦与折叠是否掉粉。针对有特殊要求的用途，请按具体型号核对适用范围和检测资料。",
      heroImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/BST-005.jpg',
      features: [
        { title: '耐溶剂', desc: '在指甲油、胶水中不褪色、不溶化。', icon: "Droplet" },
        { title: '形状规则', desc: '标准正六角形，边缘整齐。', icon: "Box" },
        { title: '规格齐全', desc: '从 1/4" 到 1/500" 多种粒径可选。', icon: "Star" },
      ],
      params: [
        { label: '材质', value: 'PET / PVC / 铝材' },
        { label: '耐温', value: '180°C - 260°C' },
        { label: '形状', value: '六角 / 四角 / 条状 / 异形' },
        { label: '检测文件', value: '按型号和用途核对' },
      ],
      substrates: ['纸张', '布料', '塑胶', '指甲油', '油墨'],
      applications: ['圣诞饰品', '丝网印刷', '美甲', '注塑', '贺卡'],
      colors: ['镭射', '七彩', '金银', '幻彩'],
      temp: { flat: '常温', round: '注塑高温' }
    }
  },
  CATALOG_DATA: {
    PK: [
      {
        id: 'PK-Universal',
        name: 'PK 通用型 (Universal)',
        subtitle: '经典配方，全能应用',
        description: 'PK 通用型是品特最畅销的系列之一，具有优异的通用性。无论是铜版纸、白卡纸还是OPP复膜表面，都能提供出色的光泽度和附着力。',
        content: '该产品经过多年市场验证，配方稳定。在高速烫印机上表现优异，离型轻快，边缘清晰，极少出现拉丝或飞金现象。是印刷包装厂的常备库存首选。',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pk.png',
        detailImage: '',
        tags: ['Best Seller', 'General Use'],
        features: [
          { title: '广泛适用性', desc: '兼容90%的纸张与复膜材料' },
          { title: '高光泽度', desc: '镜面效果显著，提升包装档次' },
          { title: '易操作', desc: '宽泛的温度适应范围 (95-130°C)' }
        ],
        params: [
          { label: '厚度', value: '12 micron' },
          { label: '标准宽度', value: '640mm' },
          { label: '长度', value: '120m / 3000m' },
          { label: '保质期', value: '2年 (阴凉干燥处)' }
        ],
        applications: ['烟包', '药盒', '化妆品折叠盒', '贺卡'],
        temp: { flat: '95 - 110°C', round: '130 - 160°C' }
      },
      {
        id: 'PK-Heavy',
        name: 'PK 强力型 (Heavy)',
        subtitle: '用于深色重墨纸张的试烫选型',
        description: "PK 强力型可用于深色重墨纸张试烫。先确认油墨已经干燥或固化，再与未印刷的同批纸做对照，检查烫后是否变色。",
        content: "在有纹理的纸上，把细线和实地放在同一版中试烫。先看凹处有无漏烫、边缘是否扩散，再决定是否采用该型号。",
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/PKseries.jpg',
        detailImage: '',
        tags: ['Anti-Oxidation', 'Strong Adhesion'],
        features: [
          { title: '抗氧化', desc: '比较刚烫完与放置后的样张颜色' },
          { title: '附着力', desc: '约定胶带型号、贴合时间与剥离方式后再测试' },
          { title: '适应粗糙表面', desc: '填充纸张纹理，烫印平整' }
        ],
        params: [
          { label: '厚度', value: '15 micron (加厚)' },
          { label: '标准宽度', value: '640mm' },
          { label: '胶水类型', value: '特种丙烯酸树脂' }
        ],
        applications: ['红酒标签', '精装书封面', '皮具Logo', '高档礼盒'],
        temp: { flat: '100 - 120°C', round: '140 - 170°C' }
      },
      {
        id: 'PK-Matte',
        name: 'PK 哑光系列 (Matte)',
        subtitle: '低调奢华，丝绸质感',
        description: '提供非镜面的哑光金属质感。表面细腻均匀，触感如丝绸般顺滑，且不易残留指纹。适合追求极简、高级感的设计风格。',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/product/Bumble.png',
        detailImage: '',
        tags: ['Matte Finish'],
        features: [
          { title: '无指纹', desc: '哑光表面处理，耐脏耐磨' },
          { title: '漫反射', desc: '柔和光泽，视觉舒适' }
        ],
        applications: ['电子产品包装', '奢侈品吊牌', '名片'],
        temp: { flat: '100 - 115°C', round: '135 - 165°C' }
      },
      {
        id: 'PK-Holo',
        name: 'PK 镭射素面 (Holographic)',
        subtitle: '光影魔术，防伪首选',
        description: '采用高精度模压技术，呈现彩虹般的光圈效果。无缝镭射素面不仅提升了包装的科技感，由于其制造难度高，还具有一定的防伪属性。',
        image: 'https://www.pintecl.com/images/guides/source/hot-stamping-foil-metallic-roll-library-1200x675.webp',
        detailImage: '',
        tags: ['Security', 'Visual Effect'],
        features: [
          { title: '高亮度', desc: '衍射效率高，色彩鲜艳' },
          { title: '无版缝', desc: '连续压印技术，无接缝痕迹' }
        ],
        applications: ['牙膏盒', '防伪标贴', '烟酒包装'],
        temp: { flat: '95 - 110°C', round: '130 - 160°C' }
      }
    ],
    PC: [
      {
        id: 'PC-Standard',
        name: 'PC 标准塑胶箔',
        subtitle: '通用塑胶方案',
        description: '适用于一般 ABS, PS, 亚克力材质。烫印字迹清晰，边缘整齐无毛刺。是电子电器面板、文具用品的理想选择。',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pc.png',
        detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/PCdetail.jpg',
        features: [
          { title: '通用性强', desc: '适配多种硬质塑料' },
          { title: '易剥离', desc: '高速冲压不粘模' }
        ],
        applications: ['家电面板', '圆珠笔杆', '开关插座'],
        temp: { flat: '120 - 150°C', round: '180 - 210°C' }
      },
      {
        id: 'PC-Alcohol',
        name: 'PC 耐酒精级',
        subtitle: '化妆品包材等特殊用途使用场景专用箔',
        description: "PC 耐酒精级烫金膜用于化妆品瓶盖、口红管等塑胶部件。建议在成品上用实际香水或约定的酒精溶液测试附着力和耐擦性。",
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/PCalo.png',
        detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/PCdetail.jpg',
        tags: ['Cosmetic Grade', 'Chemical Resistant'],
        features: [
          { title: '耐酒精测试', desc: '请先约定测试液、浓度、负荷、擦拭次数和判退标准' },
          { title: '高亮度', desc: '媲美直接电镀效果' }
        ],
        applications: ['口红管', '粉饼盒', '睫毛膏盖'],
        temp: { flat: '130 - 160°C', round: '190 - 230°C' }
      },
      coldFoilCn
    ],
    PLPY: [
      {
        id: 'PL-Glossy',
        name: 'PL 亮面颜料箔',
        subtitle: '色彩鲜艳，高遮盖',
        description: 'PL 亮面颜料箔用于深色卡纸、礼盒与吊牌的实色烫印。先确认底色遮盖和细字边缘，再折盒检查摩擦痕迹。',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/PL-Glossy.png',
        detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/plpydetail.jpg',
        features: [{title: 'Color', desc: 'Vivid'}],
        temp: { flat: '100-130°C', round: '140-170°C'}
      },
      {
        id: 'PY-Matte',
        name: 'PY 哑面颜料箔',
        subtitle: '沉稳哑光，书写性好',
        description: 'PY 哑面颜料箔适用于纸质礼盒的低反光实色图案。若预留手写区域，建议用实际笔墨测试干燥时间和擦拭后的字迹。',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pymatte.jpg',
        detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/plpydetail.jpg',
        features: [{title: 'Matte', desc: 'Elegant'}],
        temp: { flat: '100-130°C', round: '140-170°C'}
      },
      {
        id: 'PL-White',
        name: 'PL 亮白/珍珠白',
        subtitle: '纯净不透底',
        description: 'PL 亮白与珍珠白颜料箔可用于黑卡和深色化妆品盒。请在同批纸上并排打样，对照透底、珠光与细小文字清晰度。',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/PL-2000.png',
        detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/plpydetail.jpg',
        features: [{title: 'Opaque', desc: 'High Coverage'}],
        temp: { flat: '100-130°C', round: '140-170°C'}
      }
    ],
    DIGITAL: [
      coldFoilCn
    ],
    GLITTER: [
      {
        id: 'G-Hex',
        name: '六角金葱粉 (Hexagon)',
        description: '六角金葱粉适用于包装装饰。按实际粒径与胶黏剂打样，干燥后确认闪度、覆盖与掉粉情况。',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/glitter1.jpg',
        detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/glitter2.png',
      },
      {
        id: 'G-Strip',
        name: '亮片 (Sequin)',
        description: '适用于织物与手工装饰的亮片。选定形状和尺寸后，请在成品上检查固定效果与弯折表现。',
        image: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/sequin.jpg',
        detailImage: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/detail/sequindetail.jpg',
      }
    ]
  },
  SOLUTIONS_DATA: {
    'pkg_bags': {
        id: 'pkg_bags',
        title: '包装与手提袋专用烫金解决方案',
        series: 'PK',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/%E5%8C%85%E8%A3%85.png',
        description: '把纸袋平张、折袋和穿绳后的样品放在一起比较，分清折线开裂和装箱接触造成的划伤。',
        features: ['折边位置', '提绳接触', '实地覆盖'],
        painPoints: ['折痕掉粉', '手提处磨损']
    },
    'special_paper': {
        id: 'special_paper',
        title: '印刷特种纸烫金解决方案',
        series: 'PK',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/qdqqd_1766550933958.jpg',
        description: '用实际纹理纸试 PK 强力型，同版比较大实地和细字，检查纹谷是否露底、纸纹有没有压平。',
        features: ['纹理覆盖', '细线边缘', '保留纸纹'],
        painPoints: ['露底', '毛边', '附着力差']
    },
    'leather': {
        id: 'leather',
        title: '皮革烫金解决方案',
        series: 'PK',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pige.png',
        description: '真皮、PU 和 PVC 都要按表面涂饰选样。用成品背衬打样，对比车缝、弯折前后的标志。',
        features: ['皮纹与表涂', '字腔间距', '成品弯折'],
        painPoints: ['老化脱落', '弯曲开裂']
    },
    'plastic_surface': {
        id: 'plastic_surface',
        title: '塑胶产品表面烫金解决方案',
        series: 'PC',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/sujiaopc2.png',
        description: '按树脂、涂层和工件形状筛选 PC 型号。用量产实件分别检查附着、干擦和接触酒精后的表现。',
        features: ['接触印迹', '干擦对照', '液体接触'],
        painPoints: ['一刮就掉', '耐候性差']
    },
    'digital_cold': {
        id: 'digital_cold',
        title: '数码/丝印冷烫解决方案',
        series: 'PC',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/digital%20pc.png',
        description: 'MGI、Scodix 数码增效须确认具体机型、烫印单元及聚合物；丝印冷烫须确认胶型和固化顺序。两种工艺都需在实际生产线上试烫，确认离型和转移效果。',
        features: ['数码无热烫版', '丝印网版转移', '立体增效打样'],
        painPoints: ['制版成本高', '交期慢']
    },
    'bottles': {
        id: 'bottles',
        title: '酒瓶/化妆瓶/玻璃烫印解决方案',
        series: 'PC',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/%E5%A1%91%E6%96%99pc.png',
        description: '盖顶与侧壁分别试烫。玻璃瓶先确认可烫印涂层或底涂，再选箔做滚烫试样。',
        features: ['实件承托', '周向套位', '灌装后磨损'],
        painPoints: ['拉伸破裂', '运输磨损']
    },
    'gift_pkg': {
        id: 'gift_pkg',
        title: '印刷礼品包装解决方案',
        series: 'PLPY',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pypl%E7%A4%BC%E5%93%81.png',
        description: '同一张裱纸对比金属箔和实色颜料箔，裱盒后把天地盖放在约定光源下确认色差。',
        features: ['实地覆盖', '细字清晰', '盖底对色'],
        painPoints: ['油墨异味', '干燥慢']
    },
    'reverse_uv': {
        id: 'reverse_uv',
        title: '逆向UV/触感膜解决方案',
        series: 'PJ',
        img: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/%E9%80%86%E5%90%91uv.png',
        description: '同张印样分亮区、哑区和交界处比较。试 PJ 系列时须使用实际量产的光油或覆膜。',
        features: ['分区打样', '涂层附着', '边缘清晰'],
        painPoints: ['UV面烫不上', '起泡']
    }
  },
  SERIES_INFO: {
    'PK': {
        title: 'PK 系列解决方案',
        rollImg: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/PKseries.jpg', 
        features: [
            '色彩表现力极佳',
            '分切性能好离型稳定',
            '遮盖力较好',
            '多种质感亮面与哑面',
            '色差控制优秀',
            '不同底材适用广'
        ]
    },
    'PC': {
        title: 'PC 塑胶系列解决方案',
        rollImg: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/chanpinpc.png', 
        features: [
            '双组份色层耐腐蚀高亮度',
            '分切性能好离型稳定',
            '兼容UV丝印/数码',
            '适配特殊载体PVC、APET',
            '耐磨性能优秀',
            '不同底材适用广'
        ]
    },
    'PLPY': {
        title: 'PL、PY 颜料箔解决方案',
        rollImg: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/pl.png', 
        features: [
            '色彩表现力极佳',
            '分切性能好离型稳定',
            '遮盖力较好',
            '不同底材适用广',
            '多种质感亮面与哑面',
            '色差控制优秀'
        ]
    },
    'PJ': {
        title: 'PJ 纸塑通用解决方案',
        rollImg: 'https://pintepic-1300269931.cos.ap-singapore.myqcloud.com/105A0149.jpg',
        features: [
            '色彩表现力极佳',
            '分切性能好离型稳定',
            '遮盖力较好',
            '纸塑通用',
            '耐磨性能优秀',
            '色差控制优秀'
        ]
    }
  },
  COMPANY_ADVANTAGES: [
    {
      title: "技术领先",
      en: "BEST TECHNOLOGY",
      icon: "Cpu",
      desc: "公司拥有先进的进口涂布机、完善的QC质检中心、专业色彩管理与研发实验室及胶水实验室，确保产品色彩精准、操作便捷，充分展示技术优势。"
    },
    {
      title: "产品领先",
      en: "BEST PRODUCT",
      icon: "Crown",
      desc: "品特烫金膜专注高端烫金纸粉箔研发，适用于粗纹纸、特种纸、人造皮、PP、PE、PU、ABS、PVC、木材等多种材料。"
    },
    {
      title: "团队领先",
      en: "BEST TEAM",
      icon: "Users",
      desc: "公司拥有大量高质量的人才，其中从事研发的人员超过20%，从事销售与服务的人员超过40%。"
    },
    {
      title: "服务领先",
      en: "BEST SERVICE",
      icon: "HeartHandshake",
      desc: "充足库存与专业售后团队提供个性化定制服务，确保售前售后快速响应，满足客户的多样化需求。"
    }
  ],
  CULTURE_POSTS: [
    {
      id: 'culture-1',
      image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1000&auto=format&fit=crop',
      title: '2024 年度团队拓展训练',
      desc: '凝聚力量，超越自我。我们在挑战中成长，在协作中前行。#TeamBuilding #团建 #PinTeLife',
      date: '2024-05-20',
      author: 'HR Dept',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HR',
      likes: 128,
      tags: ['TeamBuilding', 'Outdoor']
    },
    {
      id: 'culture-2',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop',
      title: '品特10周年庆典晚宴',
      desc: '感恩有你，一路同行。十年磨一剑，我们将继续在烫金领域深耕细作。',
      date: '2023-12-15',
      author: 'Admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      likes: 342,
      tags: ['Anniversary', 'Party']
    },
    {
      id: 'culture-3',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop',
      title: '全员质量管理培训周',
      desc: '品质是企业的生命线。通过系统的学习，我们再次强化了“匠心精神”。',
      date: '2024-03-10',
      author: 'Quality QC',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=QC',
      likes: 89,
      tags: ['Training', 'Quality']
    },
    {
      id: 'culture-4',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop',
      title: '研发中心技术交流会',
      desc: '与行业专家深入探讨新型环保材料的应用前景。创新永不止步！',
      date: '2024-04-05',
      author: 'R&D Center',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=RD',
      likes: 156,
      tags: ['Tech', 'Innovation']
    },
    {
      id: 'culture-5',
      image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?q=80&w=1000&auto=format&fit=crop',
      title: '优秀员工表彰大会',
      desc: '每一份付出都值得被看见。恭喜2023年度获得“金牌工匠”称号的同事们！',
      date: '2024-01-20',
      author: 'HR Dept',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=HR2',
      likes: 210,
      tags: ['Awards', 'Employee']
    },
    {
      id: 'culture-6',
      image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=1000&auto=format&fit=crop',
      title: '办公室下午茶时光',
      desc: '忙碌工作之余的甜蜜补给。劳逸结合，快乐工作！☕️🍰',
      date: '2024-06-01',
      author: 'Admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      likes: 450,
      tags: ['Life', 'TeaTime']
    }
  ],
  UI: {
    nav: {
      home: "网站首页",
      solutions: "解决方案",
      products: "产品中心",
      about: "关于品特",
      contact: "联系我们",
      onlineTour:"在线看厂",
      getQuote: "获取报价",
      viewAllProducts: "查看所有系列"
    },
    hero: {
      onlineTour: "在线看厂",
      productionLine: "高端烫金膜产线"
    },
    solutions: {
      title: "担心定制过程太难？",
      subtitle: "品特®️将为不同类型的客户开发服务",
      cards: {
        distributor: { title: "经销商/批发商", desc: "1V1援助服务，免费的产品培训，专业的市场咨询，稳定的供货能力。" },
        designer: { title: "设计师/工作室", desc: "根据设计要求，技术团队将在36小时内提供匹配的产品方案，参考各种成功案例，并直接与设计师沟通。" },
        ecommerce: { title: "个人电子商务", desc: "全天在线客服，发货时间7天内，物流运输清晰透明。" }
      },
      backButton: "返回解决方案",
      downloadPdf: "下载 PDF",
      appAdvantage: "应用优势",
      getDatasheet: "获取详细方案书"
    },
    about: {
      factoryLabel: "东莞市佰仕特工艺制品有限公司 · 生产基地",
      profileTitle: "Company Profile",
      vision: "集<span class=\"text-pinte-blue\">研发、生产、销售</span><br/>于一体的<br/>高新技术企业",
      history: "东莞佰仕特工艺制品有限公司烫金事业部在2020年这个充满机遇与挑战的年份应运而生。旗下的“品特”品牌，犹如一颗闪耀的明珠，专注于高端烫金膜的生产，其产品涵盖了咖啡底、PC底以及颜料箔等多种类型。<br/><br/>自 1998 年成立以来，我们以金葱粉为起点深耕葱粉领域，如今已成为行业内品类最全、技术领先的标杆企业。200000㎡自有车间与全自动化生产线，确保稳定供应与卓越质感。<br/><br/>佰仕特秉持彼此成就、合作共赢的核心理念，在经营方式上精益求精。“做好”产品，意味着从源头把控质量，选用优质原材料，精心打磨每一个生产环节；“做全”产品种类，以适应不同客户在各个领域的多样化需求；“做专”技术研发，不断投入精力和资源，提升工艺水平，让产品更具竞争力；“做快”响应速度，无论是客户的咨询还是订单处理，都以高效的方式进行，确保客户的时间成本最小化；“做精”产品品质，对每一个细节都严格要求，追求极致的完美；“做优”服务质量，提供全方位的售前售后服务，让客户感受到无微不至的关怀。通过这一系列的努力，佰仕特烫金事业部立志为客户创造更多价值，在行业中稳健发展，与客户携手迈向更加辉煌的未来。<br/><br/>依托 “全、专、快、精、优” 核心能力：多色多尺寸定制适配包装、服装、车辆等全领域，精准温控与专利技术保障色彩稳定、离型可靠，高效响应与全流程品控让合作更省心。从金葱粉的绚烂点缀到烫金膜的高端质感，佰仕特始终以 “彼此成就、合作共赢” 为理念，用专业工艺为您的产品赋能。",
      visionTitle: "公司愿景",
      valuesTitle: "公司价值观",
      achievementsTitle: "我们的成就",
      partnersTitle: "全球合作伙伴",
      cultureTitle: "公司文化建设",
      cultureDesc: "致力于为每位员工带来家的体验。",
      readMore: "了解更多",
      yearsExp: "研发生产经验"
    },
    products: {
      discoverTitle: "发现<br/>梦中的<br/>包装效果<br/>",
      discoverDesc: "无论是粗糙纸张还是光滑塑胶，抑或是酒瓶盖，UV，特种纸，甚至汽车用品，我们都有完美的解决方案。解锁色彩新范式，让烫印毫不费力地呈现。",
      viewCatalog: "查看产品目录",
      series: "SERIES",
      viewDetails: "View Details",
      backToList: "返回列表",
      getSample: "获取样品",
      techSpecs: "技术参数",
      tempRec: "烫印温度推荐",
      substrates: "适用基材",
      applications: "推荐应用场景",
      needHelp: "需要技术指导？",
      contactEng: "联系工程师",
      tabs: { overview: "概览", specs: "参数", apps: "应用" },
      flat: "平压平烫金",
      round: "圆压圆烫金",
      viewFoilRange: "查看所有烫金颜色",
      searchPlaceholder: "搜索型号或颜色..."
    },
    services: {
      title: "一站式烫金服务 <br/> 解决方案",
      subtitle: "我们不仅提供优质的烫金材料，更提供全方位的技术支持与定制服务。",
      capabilities: "主要服务内容",
      oemTitle: "OEM/ODM 代工服务",
      oemDesc: "Processing Service",
      learnMore: "了解更多代工详情",
      dashboard: "企业实时数据看板",
      updated: "Data updated"
    },
    testimonials: {
      title: "客户声音",
      subtitle: "我们致力于为全球客户提供最优质的烫金膜产品，听听他们怎么说。"
    },
    notes: {
      title: "购买与使用<br/>须知事项",
      subtitle: "Before Purchase"
    },
    faq: {
      title: "FAQ",
      subtitle: "Still have a question? Contact us via chat or email.",
      contactBtn: "Contact Support"
    },
    footer: {
      desc: "做高端烫金膜专家 <br/> 以技术为核心，以品质为根本，以客户为中心，以信誉为资本",
      quickLinks: "快速链接",
      contactUs: "联系我们",
      wechat: "微信名片",
      scan: "扫码与我们联系",
      rights: "© 2026 Dongguan Best Craftwork Products Co., Ltd. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      sitemap: "Sitemap"
    },
    quote: {
      title: "开启您的定制方案",
      subtitle: "请告诉我们您的具体需求与当前遇到的问题，品特技术工程师将为您匹配最适合的烫金材料与工艺参数。",
      back: "返回",
      projectDetails: "项目详情",
      appField: "应用领域",
      colorField: "颜色/效果需求",
      painPoints: "目前遇到的痛点 (可多选)",
      extraInfo: "补充说明 (基材/设备型号等)",
      contactInfo: "联系方式",
      name: "姓名",
      company: "公司名称",
      email: "电子邮箱",
      phone: "联系电话",
      submit: "发送需求",
      submitting: "提交中...",
      successTitle: "需求提交成功!",
      successDesc: "感谢您选择品特(PINTE)。我们的技术团队已收到您的需求，将在 24 小时内制定初步解决方案并发送至您的邮箱。",
      backHome: "返回首页",
      newRequest: "提交新需求",
      placeholders: {
        select: "请选择...",
        color: "例如: 亮金, 哑银, 镭射素面...",
        desc: "请描述您的基材特性（如：UV光油表面、粗纹纸）或使用的烫金设备型号...",
        name: "您的称呼",
        company: "公司全称",
        email: "name@company.com",
        phone: "+86 ..."
      }
    }
  },
  FAQ_ITEMS: [
    { q: "常规发货时间是多久?", a: "常规产品现货当天/隔天发货，定制产品通常需要 5-14 个工作日。" },
    { q: "品特提供免费的样品吗?", a: "是的，我们提供免费64cm x 20m规格的卷材供测试，您只需支付运费。" },
    { q: "可以索取哪些检测文件？", a: "请注明型号、用途和目标市场，以便核对可提供报告的范围和日期。ISO 9001 是管理体系标准，不能代替具体产品测试。" },
    { q: "颜色可以定制吗?", a: "可以，我们支持 Pantone 调色。" }
  ],
  NOTICES: [
    { id: '01', title: '尺寸误差说明', text: '由于测量方法的不同可能导致 1-2cm 的误差，属正常公差范围。' },
    { id: '02', title: '关于色差', text: '我们已将色差调至接近实物，但不同显示器下显示的颜色依然会有所差异，请以实物为准。' },
    { id: '03', title: '烫印工艺建议', text: '为获取最佳烫印质量，需依据被烫物特性及建议条件，对温度、速度及压力进行调整。建议烫印前校正烫印版（如添加垫片、清洗版面）。' },
    { id: '04', title: '标准卷储存', text: '标准支建议以垂直方式摆放；若采用水平方式，请使用原箱原封装摆放，避免受压变形。' },
    { id: '05', title: '大卷膜储存', text: '大卷膜建议以水平悬挂的方式摆放，并且要避免直接接触地面或其他物品，防止受潮或损伤。' },
    { id: '06', title: '氧化/起斑规避', text: '烫金后出现氧化或起斑问题，建议尽量规避在重油墨和珠光纸上直接烫金，否则请在纸张的表面做好保护处理。' },
    { id: '07', title: '表面干燥', text: '在烫印之前，务必确保油墨或其他表面处理工艺（如UV、光油）已完全干燥/固化。' },
    { id: '08', title: '样品申请须知', text: '索要样品前，请向客服沟通烫印底材、前后工艺、底材颜色及烫印面积。我司将提供专业建议。大货采购前请务必确认烫印效果。' },
    { id: '09', title: '分切服务说明', text: '有分切需求请提前告知，我司原则上不提供分切服务（除特定定制订单外）。' },
  ],
  SERVICE_GRID: [
    { icon: "Palette", title: '色彩定制', en: 'Color Matching', desc: 'Pantone 专色调配，99% 还原度' },
    { icon: "Scissors", title: '精密分切', en: 'Precision Slitting', desc: '最小分切宽度 10mm，切面平整' },
    { icon: "Microscope", title: '实验室检测', en: 'Lab Testing', desc: '耐磨、耐酒精、3M胶带拉力等多项测试' },
    { icon: "Truck", title: '全球物流', en: 'Global Shipping', desc: '海陆空多式联运，快速通关' },
    { icon: "Headphones", title: '技术支持', en: 'Technical Support', desc: '7x24小时 工程师在线解答' },
    { icon: "Settings", title: '设备调试', en: 'Machine Setup', desc: '协助客户优化烫金机参数设置' },
  ],
  DASHBOARD_STATS: [
    { img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMGFhZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jYWxlbmRhci1jaGVjazItaWNvbiBsdWNpZGUtY2FsZW5kYXItY2hlY2stMiI+PHBhdGggZD0iTTggMnY0Ii8+PHBhdGggZD0iTTE2IDJ2NCIvPjxwYXRoIGQ9Ik0yMSAxNFY2YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjE0YTIgMiAwIDAgMCAyIDJoOCIvPjxwYXRoIGQ9Ik0zIDEwaDE4Ii8+PHBhdGggZD0ibTE2IDIwIDIgMiA0LTQiLz48L3N2Zz4=", label: "日均涂布产量", value: "60,000", unit: "米/Day" },
    { img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMGFhZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1iYWRnZS1qYXBhbmVzZS15ZW4taWNvbiBsdWNpZGUtYmFkZ2UtamFwYW5lc2UteWVuIj48cGF0aCBkPSJNMy44NSA4LjYyYTQgNCAwIDAgMSA0Ljc4LTQuNzcgNCA0IDAgMCAxIDYuNzQgMCA0IDQgMCAwIDEgNC43OCA0Ljc4IDQgNCAwIDAgMSAwIDYuNzQgNCA0IDAgMCAxLTQuNzcgNC43OCA0IDQgMCAwIDEtNi43NSAwIDQgNCAwIDAgMS00Ljc4LTQuNzcgNCA0IDAgMCAxIDAtNi43NloiLz48cGF0aCBkPSJtOSA4IDMgM3Y3Ii8+PHBhdGggZD0ibTEyIDExIDMtMyIvPjxwYXRoIGQ9Ik05IDEyaDYiLz48cGF0aCBkPSJNOSAxNmg2Ii8+PC9zdmc+", label: "研发投入占比", value: "15", unit: "%/年" },
    { img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMGFhZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1kYXRhYmFzZS16YXAtaWNvbiBsdWNpZGUtZGF0YWJhc2UtemFwIj48ZWxsaXBzZSBjeD0iMTIiIGN5PSI1IiByeD0iOSIgcnk9IjMiLz48cGF0aCBkPSJNMyA1VjE5QTkgMyAwIDAgMCAxNSAyMS44NCIvPjxwYXRoIGQ9Ik0yMSA1VjgiLz48cGF0aCBkPSJNMjEgMTJMMTggMTdIMjJMMTkgMjIiLz48cGF0aCBkPSJNMyAxMkE5IDMgMCAwIDAgMTQuNTkgMTQuODciLz48L3N2Zz4=", label: "库存周转效率", value: "98.5", unit: "% Rate" }
  ]
};
