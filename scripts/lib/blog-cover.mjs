const palettes = [
  { key: 'cold', match: /cold|冷烫|uv|digital|数码|silk|screen|丝印/i, bg: '#07111f', accent: '#2dd4bf', foil: '#b7f7ff' },
  { key: 'hot', match: /hot|烫金|stamping|电化铝|foil/i, bg: '#19130a', accent: '#f59e0b', foil: '#fff0a3' },
  { key: 'abrasion', match: /rub|abrasion|resistant|耐磨|不掉金|耐刮/i, bg: '#111827', accent: '#60a5fa', foil: '#dbeafe' },
  { key: 'label', match: /label|标签|sticker|barcode|qr/i, bg: '#101322', accent: '#a78bfa', foil: '#ede9fe' },
  { key: 'cosmetic', match: /cosmetic|beauty|perfume|skincare|makeup|化妆品|香水|美妆|护肤|彩妆/i, bg: '#181018', accent: '#f472b6', foil: '#ffe4f1' },
  { key: 'packaging', match: /box|carton|gift|wine|packaging|盒|包装|礼盒|酒/i, bg: '#102018', accent: '#34d399', foil: '#dcfce7' },
];

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapText(text, limit, maxLines) {
  // The stock cover uses fixed coordinates; wrap English on word boundaries.
  const lines = [];
  let line = '';
  let weight = 0;
  for (const token of text.match(/[A-Za-z0-9]+|[^A-Za-z0-9]/gu) || []) {
    const w = Array.from(token).reduce((n, char) =>
      n + (/[\u3400-\u9fff\uff00-\uffef]/.test(char) ? 1.85 : /[A-Z]/.test(char) ? 1.18 : 1), 0);
    if (weight + w > limit && line.trim()) {
      lines.push(line.trim());
      if (lines.length === maxLines) {
        lines[maxLines - 1] += '…';
        return lines;
      }
      line = '';
      weight = 0;
    }
    line += token;
    weight += w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

export function renderBlogCover({ title, summary, category, keyword, lang }) {
  const subject = [title, summary, category].join(' ');
  const palette = palettes.find(p => p.match.test(subject)) || palettes[1];
  const titleLines = wrapText(title, 26, 3);
  const summaryLines = wrapText(summary, 46, 4);

  const titleSvg = titleLines
    .map((line, index) => `<text x="72" y="${184 + index * 52}" font-family="Arial, 'Noto Sans SC', 'Microsoft YaHei', sans-serif" font-size="43" font-weight="800" fill="#ffffff">${escapeXml(line)}</text>`)
    .join('');
  const summarySvg = summaryLines
    .map((line, index) => `<text x="74" y="${392 + index * 33}" font-family="Arial, 'Noto Sans SC', 'Microsoft YaHei', sans-serif" font-size="24" font-weight="500" fill="#e5e7eb">${escapeXml(line)}</text>`)
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title desc">
  <title id="title">${escapeXml(title)}</title>
  <desc id="desc">${escapeXml(summary)}</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.bg}"/>
      <stop offset="0.58" stop-color="#111827"/>
      <stop offset="1" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="foil" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${palette.foil}" stop-opacity="0.1"/>
      <stop offset="0.3" stop-color="${palette.foil}" stop-opacity="0.92"/>
      <stop offset="0.52" stop-color="#ffffff" stop-opacity="0.98"/>
      <stop offset="0.72" stop-color="${palette.accent}" stop-opacity="0.82"/>
      <stop offset="1" stop-color="${palette.foil}" stop-opacity="0.16"/>
    </linearGradient>
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#000000" flood-opacity="0.28"/>
    </filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <path d="M-80 520 C160 430 280 548 480 466 C700 375 780 220 1040 265 C1180 290 1260 180 1320 122 L1320 690 L-80 690 Z" fill="url(#foil)" opacity="0.72"/>
  <path d="M760 70 C920 118 965 250 1136 218" fill="none" stroke="${palette.accent}" stroke-width="2" opacity="0.42"/>
  <path d="M815 118 C950 150 1005 320 1160 304" fill="none" stroke="${palette.foil}" stroke-width="8" opacity="0.16"/>
  <g opacity="0.12">
    <circle cx="1010" cy="110" r="112" fill="${palette.accent}"/>
    <circle cx="1100" cy="500" r="168" fill="${palette.foil}"/>
    <circle cx="170" cy="530" r="120" fill="${palette.accent}"/>
  </g>

  <rect x="52" y="48" width="1096" height="534" rx="28" fill="#ffffff" opacity="0.055" stroke="#ffffff" stroke-opacity="0.16"/>
  <g filter="url(#softShadow)">
    <rect x="72" y="78" width="196" height="42" rx="21" fill="${palette.accent}" opacity="0.92"/>
    <text x="170" y="106" text-anchor="middle" font-family="Arial, 'Noto Sans SC', sans-serif" font-size="17" font-weight="700" fill="#04111f">${escapeXml(category)}</text>
  </g>
  <text x="1004" y="106" text-anchor="end" font-family="Arial, 'Noto Sans SC', sans-serif" font-size="23" font-weight="800" fill="#ffffff">PINTE</text>
  ${titleSvg}
  <line x1="72" y1="336" x2="416" y2="336" stroke="${palette.accent}" stroke-width="5" stroke-linecap="round"/>
  ${summarySvg}
  <text x="74" y="548" font-family="Arial, 'Noto Sans SC', sans-serif" font-size="18" font-weight="700" fill="${palette.foil}">${escapeXml(keyword)}</text>
  <text x="1128" y="548" text-anchor="end" font-family="Arial, 'Noto Sans SC', sans-serif" font-size="18" font-weight="600" fill="#cbd5e1">${lang === 'cn' ? '品特烫印技术' : 'Hot Stamping Foil Knowledge'}</text>
</svg>
`;
}
