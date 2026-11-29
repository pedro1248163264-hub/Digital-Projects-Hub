// Miniaturas SVG geradas no servidor (port do Thumbnail.tsx)
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const bar = (x, y, w, h = 6, o = 0.12, c = '#fff', r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" opacity="${o}"/>`
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
const chrome = (bg, accent, inner) =>
  `<rect width="320" height="200" fill="${bg}"/><rect width="320" height="18" fill="#000" opacity=".25"/>` +
  [10, 20, 30].map((x) => `<circle cx="${x}" cy="9" r="2.5" fill="#fff" opacity=".25"/>`).join('') +
  `<rect x="110" y="4" width="100" height="10" rx="5" fill="#fff" opacity=".08"/><circle cx="300" cy="9" r="3" fill="${accent}"/>${inner}`

const scenes = {
  nexus: (u) => chrome('#14122b', '#8b7cff', `
    <defs><linearGradient id="gn${u}" x1="0" x2="1"><stop stop-color="#8b7cff"/><stop offset="1" stop-color="#5b8cff"/></linearGradient></defs>
    <rect x="0" y="18" width="54" height="182" fill="#000" opacity=".2"/>
    <rect x="10" y="30" width="14" height="14" rx="4" fill="url(#gn${u})"/>
    ${[56, 70, 84, 98].map((y, i) => bar(10, y, i === 0 ? 34 : 28, 6, i === 0 ? 0.35 : 0.12)).join('')}
    ${bar(70, 34, 110, 11, 0.85, '#fff', 4)}${bar(70, 52, 150, 5, 0.25)}
    ${times(3, (i) => `<rect x="${70 + i * 82}" y="76" width="74" height="110" rx="8" fill="#fff" opacity=".05"/>${bar(78 + i * 82, 86, 30, 6, 0.4)}${times(i === 1 ? 2 : 3, (j) => `<rect x="${78 + i * 82}" y="${102 + j * 28}" width="58" height="22" rx="5" fill="#fff" opacity=".09"/><rect x="${84 + i * 82}" y="${109 + j * 28}" width="${30 - j * 4}" height="4" rx="2" fill="${j === 0 ? '#8b7cff' : '#fff'}" opacity="${j === 0 ? 0.9 : 0.3}"/>`)}`)}`),

  finance: (u) => chrome('#0a1f1b', '#34d399', `
    <defs><linearGradient id="gf${u}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#34d399" stop-opacity=".4"/><stop offset="1" stop-color="#34d399" stop-opacity="0"/></linearGradient></defs>
    ${bar(22, 34, 50, 6, 0.35)}
    <text x="22" y="66" fill="#fff" font-size="26" font-weight="600" font-family="Inter">$48,290</text>
    <rect x="22" y="74" width="44" height="12" rx="6" fill="#34d399" opacity=".2"/>${bar(30, 78, 28, 4, 0.9, '#34d399')}
    <path d="M22 160 C60 150 70 120 105 128 S150 150 185 112 S240 100 270 84 L270 178 L22 178Z" fill="url(#gf${u})"/>
    <path d="M22 160 C60 150 70 120 105 128 S150 150 185 112 S240 100 270 84" stroke="#34d399" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="248" cy="52" r="26" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="9"/>
    <circle cx="248" cy="52" r="26" fill="none" stroke="#34d399" stroke-width="9" stroke-dasharray="100 164" transform="rotate(-90 248 52)" stroke-linecap="round"/>
    <circle cx="248" cy="52" r="26" fill="none" stroke="#6ee7f9" stroke-width="9" stroke-dasharray="30 164" stroke-dashoffset="-108" transform="rotate(-90 248 52)" stroke-linecap="round"/>
    ${times(3, (i) => bar(282, 140 + i * 14, 24))}`),

  focus: (u) => chrome('#241505', '#fb923c', `
    <defs><radialGradient id="gfo${u}"><stop stop-color="#fb923c" stop-opacity=".25"/><stop offset="1" stop-color="#fb923c" stop-opacity="0"/></radialGradient></defs>
    <circle cx="160" cy="112" r="90" fill="url(#gfo${u})"/>
    <circle cx="160" cy="108" r="58" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="8"/>
    <circle cx="160" cy="108" r="58" fill="none" stroke="#fb923c" stroke-width="8" stroke-linecap="round" stroke-dasharray="250 365" transform="rotate(-90 160 108)"/>
    <text x="160" y="118" text-anchor="middle" fill="#fff" font-size="34" font-weight="300" font-family="Inter" letter-spacing="-1">24:18</text>
    ${bar(134, 132, 52, 6, 0.25)}
    ${times(7, (i) => `<rect x="${112 + i * 14}" y="178" width="8" height="8" rx="2" fill="#fb923c" opacity="${i < 5 ? 0.9 : 0.2}"/>`)}
    ${bar(20, 34, 44, 6, 0.3)}${bar(256, 34, 44, 6, 0.15)}`),

  studio: () => chrome('#2a0f1f', '#f472b6', `
    <rect x="12" y="60" width="22" height="100" rx="8" fill="#fff" opacity=".07"/>
    ${[72, 92, 112, 132].map((y, i) => `<circle cx="23" cy="${y}" r="4" fill="#fff" opacity="${i === 1 ? 0.9 : 0.3}"/>`).join('')}
    <rect x="48" y="32" width="170" height="150" rx="10" fill="#fff" opacity=".05"/>
    <circle cx="105" cy="95" r="34" fill="#f472b6"/>
    <rect x="125" y="80" width="70" height="70" rx="14" fill="#fda4af" opacity=".85" transform="rotate(12 160 115)"/>
    <path d="M70 160 L110 122 L150 160Z" fill="#c084fc" opacity=".9"/>
    <rect x="232" y="32" width="76" height="46" rx="8" fill="#f472b6" opacity=".35"/>
    <rect x="232" y="86" width="76" height="46" rx="8" fill="#fff" opacity=".08"/>
    <rect x="232" y="140" width="76" height="42" rx="8" fill="#c084fc" opacity=".35"/>`),

  insight: () => chrome('#06172a', '#22d3ee', `
    ${bar(22, 34, 70, 9, 0.7)}
    ${times(3, (i) => `<rect x="${22 + i * 62}" y="54" width="54" height="30" rx="7" fill="#fff" opacity=".06"/>`)}
    ${times(3, (i) => bar(30 + i * 62, 62, 26, 8, 0.9, ['#22d3ee', '#60a5fa', '#a78bfa'][i]))}
    ${[40, 70, 52, 96, 78, 110, 64, 88].map((h, i) => `<rect x="${24 + i * 17}" y="${178 - h}" width="11" height="${h}" rx="3" fill="${i % 3 === 0 ? '#22d3ee' : '#60a5fa'}" opacity="${0.35 + (h / 110) * 0.65}"/>`).join('')}
    <rect x="170" y="94" width="138" height="88" rx="8" fill="#fff" opacity=".04"/>
    ${[[186, 150], [200, 128], [214, 140], [230, 112], [244, 120], [258, 104], [272, 118], [290, 100], [222, 160], [268, 148]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="${i % 2 ? '#a78bfa' : '#22d3ee'}" opacity=".85"/>`).join('')}
    <path d="M176 156 L300 98" stroke="#fff" stroke-opacity=".25" stroke-dasharray="3 3"/>
    <circle cx="270" cy="68" r="16" fill="none" stroke="#22d3ee" stroke-width="6" stroke-dasharray="60 100" transform="rotate(-90 270 68)"/>`),

  linkbase: () => chrome('#10162e', '#818cf8', `
    <rect x="22" y="32" width="276" height="20" rx="10" fill="#fff" opacity=".07"/>
    <circle cx="35" cy="42" r="4" fill="#fff" opacity=".35"/>
    ${times(8, (i) => {
      const x = 22 + (i % 4) * 70, y = 66 + Math.floor(i / 4) * 60
      const cols = ['#818cf8', '#2dd4bf', '#f472b6', '#fbbf24']
      return `<rect x="${x}" y="${y}" width="62" height="52" rx="9" fill="#fff" opacity=".06"/><rect x="${x + 8}" y="${y + 8}" width="16" height="16" rx="5" fill="${cols[(i * 3) % 4]}" opacity=".9"/>${bar(x + 8, y + 32, 40, 6, 0.4)}${bar(x + 8, y + 41, 26, 4, 0.15)}`
    })}
    ${bar(22, 188, 80, 4, 0.15)}`),

  task: () => chrome('#0a1a2e', '#38bdf8', `
    ${bar(26, 34, 80, 10, 0.8)}${bar(26, 52, 110, 5, 0.25)}
    ${times(5, (i) => `<rect x="26" y="${72 + i * 22}" width="268" height="18" rx="6" fill="#fff" opacity="${i === 1 ? 0.1 : 0.05}"/>
      <rect x="34" y="${76 + i * 22}" width="10" height="10" rx="3" fill="${i < 2 ? '#38bdf8' : 'none'}" stroke="#38bdf8" stroke-opacity="${i < 2 ? 0 : 0.6}"/>
      ${bar(54, 79 + i * 22, [120, 90, 140, 100, 70][i], 6, i < 2 ? 0.2 : 0.5)}
      <rect x="258" y="${77 + i * 22}" width="28" height="8" rx="4" fill="${['#38bdf8', '#a78bfa', '#fbbf24', '#34d399', '#f472b6'][i]}" opacity=".35"/>`)}`),

  market: () => chrome('#1c0d10', '#f87171', `
    <text x="22" y="48" fill="#fff" font-size="14" font-weight="600" font-family="Inter">MKT 4,812.30</text>
    <rect x="130" y="35" width="38" height="14" rx="7" fill="#4ade80" opacity=".2"/>${bar(138, 40, 22, 4, 0.9, '#4ade80')}
    ${times(16, (i) => {
      const up = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1][i]
      const base = 130 - i * 3 + [0, 8, -6, 10, -4, 12, -8, 6, -10, 8, -12, 4, 10, -6, 2, -8][i]
      const c = up ? '#4ade80' : '#f87171'
      return `<line x1="${26 + i * 17}" x2="${26 + i * 17}" y1="${base - 22}" y2="${base + 28}" stroke="${c}" stroke-width="1.5" opacity=".6"/><rect x="${22 + i * 17}" y="${base - 8}" width="8" height="${26 + (i % 4) * 4}" rx="1.5" fill="${c}"/>`
    })}
    ${times(8, (i) => `<rect x="${22 + i * 34}" y="${172 - (i % 3) * 4}" width="24" height="${10 + (i % 3) * 4}" rx="2" fill="#fff" opacity=".1"/>`)}
    <rect x="290" y="30" width="20" height="150" fill="#fff" opacity=".04"/>`),

  play: () => chrome('#150b24', '#e879f9', `
    <circle cx="90" cy="100" r="44" fill="#e879f9" opacity=".85"/>
    <circle cx="130" cy="120" r="44" fill="#a3e635" opacity=".7" style="mix-blend-mode:screen"/>
    <rect x="170" y="48" width="56" height="56" rx="10" fill="#22d3ee" opacity=".75" transform="rotate(18 198 76)"/>
    <path d="M230 170 L262 112 L294 170Z" fill="#fbbf24" opacity=".85"/>
    <path d="M22 176 Q60 150 100 176 T180 176" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>
    <rect x="196" y="140" width="84" height="40" rx="8" fill="#000" opacity=".4"/>
    ${bar(204, 148, 40, 6, 0.9, '#a3e635')}${bar(204, 160, 60, 6, 0.3)}${bar(204, 170, 30, 6, 0.2)}`),
}

function thumbSvg(theme, name, uid, src) {
  if (src) return `<img src="${esc(src)}" alt="${esc(name)}" class="h-full w-full object-cover" onerror="this.style.display='none'">`
  const scene = scenes[theme]
  const inner = scene
    ? scene(uid)
    : chrome('#171a21', '#8b7cff', `<text x="160" y="116" text-anchor="middle" fill="#fff" fill-opacity=".8" font-size="40" font-weight="600" font-family="Inter">${esc(name.slice(0, 2).toUpperCase())}</text>${bar(110, 134, 100, 6, 0.15)}`)
  return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="h-full w-full" role="img" aria-label="${esc(name)} preview">${inner}</svg>`
}

module.exports = { thumbSvg }
