
import React from 'react';
import { photoProps } from '../services/productImages';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, CheckCircle2, Layers } from 'lucide-react';
import { PinteLogo } from '../components/PinteLogo';
import SEOMeta from '../components/SEOMeta';

const SolutionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { content, ui, lang } = useLanguage();
  const navigate = useNavigate();

  const solution = content.SOLUTIONS_DATA[id || ''];
  
  if (!solution) {
      return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
            <h2 className="text-2xl font-bold">Solution Not Found</h2>
            <button onClick={() => navigate(`/${lang}/`)} className="mt-4 text-pinte-blue underline">Back Home</button>
            </div>
        </div>
      );
  }

  const series = content.SERIES_INFO[solution.series] || content.SERIES_INFO['PK'];
  const isCold = id === 'digital_cold';
  const cn = lang === 'cn';
  const isCap = id === 'plastic_surface' || id === 'bottles';
  const trial = isCold ? 'uv-cold-foil' : isCap ? 'cap-foil' : 'hot-stamping';
  const worksheet = `/resources/${trial}-trial-${cn ? 'cn' : 'en'}.pdf`;
  const trialTitle = isCap
    ? (cn ? '塑料盖烫印缺陷定位表' : 'Plastic cap defect map')
    : isCold ? (cn ? 'UV 冷烫试机记录表' : 'UV cold foil trial sheet')
      : (cn ? '热烫打样记录表' : 'Hot stamping trial sheet');
  const guide = isCold ? 'uv-cold-foil-troubleshooting' : 'hot-stamping-troubleshooting';
  const category = isCold ? 'DIGITAL' : solution.series;
  const canonicalUrl = `/${lang}/solutions/${solution.id}`;
  const application = {
    pkg_bags: {
      heading: cn ? '纸袋烫金与折边' : 'Hot Foil on Paper Bags',
      tip: cn ? '完整纸袋比平张多了折线、绳结和叠放接触。先定位第一处破损。' : 'A finished bag adds creases, cord ends and contact with adjacent bags. Identify the first damaged stage.',
      test: 'blog/3b3f8285a7fd81808c33dd04c18d565b',
      label: cn ? '纸袋折位与标志避让' : 'Keep logos clear of side folds',
    },
    special_paper: {
      heading: cn ? '特种纸与粗纹纸烫金' : 'Foil on Textured Paper',
      tip: cn ? '纹谷缺金和压平纸纹同时出现时，比较不同离型的样箔，不要只往上加压。' : 'If coverage improves only as the grain flattens, compare release grades before adding more pressure.',
      test: 'guides/foil-grade-selection-continuous-holographic-pattern-textured-specialty-paper-as-suppli-13h8cj2',
      label: cn ? '纹理纸烫凸对照' : 'Compare grain and relief',
    },
    leather: {
      heading: cn ? '皮革标志烫印' : 'Foil for Leather Logos',
      tip: cn ? '真皮纹路、PU 表涂和车缝背衬都影响字边。平样和成品应分别签样。' : 'Grain, the PU topcoat and backing can all change the edges of a letter. Approve both the flat and made-up samples.',
      test: 'guides/foil-grade-selection-fine-lines-small-type-natural-leather-as-supplied-uncoated-surfac-18fiqfr',
      label: cn ? '真皮细字打样' : 'Proof small type on leather',
    },
    plastic_surface: {
      heading: cn ? '塑料件烫金与附着力排查' : 'Hot Stamping on Plastic',
      tip: cn ? '印迹完整却不耐擦，和一出机就缺金，是两种问题。把未擦样与故障件并排对照。' : 'A complete mark that fails a wipe test is different from missing transfer at the press. Keep an untouched part alongside the failed one.',
      test: 'guides/why-alcohol-chemical-resistance-failure-happens-abs-flatbed-platen-hot-stamping-as-sup-0amqn5n',
      label: cn ? 'ABS 擦拭失效判断' : 'Identify the failed layer on ABS',
    },
    digital_cold: {
      heading: cn ? '数码与丝印冷烫' : 'Digital and Screen Cold Foil',
      tip: cn ? '先检查压合前胶图。小字已经被胶填满，换一卷银箔也不能让字腔重新打开。' : 'Inspect the adhesive image before the nip. Changing the silver foil cannot reopen a letter that has already filled with adhesive.',
      test: 'guides/digital-uv-varnish-foil-transfer-vs-screen-printed-uv-adhesive-foil-transfer-film-labe-1fspkm7',
      label: cn ? '数码和丝印路线对比' : 'Compare digital and screen transfer',
    },
    bottles: {
      heading: cn ? '化妆品瓶盖与玻璃瓶烫印' : 'Foil for Caps and Bottles',
      tip: cn ? '瓶盖顶面、瓶身侧壁和图案起止接缝分开验收，先拍下装配前的样品。' : 'Inspect the cap top, bottle wall and start of the wrap separately. Photograph a sample before it reaches the filling line.',
      test: 'guides/foil-grade-selection-fine-lines-small-type-coated-glass-container-primer-adhesion-prom-0j3va8v',
      label: cn ? '玻璃瓶细线与底涂' : 'Check primer and fine lines on glass',
    },
    gift_pkg: {
      heading: cn ? '酒盒与礼盒烫金' : 'Foil for Wine and Gift Boxes',
      tip: cn ? '同一张图放入大实地和最细一行文字。先确认覆盖够不够，再检查反白字是否还清楚。' : 'Put the largest solid and smallest type on one proof. Approve coverage only if the reversed lettering still reads clearly.',
      test: 'guides/wine-spirits-gifts-foil-stamping-folding-carton-board-large-solid-area-as-supplied-unc-1hjzp3w',
      label: cn ? '酒盒大面积发花排查' : 'Diagnose mottled gold on wine boxes',
    },
    reverse_uv: {
      heading: cn ? '逆向 UV 与触感膜烫印' : 'Hot Foil on Reverse UV',
      tip: cn ? '亮区粘得住，不代表哑区和交界处也适用。按实际涂层分区留样。' : 'Good transfer in the gloss area does not qualify the matte area or boundary. Keep separate controls for each finish.',
      test: 'blog/3b3f8285a7fd814d8997f84f7f935864',
      label: cn ? '区分掉箔和覆膜剥离' : 'Distinguish foil loss from film lift',
    },
  };
  const key = solution.id as keyof typeof application;
  const detail = application[key];
  const solutionProfiles: Record<keyof typeof application, {
    seoTitle: string;
    meta: string;
    answer: string;
    substrateRows: Array<{ substrate: string; foil: string; risk: string; test: string }>;
    issueRows: Array<{ issue: string; cause: string; action: string }>;
    sampleCta: string;
  }> = {
    pkg_bags: cn
      ? {
          seoTitle: '手提纸袋烫金膜怎么选？折线开裂与提绳擦伤排查',
          meta: '手提袋未成型时烫金完整，折袋后掉金？对照压线、折边和提绳位置，分别检查覆膜纸、牛皮纸和裱纸面上的转移与磨损。',
          answer: '留一张未折的平张，另一张按量产方式压线、成袋并穿绳。若平张已经露底，先看接触与纸纹；只有侧褶出现断金，先试图案避让。把绳头和袋面分开再叠放一次，可以判断划痕是否来自包装接触。',
          substrateRows: [
            { substrate: '牛皮纸袋', foil: 'PK 系列先试小字与实地', risk: '纹谷露底或小字粘连', test: '同一版沿纸纹和横纸纹各取一组' },
            { substrate: '覆膜购物袋', foil: '按外层薄膜和表面处理筛样', risk: '侧褶开裂，膜层也被拉起', test: '平张、压线和折袋后分别查边缘' },
            { substrate: '深色裱纸袋', foil: '实色图文可对比 PL / PY 颜料箔', risk: '底色透出，叠放时绳头压伤', test: '同光源看遮盖，用实际提绳做叠放对照' },
          ],
          issueRows: [
            { issue: '沿侧褶断成一条线', cause: '图案跨过弯折最大处，或压线已经伤纸', action: '对比跨线样和避让样，检查空白压线有没有爆纸。' },
            { issue: '穿绳后袋面有弧形划痕', cause: '绳结或金属头在运输中接触烫印面', action: '保留未穿绳样，按实际方向叠放，隔开绳头再复验。' },
            { issue: '平张就有针孔', cause: '粗纹低处接触不足或局部表面差异', action: '对照废箔和纸面，先看缺口是否跟着同一条纸纹。' },
          ],
          sampleCta: '请提供一张平张、一只成袋、压线图和提绳实物，标明图案与折边距离及实际装箱方向。',
        }
      : {
          seoTitle: 'Foil for Paper Bags: Fold Cracks and Handle Scuffs',
          meta: 'Does a gold logo crack after the bag is folded? Compare flat stock, scored bags and packed samples to separate transfer gaps from handle scuffs.',
          answer: 'Keep a flat sheet and follow a second print through scoring, folding and handle fitting. Gaps on the flat sheet point back to transfer. A break confined to the gusset calls for a proof with the mark clear of the fold. Pack a second stack with the cord ends isolated to check for scuffs.',
          substrateRows: [
            { substrate: 'Kraft paper', foil: 'Trial PK on fine type and solids', risk: 'Bare valleys or filled letters', test: 'Compare prints along and across the grain' },
            { substrate: 'Laminated bag stock', foil: 'Match the outer film and its treatment', risk: 'Cracks or lifted laminate on gussets', test: 'Compare a flat sheet, a scored blank and a folded bag' },
            { substrate: 'Dark paper wrap', foil: 'Compare PL and PY pigment foils for solid colors', risk: 'Show-through or cord marks', test: 'Check opacity in the same light and pack with the actual handles' },
          ],
          issueRows: [
            { issue: 'A single break on the gusset', cause: 'The mark crosses the bend or the score has split the paper.', action: 'Compare a mark clear of the fold and inspect an unprinted score.' },
            { issue: 'Curved scratches after handle fitting', cause: 'A knot or aglet contacts the face of the next bag.', action: 'Keep a bag without handles and repeat the pack with the tips separated.' },
            { issue: 'Pinholes before folding', cause: 'Low spots in a textured sheet or a local coating change.', action: 'Match the carrier to the print and see whether the gap follows the grain.' },
          ],
          sampleCta: 'Send a flat sheet, finished bag, crease layout and handle sample. Mark the distance from the fold and show how the bags stack.',
        },
    leather: cn
      ? {
          seoTitle: '皮具 Logo 烫金膜选型：真皮、PU 和 PVC 皮革',
          meta: '包袋、钱包和皮标的小字怎样烫得清楚？按皮革表涂、纹路和承托选择试样，排查压亮、断线与弯折后掉金。',
          answer: '先拿已做完表面处理的皮样，用实际标志和最小字打样。平片清楚不代表车缝后合格：再用相同背衬做一件成品，对照折位、接缝和边油附近的金层。换了皮料批次或表涂，就保留新旧两组复测。',
          substrateRows: [
            { substrate: '有纹理真皮', foil: '对比纹理覆盖和细字离型', risk: '纹谷断线，压重后皮纹变平', test: '标出纹向，观察字腔和周边皮纹' },
            { substrate: 'PU 合成革', foil: '按最外层涂饰筛选', risk: '标志周围出现亮圈或粘边', test: '与空白压样对照，冷却后再弯折' },
            { substrate: 'PVC 皮革或封面', foil: '按表层和弯折用途确认', risk: '软面变形，书脊或折位开裂', test: '按装订或成品弯曲方向留样复查' },
          ],
          issueRows: [
            { issue: '小字中间被填满', cause: '细小留白在受压时闭合，或箔边离型不净', action: '保留图案外框，只改变反白间距，看哪一档仍能辨认。' },
            { issue: '标志周围压亮', cause: '表面涂饰对热和压痕敏感', action: '在边料做无箔压样；若也发亮，先核对表涂和承托。' },
            { issue: '缝好后才断金', cause: '背衬、缝线或折边改变了弯曲位置', action: '标记折线，比较车缝前后同一处，再决定移位还是换膜。' },
          ],
          sampleCta: '请寄最终涂饰的皮料与成品部件，附最小字、背衬结构、压印方式和弯折要求。',
        }
      : {
          seoTitle: 'Leather Logo Foil for Bags, Wallets, PU and PVC',
          meta: 'Test fine lettering on finished leather, PU or PVC. Compare the grain, topcoat and backing before checking for shiny halos or cracks after stitching.',
          answer: 'Stamp the smallest letter on a piece with the final finish. Then make a sewn sample using the actual backing. A flat swatch will not show what happens next to a seam, fold or painted edge. When the leather lot or topcoat changes, test both lots under the same conditions.',
          substrateRows: [
            { substrate: 'Grained leather', foil: 'Compare coverage with fine release', risk: 'Gaps in valleys or flattened grain', test: 'Mark grain direction and inspect counters and nearby grain' },
            { substrate: 'PU synthetic leather', foil: 'Select for the topcoat', risk: 'A shiny halo or spreading edges', test: 'Compare a blind impression, then flex after cooling' },
            { substrate: 'PVC covers', foil: 'Match the finish and bending duty', risk: 'Distortion or breaks at the spine', test: 'Bend in the same direction as the bound cover' },
          ],
          issueRows: [
            { issue: 'Small letters close up', cause: 'Narrow counters close under pressure or the edge releases poorly.', action: 'Keep the outline fixed and proof progressively wider open spaces.' },
            { issue: 'The grain shines around the mark', cause: 'A heat-sensitive finish or a local pressure mark.', action: 'Try a blind impression on scrap. If it also shines, check the finish and support first.' },
            { issue: 'Cracks appear only after sewing', cause: 'The backing or seam moves the bend under the foil.', action: 'Mark the crease and compare the same point before and after assembly.' },
          ],
          sampleCta: 'Send a finished offcut and a made-up part, the smallest lettering, backing construction, press type and flex requirements.',
        },
    reverse_uv: cn
      ? {
          seoTitle: '逆向 UV、触感膜烫金不牢：底材选型与试样',
          meta: '烫金跨越亮面、哑面后出现缺金或剥落？分区检查 UV 光油、触感覆膜和交界线，确认是箔层脱落还是涂层一起被带走。',
          answer: '在同一印张上各做一块亮面、一块哑面和一条跨界细线。单区都能转移而跨界断金，先查表面高差和套位。若只有一个区域整片被揭起，保留剥落面，向印厂确认该区最外层的材料与固化记录。',
          substrateRows: [
            { substrate: '逆向 UV 亮面', foil: '按实际光油与机台试 PJ 或相容型号', risk: '局部排斥或冷却后起边', test: '留未上光对照，同位置检查附着' },
            { substrate: '哑砂纹区', foil: '对比覆盖与边缘清晰度', risk: '亮点断续，压重后纹理变平', test: '同版放实地和反白字' },
            { substrate: '触感覆膜', foil: '按膜面表涂另选样卷', risk: '亮圈、指印或覆膜被带起', test: '比较空压样、烫样和折盒后样品' },
          ],
          issueRows: [
            { issue: '交界处漏一条线', cause: '高差或套位使局部接触不连续', action: '把同一细线移到亮区和哑区各一次，比较缺口位置。' },
            { issue: '揭起时带着墨和光油', cause: '薄弱处可能在涂层以下', action: '用未烫印的同批印张做对照，先确认光油与印墨之间是否分离。' },
            { issue: '标志四周发亮', cause: '触感层受热或压实', action: '取同批边料比较无箔压样，记录外观开始改变的条件。' },
          ],
          sampleCta: '请附光油或覆膜名称、加工顺序、间隔时间和跨亮哑区图稿，另留一张未烫印的量产印张。',
        }
      : {
          seoTitle: 'Hot Foil on Reverse UV Varnish and Soft-Touch Film',
          meta: 'When foil lifts at a gloss-to-matte boundary, compare three proof areas. Check varnish, topcoat and register before changing grades.',
          answer: 'Proof one glossy patch, one matte patch and a fine line across the boundary on the same sheet. If both patches transfer but the line breaks, check the height change and register. If a whole patch lifts, identify the exposed layer and confirm the coating and cure record for that area.',
          substrateRows: [
            { substrate: 'Gloss UV area', foil: 'Trial PJ or a grade selected for the varnish', risk: 'Local gaps or lifted edges', test: 'Compare the same position on an unvarnished control' },
            { substrate: 'Matte textured area', foil: 'Balance coverage and edge definition', risk: 'Specks or flattened texture', test: 'Print a solid and reversed lettering together' },
            { substrate: 'Soft-touch laminate', foil: 'Qualify a roll against the film topcoat', risk: 'Halo, fingerprints or film lift', test: 'Compare blind, stamped and folded pieces' },
          ],
          issueRows: [
            { issue: 'A line breaks at the boundary', cause: 'A height change or register error interrupts contact.', action: 'Repeat the line entirely on each finish and compare the position of the gap.' },
            { issue: 'The lifted patch carries varnish and ink', cause: 'The weak interface may be below the foil.', action: 'Inspect an unstamped sheet from the same lot for separation between varnish and print.' },
            { issue: 'A glossy halo forms around the logo', cause: 'Heat or compression changes the surface texture.', action: 'Compare a blind impression on an offcut and record when the appearance first changes.' },
          ],
          sampleCta: 'Send the varnish or film name, finishing sequence, time between passes, boundary artwork and a production sheet without foil.',
        },
    special_paper: lang === 'cn'
      ? {
          seoTitle: '特种纸和粗糙纸烫金膜解决方案｜纸盒、礼盒、酒盒热烫',
          meta: '特种纸、粗糙纸、触感纸和覆膜纸烫金膜选型指南，覆盖底材适配、边缘清晰、大面积转移、附着力、温度压力打样和量产故障排查。',
          answer: '同一张特种纸上放一块实地和细反白字，另取一张转向试烫。缺口跟着纸纹走，先看纹谷覆盖；固定在机台同一侧，先看接触。若纸面覆了膜，应按最外层薄膜而不是里面的纸板选样。',
          substrateRows: [
            { substrate: '粗糙纸 / 触感纸', foil: 'PK 咖啡底或易转移热烫膜', risk: '缺金、针孔、压痕、边缘不清', test: '胶带附着、放大检查、大面积均匀度' },
            { substrate: '哑膜 / 亮膜纸盒', foil: '按覆膜类型匹配胶层的金银膜', risk: '掉金、刮花、光泽不均', test: '耐刮、耐磨、附着力和折线测试' },
            { substrate: 'UV 光油纸', foil: '适配 UV 表面的包装烫金膜', risk: '附着不足、局部不转移', test: 'UV 固化状态、胶带测试、边缘清晰度' },
          ],
          issueRows: [
            { issue: '大面积金色发花', cause: '压力不均、纸面纹理深、温度窗口不匹配', action: '提高版面平整度，分段测试温度和压力，换用更适合粗面的膜' },
            { issue: '细线断线或糊边', cause: '离型过重/过轻、版温过高或压力过大', action: '用小面积线稿测试离型，降低温度或压力并检查版材' },
            { issue: '覆膜纸掉金', cause: '膜面滑移、表面能低或胶层不匹配', action: '确认覆膜类型，增加耐刮/附着测试，必要时更换专用型号' },
          ],
          sampleCta: '寄样时请附真实纸张、覆膜/光油信息、图案面积、最小线宽和量产测试标准。',
        }
      : {
          seoTitle: 'Hot Stamping Foil for Rough and Textured Paper',
          meta: 'Gold skipping across the grain? Compare foil coverage, pinholes and fine type on textured paper, laminated cartons and UV-coated board before ordering.',
          answer: 'Proof a solid and fine reversed type on the same sheet. Rotate a second piece of stock. Gaps that follow the grain suggest a coverage problem; a gap that stays at the same press position warrants a contact check. If the sheet is laminated, match the foil to the film rather than the board underneath.',
          substrateRows: [
            { substrate: 'Rough paper / tactile paper', foil: 'PK brown back or easy-release hot foil', risk: 'Missing foil, pinholes, pressure marks, unclear edges', test: 'Tape adhesion, magnified edge check, large-area uniformity' },
            { substrate: 'Matte / gloss laminated board', foil: 'Metallic foil matched to lamination film', risk: 'Peeling, scratching, uneven gloss', test: 'Scratch, rub, adhesion and folding tests' },
            { substrate: 'UV varnished paper', foil: 'Packaging foil for UV-varnished surfaces', risk: 'Poor adhesion, partial transfer', test: 'UV curing check, tape test, edge sharpness' },
          ],
          issueRows: [
            { issue: 'Mottled large-area gold', cause: 'Uneven pressure, deep paper texture, wrong temperature window', action: 'Improve die/bed leveling, test temperature and pressure step by step, switch to rough-paper foil if needed' },
            { issue: 'Broken fine lines or blurred edges', cause: 'Release is too tight/loose, die is too hot, or pressure is too high', action: 'Run fine-line tests, lower heat or pressure, and check die condition' },
            { issue: 'Foil peeling on laminated paper', cause: 'Low surface energy, slip additive, or adhesive mismatch', action: 'Confirm lamination film type, test scratch/adhesion, and select a matched foil grade' },
          ],
          sampleCta: 'When sending samples, include real paper, lamination or varnish details, artwork area, minimum line width, and mass-production test standard.',
        },
    gift_pkg: lang === 'cn'
      ? {
          seoTitle: '酒盒礼盒烫金膜解决方案｜大面积金银烫印和高端包装',
          meta: '酒盒、礼盒、精品盒彩盒烫金膜方案，说明大面积烫金、细线 Logo、覆膜纸、特种纸、压纹纸的选型、故障和打样测试。',
          answer: '金色反光面先试金属箔，不透底的白字或实色图案可对比颜料箔。签样要看裱好的整盒：即使同一张面纸，天地盖纹向不同也会影响观感。装箱后再查四角和接触区。',
          substrateRows: [
            { substrate: '酒盒特种纸', foil: '高遮盖金银热烫膜 / PK 系列', risk: '大面积发花、纸纹导致缺金', test: '大面积实地、边缘清晰和附着测试' },
            { substrate: '礼盒覆膜纸', foil: '适配哑膜/亮膜胶层的包装膜', risk: '耐刮不足、运输摩擦掉金', test: '耐磨、耐刮、折线和胶带测试' },
            { substrate: '压纹纸 / 深纹纸', foil: '易转移、高填充热烫膜', risk: '凹纹处缺金、压痕明显', test: '纹理填充、压力印和外观一致性' },
          ],
          issueRows: [
            { issue: '酒盒大面积烫金发花', cause: '纸面不平、压力不均或胶层不适合大面积', action: '调整垫版和压力，降低速度，测试更适合大面积的型号' },
            { issue: '礼盒运输后掉金', cause: '表面耐磨不足或覆膜表面附着差', action: '增加耐磨/耐刮测试，确认覆膜类型并更换胶层' },
            { issue: 'Logo 边缘不清', cause: '温度过高、压力过大或版材精度不足', action: '降低温度压力，检查电雕版/铜版并测试细线稿' },
          ],
          sampleCta: '酒盒礼盒打样请提供纸张、覆膜、油墨、压纹信息，以及大面积实地图和细线 Logo 图。',
        }
      : {
          seoTitle: 'Hot Foil for Wine Boxes and Rigid Gift Packaging',
          meta: 'Test gold panels and fine logos on the same wrap. Compare metallic and pigment foils, folded corners and scuffing after the box is packed.',
          answer: 'For reflective gold, proof a metallic grade on the finished wrap. For an opaque white or solid color, compare a pigment foil. Wrap the board before signing off: the lid and base may reflect light differently even when cut from the same sheet. Check corners again after packing.',
          substrateRows: [
            { substrate: 'Wine box specialty paper', foil: 'High-coverage metallic hot foil / PK series', risk: 'Mottling, missing transfer from paper texture', test: 'Large solid area, edge sharpness and adhesion' },
            { substrate: 'Laminated gift box board', foil: 'Packaging foil matched to matte/gloss film', risk: 'Scratches and abrasion during shipping', test: 'Rub, scratch, folding and tape tests' },
            { substrate: 'Embossed / deep-texture paper', foil: 'Easy-release, high-filling hot foil', risk: 'Missing foil in recesses, pressure marks', test: 'Texture filling, pressure mark and appearance consistency' },
          ],
          issueRows: [
            { issue: 'Mottled foil on large wine-box areas', cause: 'Uneven surface, pressure imbalance, or adhesive not suited to large solids', action: 'Adjust make-ready and pressure, reduce speed, and test a large-area foil grade' },
            { issue: 'Foil rubs off after shipping', cause: 'Low rub resistance or poor adhesion on laminated surface', action: 'Add rub/scratch tests, confirm film type, and select a matched adhesive layer' },
            { issue: 'Unclear logo edges', cause: 'Excess heat, excess pressure, or low die precision', action: 'Lower heat/pressure, check die quality, and test fine-line artwork' },
          ],
          sampleCta: 'For gift box sampling, send paper, lamination, ink, embossing details, large solid artwork and fine logo artwork.',
        },
    bottles: lang === 'cn'
      ? {
          seoTitle: '瓶盖烫金掉字、玻璃瓶断线怎么查？附缺陷定位表',
          meta: '瓶盖固定角度缺字，先查夹具和滚烫接触；玻璃瓶细线断开，再看底涂套位。下载塑料盖缺陷定位表，记录工件、模穴和治具位置。',
          answer: '塑料盖先确认裸树脂还是喷涂面。玻璃瓶不能直接套用塑料盖的工艺：若图案先印底涂，须核对底涂图与金线位置。若同一角度反复缺字，先查滚烫接触和夹具偏心，再对比膜型。',
          substrateRows: [
            { substrate: 'ABS / PS 化妆品件', foil: 'PC 塑胶专用烫金膜', risk: '掉字、酒精擦拭失败', test: '百格、耐酒精、耐磨和耐刮' },
            { substrate: 'PP / PE 瓶盖', foil: 'PC 膜 + 必要表面处理', risk: '表面能低、附着不牢', test: '电晕/火焰/底涂后附着测试' },
            { substrate: '玻璃瓶涂层或印刷底涂', foil: '按可烫印涂层选样，不能假定可直接烫裸玻璃', risk: '细线断开或整层底涂剥离', test: '检查底涂套位、滚烫接缝与失效层' },
          ],
          issueRows: [
            { issue: '塑料件烫后掉字', cause: '表面油污、脱模剂、表面能低或膜胶层不匹配', action: '清洁/预处理底材，测试 PC 系列并确认百格标准' },
            { issue: '耐酒精测试掉金', cause: '表层失光、色层受损或涂层脱开', action: '按客户约定方法对照干擦样与接触样，先分辨失效层再选型号。' },
            { issue: '圆面图案变形', cause: '滚烫压力、夹具定位或图案展开不匹配', action: '确认夹具和滚轮硬度，按圆面展开重新打样' },
          ],
          sampleCta: '请提供瓶身与瓶盖实件、树脂或底涂资料、图案展开图、曲率及实际接触液体和验收方法。',
        }
      : {
          seoTitle: 'Hot Stamping on Caps & Glass Bottles: Defect Chart',
          meta: 'Missing foil at the same point on every cap? Download the cap defect chart to check fixture position. Compare roller contact and primer alignment on coated glass.',
          answer: 'For a cap, establish whether the foil touches molded resin or paint. Do not assume that a plastic cap grade will adhere to glass. Where a bottle carries a printed primer, compare its outline to the foil line. If the same angle fails on every part, check rolling contact and fixture alignment before changing grades.',
          substrateRows: [
            { substrate: 'ABS / PS cosmetic parts', foil: 'PC plastic hot stamping foil', risk: 'Logo peeling, alcohol-rub failure', test: 'Cross-cut, alcohol, rub and scratch tests' },
            { substrate: 'PP / PE caps', foil: 'PC foil plus surface treatment if needed', risk: 'Low surface energy and poor adhesion', test: 'Adhesion after corona, flame, or primer treatment' },
            { substrate: 'Coated or primed glass', foil: 'Match the coating; do not presume direct adhesion to glass', risk: 'Broken lines or primer lift', test: 'Check primer register, seam position and the layer that lifts' },
          ],
          issueRows: [
            { issue: 'Foil letters peel from plastic', cause: 'Oil, mold release, low surface energy, or wrong adhesive layer', action: 'Clean or pretreat the part, test PC series, and confirm cross-cut standard' },
            { issue: 'Alcohol test removes foil', cause: 'Color loss, gloss change or a coating that lifts.', action: 'Compare dry and exposed controls under the agreed protocol. Identify the failed layer before choosing a grade.' },
            { issue: 'Artwork distorts on round parts', cause: 'Roll-on pressure, fixture position, or artwork development mismatch', action: 'Confirm fixture and roller hardness, then resample with round-surface artwork' },
          ],
          sampleCta: 'Send a cap and bottle, resin or primer details, wrap artwork, curvature, expected liquid exposure and the acceptance method.',
        },
    digital_cold: cn
      ? {
          seoTitle: '数码冷烫与丝印冷烫：UV 胶、设备和样卷怎么配',
          meta: '数码冷烫和丝印冷烫如何选膜？比较 MGI、Scodix、丝印和柔印的胶图、压合与固化要求，下载试机表检查针孔、掉金和叠印。',
          answer: '数码增效先确认设备型号、聚合物和打印模式；丝印先看网版和胶图能否保住反白细节；柔印还要记录网纹辊和线速度。三条路线都要用实际面材复核转移、剥离与后道耐磨，不能只凭金银色号换膜。',
          substrateRows: [
            { substrate: '数码增效纸盒', foil: '按机型试配数码箔', risk: '胶层高度与离型不匹配', test: '核对打印模式和聚合物，实地与小字同版测试' },
            { substrate: '丝印局部 UV', foil: 'PC-Cold 试样', risk: '胶图扩张，细节粘连', test: '对照网版、胶图和剥离后的反白间隙' },
            { substrate: '卷筒标签', foil: '适配该固化路径的冷烫箔', risk: '提速或复卷后转移不稳', test: '同幅左中右取样，记录实测曝光与叠印附着' },
          ],
          issueRows: [
            { issue: '只在提速后缺金', cause: '接触、供胶或曝光随线速改变', action: '基准速度与计划速度交替复测，分别核对胶图和实测曝光' },
            { issue: '叠印掉色但金属仍在', cause: '油墨和箔面结合不佳', action: '比较叠印与未叠印样，复核油墨、光油及固化条件' },
          ],
          sampleCta: '请提供设备型号、胶或聚合物型号、印刷面材、运行速度、图稿和叠印要求。',
        }
      : {
          seoTitle: 'Digital vs Screen Cold Foil: UV Adhesive and Press Trials',
          meta: 'Match cold foil to digital, screen or flexo equipment. Test adhesive coverage, UV exposure and overprint on labels or cartons with a printable trial sheet.',
          answer: 'For digital embellishment, start with the machine model, polymer and print mode. For screen printing, check the stencil and open gaps in the adhesive image. For flexo, record the anilox and line speed. Test release and rub resistance on the finished pack before ordering by colour.',
          substrateRows: [
            { substrate: 'Digital carton', foil: 'Machine-matched digital grade', risk: 'Polymer height or release mismatch', test: 'Compare a solid and fine type using the intended print mode and polymer' },
            { substrate: 'Screen-printed spot UV', foil: 'PC-Cold trial', risk: 'Adhesive spreads into fine gaps', test: 'Compare reverse lines in the stencil, adhesive image and finished transfer' },
            { substrate: 'Roll label', foil: 'Cold foil qualified for the cure path', risk: 'Transfer changes at speed or after rewind', test: 'Retain three lanes, measured exposure and overprint adhesion results' },
          ],
          issueRows: [
            { issue: 'Voids at higher speed', cause: 'Contact, adhesive delivery or exposure changes', action: 'Alternate the reference and target speeds. Compare the adhesive image and measured exposure separately.' },
            { issue: 'Ink rubs off, metal remains', cause: 'Ink adhesion to the foil topcoat', action: 'Retain overprinted and bare patches. Review the ink, varnish and cure conditions.' },
          ],
          sampleCta: 'Send the press model, adhesive or polymer code, face stock, speed, artwork and any overprint requirements.',
        },
    plastic_surface: lang === 'cn'
      ? {
          seoTitle: '塑料件烫金不牢怎么办？PP、ABS、PVC 附着力排查',
          meta: '塑料表面烫金膜选型和故障排查，覆盖 PP、PVC、PET、ABS、亚克力、耐酒精、耐刮、表面处理和样品测试。',
          answer: '瓶盖只有一侧缺字，先查治具与局部接触；整片冷却后才起翘，再对比型号和实际表面，包括喷漆、底涂。装配前留一份样品，区分初始附着问题和旋盖线上的磨损。',
          substrateRows: [
            { substrate: 'ABS / PS / 亚克力', foil: 'PC 塑胶热烫膜', risk: '耐酒精和刮擦不达标', test: '百格、酒精擦拭、耐刮、耐磨' },
            { substrate: 'PP / PE', foil: 'PC 膜 + 表面处理', risk: '附着弱、边缘翘起', test: '表面能、底涂/火焰/电晕后附着' },
            { substrate: 'PVC / PET', foil: '按耐温和柔韧性匹配', risk: '热变形、开裂或转移不全', test: '温度窗口、转移完整度、弯折测试' },
          ],
          issueRows: [
            { issue: '烫印不上或转移不全', cause: '温度不足、压力不足或塑料表面能低', action: '先核对接触与表面处理，再逐项试版温或压力' },
            { issue: '边缘翘起', cause: '胶层不匹配或冷却后收缩', action: '保持冷却时间一致，用同批实件对比两种型号' },
            { issue: '表面烫伤或变形', cause: '温度过高、停留时间太长或塑料耐热低', action: '降低温度和停留时间，改用更适合低温转移的型号' },
          ],
          sampleCta: '请提供塑料材质、表面处理、部件照片、图案文件、机器类型和耐性验收标准。',
        }
      : {
          seoTitle: 'Hot Stamping on Plastic: Fix Peeling on PP, ABS and PVC',
          meta: 'Foil lifting on plastic caps? Check part support, surface treatment and foil grade. Compare adhesion, rub and alcohol wipe tests on real moulded parts.',
          answer: 'If only one edge of a cap is missing, check the fixture and local contact first. If the whole image lifts after cooling, compare the foil grade and actual surface, including paint or primer. Keep a sample before assembly to separate initial adhesion from wear on the capping line.',
          substrateRows: [
            { substrate: 'ABS / PS / acrylic', foil: 'PC plastic hot stamping foil', risk: 'Alcohol and scratch resistance failure', test: 'Cross-cut, alcohol wipe, scratch and rub tests' },
            { substrate: 'PP / PE', foil: 'PC foil plus surface treatment', risk: 'Weak adhesion and edge lifting', test: 'Surface energy and adhesion after primer/flame/corona treatment' },
            { substrate: 'PVC / PET', foil: 'Grade matched to heat and flexibility', risk: 'Heat deformation, cracking or incomplete transfer', test: 'Temperature window, transfer completeness and bending test' },
          ],
          issueRows: [
            { issue: 'Incomplete transfer on plastic', cause: 'Low temperature, low pressure, or low surface energy', action: 'Check contact and treatment before varying one press setting at a time' },
            { issue: 'Edge lifting', cause: 'Adhesive mismatch or shrinkage after cooling', action: 'Compare two grades on the same parts after an equal cooling interval' },
            { issue: 'Surface burns or deforms', cause: 'Excess heat, long dwell time, or low heat tolerance', action: 'Lower heat and dwell time or choose a lower-temperature transfer grade' },
          ],
          sampleCta: 'Send plastic material, surface treatment, part photos, artwork file, machine type, and durability acceptance standard.',
        },
  };
  const profile = solutionProfiles[key];
  const solutionKeywords = [
    solution.title,
    isCold ? 'UV cold foil transfer' : `${solution.title} hot stamping foil`,
    isCold ? 'screen printing cold foil' : 'hot stamping foil solution',
    'packaging foil supplier',
    'PINTE',
    'Dongguan China',
    ...solution.features,
  ];
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: detail.heading,
    description: profile.meta,
    image: solution.img,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://www.pintecl.com' + canonicalUrl + '/',
      inLanguage: cn ? 'zh-CN' : 'en',
      relatedLink: [detail.test, 'guides/' + guide, 'products/foils', 'quote']
        .map(path => 'https://www.pintecl.com/' + lang + '/' + path + '/'),
    },
    serviceType: isCold ? 'Digital and screen cold foil transfer' : 'Hot stamping foil application solution',
    subjectOf: { '@type': 'DigitalDocument', name: trialTitle, inLanguage: cn ? 'zh-CN' : 'en', url: `https://www.pintecl.com${worksheet}`, encodingFormat: 'application/pdf' },
    provider: {
      '@type': 'Organization',
      name: 'PINTE 品特',
      url: 'https://www.pintecl.com',
      logo: 'https://www.pintecl.com/logo.svg',
    },
    areaServed: [
      'China',
      'Vietnam',
      'Thailand',
      'Malaysia',
      'Indonesia',
      'Singapore',
      'Europe',
      'North America',
    ],
    url: `https://www.pintecl.com${canonicalUrl}/`,
  };

  return (
    <>
    <SEOMeta
      title={`${profile.seoTitle} | PINTE`}
      description={profile.meta}
      keywords={solutionKeywords}
      image={solution.img}
      url={canonicalUrl}
      locale={lang === 'cn' ? 'zh_CN' : 'en_US'}
      canonicalUrl={canonicalUrl}
    />
    <script type="application/ld+json">
      {JSON.stringify(serviceSchema)}
    </script>
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 animate-in fade-in duration-500">
       <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-100">
         <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
            <Link to={`/${lang}/#solutions`}
             className="flex items-center gap-2 text-neutral-600 hover:text-pinte-blue font-medium transition-colors"
            >
              <ArrowLeft size={20} />
              <span>{ui.solutions.backButton}</span>
            </Link>
            <div className="flex items-center gap-2">
                <PinteLogo originalColors className="h-8 w-auto" />
                <span className="font-bold">{solution.title}</span>
            </div>
            <div className="w-20"></div> 
         </div>
       </div>

       <div className="max-w-[1400px] mx-auto px-6 py-12">
           <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
               <div className="lg:w-1/3 shrink-0">
                   <div className="sticky top-28 space-y-8">
                       <div>
                           <p className="text-pinte-blue text-sm font-bold tracking-widest uppercase mb-2">{cn ? '工艺要点' : 'Process checks'}</p>
                           <h1 className="text-4xl font-display font-bold text-blue-600 leading-tight">
                               {detail.heading}
                           </h1>
                       </div>
                       <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm">
                           <ul className="space-y-6">
                               {profile.substrateRows.map(row => `${row.substrate}: ${row.test}`).map((feature, idx) => (
                                   <li key={idx} className="flex items-center gap-4 group">
                                       <div className="w-6 h-6 rounded-full border-2 border-neutral-200 flex items-center justify-center text-transparent group-hover:border-pinte-blue group-hover:bg-pinte-blue group-hover:text-white transition-all">
                                           <CheckCircle2 size={14} />
                                       </div>
                                       <span className="font-medium text-lg text-neutral-700 group-hover:text-neutral-900 transition-colors">
                                           {feature}
                                       </span>
                                   </li>
                               ))}
                           </ul>
                       </div>
                       <div className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm relative overflow-hidden group">
                           <p className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                               <Layers size={18} className="text-pinte-blue"/>
                               <span>{cn ? '样卷与色卡' : 'Foil samples'}</span>
                           </p>
                           <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                               <img {...photoProps(series.rollImg, '(min-width: 1024px) 36vw, 100vw')} alt={`${solution.title} ${cn ? '样卷' : 'foil sample'}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                           </div>
                           <div className="mt-4 text-sm text-neutral-500">
                               <p>{cn ? '以实物签样确认颜色与光泽。' : 'Approve colour and gloss against a physical sample.'}</p>
                               <p className="text-xs opacity-70 mt-1">
                                 <Link to={`/${lang}/products/foils/`}>{cn ? '查看电子色卡' : 'View the colour chart'}</Link>
                               </p>
                           </div>
                       </div>
                   </div>
               </div>

               <div className="lg:w-2/3">
                    <div className="space-y-12">
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-neutral-200 group">
                            <img {...photoProps(solution.img, '(min-width: 1024px) 50vw, 100vw')} alt={solution.title} className="w-full h-[500px] lg:h-[700px] object-cover"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                            <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white">
                                <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 leading-tight">{solution.title}</h2>
                                <p className="text-white/80 text-lg max-w-xl leading-relaxed">
                                    {solution.description}
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-8 rounded-3xl border border-neutral-100">
                                <h3 className="font-bold text-xl mb-4">{ui.solutions.appAdvantage}</h3>
                                <p className="text-neutral-600 leading-relaxed mb-4">
                                    {detail.tip}
                                </p>
                                {solution.features && (
                                    <ul className="space-y-2">
                                        {solution.features.map((f, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-neutral-600 font-medium">
                                                <CheckCircle2 size={16} className="text-pinte-blue"/> {f}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <div className="bg-pinte-blue text-white p-8 rounded-3xl flex flex-col justify-center items-center text-center">
                                <h3 className="font-bold text-xl mb-2">{trialTitle}</h3>
                                <p className="text-white/80 text-sm mb-6">{isCap
                                  ? (cn ? '用两张钟点图对照工件、模穴和治具位置。' : 'Map a gap against the cap and fixture, then compare cavities.')
                                  : (cn ? '记录基准样、单项调整和复测结果。' : 'Record a baseline, one change and the repeat trial.')}</p>
                                <a 
                                  href={worksheet}
                                  download
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="bg-white text-pinte-blue px-6 py-2.5 rounded-full font-bold hover:bg-neutral-100 transition-colors inline-block"
                                >
                                    {cn ? '下载 PDF' : 'Download PDF'}
                                </a>
                            </div>
                        </div>
                        <section className="bg-white p-8 rounded-3xl border border-neutral-100">
                            <p className="text-sm font-bold tracking-widest uppercase text-pinte-blue mb-3">
                                <Link to={`/${lang}/guides/${guide}/`}>
                                  {cn ? (isCold ? '冷烫故障排查' : '热烫故障排查') : (isCold ? 'Cold foil troubleshooting' : 'Hot stamping troubleshooting')}
                                </Link>
                            </p>
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-950 mb-4">
                                <Link to={`/${lang}/${detail.test}/`} className="hover:underline">{detail.label}</Link>
                            </h2>
                            <p className="text-neutral-700 leading-relaxed text-lg">
                                {profile.answer}{' '}
                                {category in content.PRODUCT_DATA && (
                                  <Link className="text-pinte-blue underline" to={`/${lang}/products/category/${category}/`}>
                                    {content.PRODUCT_DATA[category as keyof typeof content.PRODUCT_DATA].name}
                                  </Link>
                                )}
                                {solution.id === 'reverse_uv' && (
                                  <Link className="text-pinte-blue underline" to={`/${lang}/products/`}>
                                    {cn ? '按覆膜和光油核对产品系列' : 'Compare foil options by finish'}
                                  </Link>
                                )}
                            </p>
                        </section>

                        <section className="bg-white p-8 rounded-3xl border border-neutral-100">
                            <h2 className="text-2xl font-bold text-neutral-950 mb-5">
                                {lang === 'cn' ? '底材适配与测试重点' : 'Substrate Fit and Testing Focus'}
                            </h2>
                            <div className="overflow-x-auto">
                                <table className="min-w-[760px] w-full text-sm text-left">
                                    <thead>
                                        <tr className="border-b border-neutral-200 text-neutral-500">
                                            <th className="py-3 pr-4">{lang === 'cn' ? '底材' : 'Substrate'}</th>
                                            <th className="py-3 pr-4">{lang === 'cn' ? '建议膜型' : 'Recommended Foil'}</th>
                                            <th className="py-3 pr-4">{lang === 'cn' ? '主要风险' : 'Main Risk'}</th>
                                            <th className="py-3">{lang === 'cn' ? '测试重点' : 'Testing Focus'}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {profile.substrateRows.map((row) => (
                                            <tr key={`${row.substrate}-${row.foil}`} className="border-b border-neutral-100 align-top">
                                                <td className="py-4 pr-4 font-semibold text-neutral-900">{row.substrate}</td>
                                                <td className="py-4 pr-4 text-neutral-700">{row.foil}</td>
                                                <td className="py-4 pr-4 text-neutral-600">{row.risk}</td>
                                                <td className="py-4 text-neutral-700">{row.test}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section className="bg-white p-8 rounded-3xl border border-neutral-100">
                            <h2 className="text-2xl font-bold text-neutral-950 mb-5">
                                {lang === 'cn' ? '常见失败原因和处理方向' : 'Troubleshooting by symptom'}
                            </h2>
                            <div className="grid gap-4">
                                {profile.issueRows.map((row) => (
                                    <div key={row.issue} className="rounded-2xl bg-neutral-50 p-5">
                                        <h3 className="font-bold text-neutral-950 mb-2">{row.issue}</h3>
                                        <p className="text-sm text-neutral-600 leading-relaxed">
                                            <strong>{lang === 'cn' ? '可能原因：' : 'Likely cause: '}</strong>{row.cause}
                                        </p>
                                        <p className="text-sm text-neutral-700 leading-relaxed mt-2">
                                            <strong>{lang === 'cn' ? '处理方向：' : 'Next check: '}</strong>{row.action}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="bg-pinte-blue text-white p-8 rounded-3xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                            <div>
                                <h2 className="text-2xl font-bold mb-3">{lang === 'cn' ? '打样前请提供这些资料' : 'Send These Details Before Sampling'}</h2>
                                <p className="text-white/85 leading-relaxed max-w-2xl">{profile.sampleCta}</p>
                            </div>
                            <Link
                              data-quote-click
                              to={`/${lang}/quote/`}
                              className="shrink-0 rounded-full bg-white px-6 py-3 font-bold text-pinte-blue hover:bg-neutral-100 transition-colors"
                            >
                                {lang === 'cn' ? '提交样品需求' : 'Request Sample Support'}
                            </Link>
                        </section>
                    </div>
               </div>
           </div>
       </div>
    </div>
    </>
  );
};

export default SolutionDetail;
