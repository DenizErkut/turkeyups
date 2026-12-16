// Yer tutucu vektör çizimler (gerçek ürün fotoğrafları gelene kadar). OGS görselleri kullanılmaz.

export function sprite() {
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="g-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dce1d9"/><stop offset=".16" stop-color="#a9b1a5"/><stop offset=".35" stop-color="#edf0e8"/><stop offset=".78" stop-color="#a4ada2"/><stop offset="1" stop-color="#dbe0d6"/></linearGradient>
<linearGradient id="g-metal-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1ea"/><stop offset="1" stop-color="#b6beb2"/></linearGradient>
<linearGradient id="g-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10253b"/><stop offset="1" stop-color="#08182a"/></linearGradient>
<linearGradient id="g-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#939c92"/><stop offset="1" stop-color="#68736a"/></linearGradient>
</defs></svg>`;
}

export function logoSvg() {
  return `<svg class="logo" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#c8102e"/><path d="M23.5 5 11 22.5h8L16.5 35 29 17.5h-8z" fill="#fff"/></svg>`;
}

export function icon(name) {
  if (name === 'check') return '<svg class="ic" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  if (name === 'wa') return '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24s8.24 3.7 8.24 8.24-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18s-.22-.17-.47-.29z"/></svg>';
  return '';
}

const LED = '<circle cx="{x}" cy="{y}" r="3" fill="#43d17a"/>';
const led = (x, y) => LED.replace('{x}', x).replace('{y}', y);
const vents = (x, y0, w, n, gap = 9) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y0 + i * gap}h${w}"/>`).join('');

const SHAPES = {
  tower: `<ellipse cx="120" cy="190" rx="70" ry="6" fill="#000" opacity=".18"/>
<rect x="76" y="14" width="96" height="172" rx="6" fill="url(#g-metal)"/><path d="M172 18l12 6v160l-12 2z" fill="url(#g-side)"/>
${led(160, 25)}
<rect x="86" y="36" width="76" height="52" rx="3" fill="url(#g-screen)" stroke="#586057" stroke-width="3"/>
<path d="M92 66q8-18 16 0t16 0t16 0t16 0" fill="none" stroke="#7fd3ff" stroke-width="2"/><path d="M92 80h64" stroke="#25445f"/>
<g stroke="#7c867b" stroke-width="1.5" opacity=".8">${vents(88, 104, 72, 8)}</g>
<rect x="68" y="184" width="112" height="6" rx="2" fill="#707a70"/>`,
  small: `<ellipse cx="120" cy="170" rx="70" ry="6" fill="#000" opacity=".18"/>
<rect x="56" y="74" width="128" height="92" rx="6" fill="url(#g-metal)"/><path d="M184 78l12 6v80l-12 2z" fill="url(#g-side)"/>
<rect x="68" y="86" width="52" height="28" rx="3" fill="url(#g-screen)" stroke="#586057" stroke-width="2.5"/><path d="M72 102q5-10 10 0t10 0t10 0t10 0" fill="none" stroke="#7fd3ff" stroke-width="1.6"/>
${led(150, 92)}${led(162, 92)}<g stroke="#7c867b" stroke-width="1.5" opacity=".8">${vents(70, 126, 100, 4, 8)}</g>`,
  rack: `<ellipse cx="120" cy="178" rx="96" ry="6" fill="#000" opacity=".18"/>
${[0, 1, 2].map((i) => `<rect x="22" y="${34 + i * 46}" width="196" height="38" rx="3" fill="url(#g-metal-v)" stroke="#8d968a"/><rect x="34" y="${42 + i * 46}" width="52" height="22" rx="2" fill="url(#g-screen)" stroke="#586057" stroke-width="2"/><path d="M38 ${53 + i * 46}q4-8 8 0t8 0t8 0t8 0" fill="none" stroke="#7fd3ff" stroke-width="1.4"/>${led(196, 48 + i * 46)}<g stroke="#8d968a" stroke-width="1.5">${vents(104, 44 + i * 46, 74, 3, 7)}</g><circle cx="30" cy="${53 + i * 46}" r="2" fill="#6d776c"/><circle cx="210" cy="${53 + i * 46}" r="2" fill="#6d776c"/>`).join('')}`,
  modular: `<ellipse cx="120" cy="190" rx="72" ry="6" fill="#000" opacity=".18"/>
<rect x="64" y="10" width="112" height="176" rx="5" fill="url(#g-metal)"/><path d="M176 14l12 6v164l-12 2z" fill="url(#g-side)"/>
<rect x="74" y="18" width="92" height="30" rx="3" fill="url(#g-screen)" stroke="#586057" stroke-width="2.5"/><path d="M80 36q6-10 12 0t12 0t12 0t12 0t12 0" fill="none" stroke="#7fd3ff" stroke-width="1.6"/>
${Array.from({ length: 6 }, (_, i) => `<rect x="74" y="${56 + i * 21}" width="92" height="16" rx="2" fill="url(#g-metal-v)" stroke="#8d968a"/>${led(156, 64 + i * 21)}<g stroke="#8d968a" stroke-width="1.2">${vents(84, 61 + i * 21, 56, 2, 6)}</g>`).join('')}`,
  stab: `<ellipse cx="120" cy="190" rx="70" ry="6" fill="#000" opacity=".18"/>
<rect x="66" y="18" width="108" height="168" rx="6" fill="url(#g-metal)"/><path d="M174 22l12 6v156l-12 2z" fill="url(#g-side)"/>
<circle cx="102" cy="62" r="20" fill="url(#g-screen)" stroke="#586057" stroke-width="3"/><circle cx="144" cy="62" r="20" fill="url(#g-screen)" stroke="#586057" stroke-width="3"/>
<path d="M102 62l9-10M144 62l-6-12" stroke="#7fd3ff" stroke-width="2" stroke-linecap="round"/><path d="M88 70a16 16 0 0 1 28 0M130 70a16 16 0 0 1 28 0" fill="none" stroke="#25445f"/>
<circle cx="123" cy="106" r="9" fill="#9aa496" stroke="#6d776c" stroke-width="2"/><path d="M123 106v-7" stroke="#2c352c" stroke-width="2"/>
<g stroke="#7c867b" stroke-width="1.5" opacity=".8">${vents(78, 128, 84, 6)}</g>`,
  conv: `<ellipse cx="120" cy="188" rx="90" ry="6" fill="#000" opacity=".18"/>
<rect x="40" y="26" width="160" height="158" rx="6" fill="url(#g-metal)"/><path d="M200 30l12 6v146l-12 2z" fill="url(#g-side)"/>
<rect x="54" y="40" width="58" height="42" rx="3" fill="url(#g-screen)" stroke="#586057" stroke-width="2.5"/><path d="M58 62q3-10 6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0" fill="none" stroke="#7fd3ff" stroke-width="1.5"/>
<rect x="128" y="40" width="58" height="42" rx="3" fill="url(#g-screen)" stroke="#586057" stroke-width="2.5"/><path d="M132 62q1.5-10 3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0" fill="none" stroke="#7fd3ff" stroke-width="1.5"/>
<path d="M114 61h12m-4-4l4 4-4 4" stroke="#2f4a63" stroke-width="2" fill="none"/>${led(176, 98)}<circle cx="64" cy="104" r="7" fill="#c0392b" stroke="#7a2118" stroke-width="2"/>
<g stroke="#7c867b" stroke-width="1.5" opacity=".8">${vents(54, 124, 132, 6)}</g>`,
  inv: `<ellipse cx="120" cy="178" rx="84" ry="6" fill="#000" opacity=".18"/>
<rect x="44" y="82" width="152" height="86" rx="6" fill="url(#g-metal)"/><path d="M196 86l12 6v74l-12 2z" fill="url(#g-side)"/>
<rect x="56" y="94" width="48" height="26" rx="3" fill="url(#g-screen)" stroke="#586057" stroke-width="2.5"/><path d="M60 108q4-9 8 0t8 0t8 0t8 0" fill="none" stroke="#7fd3ff" stroke-width="1.5"/>${led(168, 100)}${led(180, 100)}
<g stroke="#7c867b" stroke-width="1.5" opacity=".8">${vents(58, 132, 124, 4, 8)}</g>
<circle cx="184" cy="30" r="12" fill="#f5b82e"/><g stroke="#f5b82e" stroke-width="2.5" stroke-linecap="round"><path d="M184 8v6M184 46v6M162 30h6M200 30h6M168 14l4 4M196 42l4 4M200 14l-4 4M172 42l-4 4"/></g>
<path d="M52 66l22-34h60l-22 34z" fill="#17324e" stroke="#34597a"/><path d="M62 52h58M70 40h58M84 32l-18 34M104 32l-18 34M124 32l-18 34" stroke="#34597a" fill="none"/>`,
  chg: `<ellipse cx="120" cy="178" rx="84" ry="6" fill="#000" opacity=".18"/>
<rect x="44" y="46" width="152" height="124" rx="6" fill="url(#g-metal)"/><path d="M196 50l12 6v114l-12 2z" fill="url(#g-side)"/>
<rect x="60" y="62" width="58" height="34" rx="3" fill="url(#g-screen)" stroke="#586057" stroke-width="2.5"/><text x="68" y="84" font-size="14" font-weight="700" fill="#7fd3ff" font-family="Manrope,sans-serif">48V</text>
<rect x="132" y="66" width="52" height="28" rx="3" fill="#17324e"/><rect x="184" y="74" width="5" height="12" rx="1" fill="#17324e"/><path d="M162 70l-9 14h7l-3 8 11-15h-7z" fill="#f5b82e"/>
<circle cx="72" cy="124" r="8" fill="#9aa496" stroke="#6d776c" stroke-width="2"/><circle cx="104" cy="124" r="8" fill="#9aa496" stroke="#6d776c" stroke-width="2"/>${led(170, 124)}
<g stroke="#7c867b" stroke-width="1.5" opacity=".8">${vents(58, 144, 124, 3, 8)}</g>`,
  cab: `<ellipse cx="120" cy="190" rx="70" ry="6" fill="#000" opacity=".18"/>
<rect x="62" y="14" width="116" height="172" rx="5" fill="url(#g-metal)"/><path d="M178 18l12 6v162l-12 2z" fill="url(#g-side)"/>
<path d="M120 20v160" stroke="#7c867b" stroke-width="2"/><rect x="108" y="92" width="5" height="26" rx="2" fill="#6d776c"/><rect x="127" y="92" width="5" height="26" rx="2" fill="#6d776c"/>
<g stroke="#8d968a" stroke-width="1.5">${vents(72, 34, 40, 5, 8)}${vents(128, 34, 40, 5, 8)}${vents(72, 140, 40, 5, 8)}${vents(128, 140, 40, 5, 8)}</g>`,
  gen: `<ellipse cx="120" cy="186" rx="96" ry="6" fill="#000" opacity=".18"/>
<rect x="24" y="150" width="192" height="26" rx="3" fill="#1b232b"/><rect x="26" y="64" width="40" height="86" rx="3" fill="#2b2f34"/>
<rect x="70" y="80" width="80" height="62" rx="8" fill="#2f5fa8"/><rect x="104" y="52" width="14" height="30" rx="3" fill="#3a6fbd"/><rect x="128" y="56" width="14" height="26" rx="3" fill="#3a6fbd"/>
<rect x="150" y="74" width="50" height="68" rx="8" fill="#2a5593"/><path d="M200 82h12v52h-12z" fill="#244a82"/>${led(176, 96)}`,
  react: `<ellipse cx="120" cy="184" rx="86" ry="6" fill="#000" opacity=".18"/>
<rect x="40" y="46" width="160" height="14" rx="2" fill="#8d968a"/><rect x="40" y="150" width="160" height="14" rx="2" fill="#8d968a"/>
<g>${[0, 1, 2].map((i) => `<rect x="${52 + i * 50}" y="60" width="36" height="90" rx="10" fill="#c98a4a"/><rect x="${52 + i * 50}" y="60" width="36" height="90" rx="10" fill="none" stroke="#9a6431" stroke-width="2"/>`).join('')}</g>`,
  batt: `<ellipse cx="120" cy="184" rx="86" ry="6" fill="#000" opacity=".18"/>
<rect x="34" y="80" width="172" height="84" rx="6" fill="#2b2f34"/><rect x="34" y="80" width="172" height="16" rx="4" fill="#3a3f45"/>
<rect x="56" y="68" width="18" height="14" rx="2" fill="#8d968a"/><rect x="166" y="68" width="18" height="14" rx="2" fill="#c8102e"/><rect x="70" y="108" width="100" height="36" rx="3" fill="#dfe3dc"/>`,
  trafo: `<ellipse cx="120" cy="184" rx="80" ry="6" fill="#000" opacity=".18"/>
<rect x="52" y="30" width="136" height="150" rx="5" fill="url(#g-metal)"/><path d="M188 34l12 6v140l-12 2z" fill="url(#g-side)"/>
<g fill="none" stroke="#4d6178" stroke-width="3">${[0, 1, 2].map((i) => `<ellipse cx="${88 + i * 32}" cy="96" rx="14" ry="44"/><ellipse cx="${88 + i * 32}" cy="96" rx="8" ry="44" stroke="#8a9bb0"/>`).join('')}</g>
<rect x="66" y="46" width="108" height="8" fill="#6d776c"/><rect x="66" y="140" width="108" height="8" fill="#6d776c"/>${led(172, 164)}`,
};

const MAP = {
  lambda: 'small', lota: 'small', kappa: 'small',
  'alfa-100': 'tower', 'alfa-200': 'tower', 'beta-100': 'tower', 'beta-200': 'tower', 'gama-3000-10-80': 'tower', 'gama-3000-100-300': 'tower', 'alfa-3000-10-160': 'tower', 'alfa-3000-200-650': 'tower',
  'alfa-100-rack': 'rack', 'stigma-10-90': 'rack', 'stigma-25-200': 'modular', 'stigma-30-900': 'modular', 'stigma-40-1500': 'modular',
  'eta-100': 'stab', 'eta-30000': 'stab', 'omega-1000': 'stab', 'omega-30000': 'stab',
  zeta: 'conv', 'sigma-solar': 'inv', 'sigma-industrial': 'inv', heta: 'chg',
  'cabinets-spare-parts': 'cab', 'penta-3000': 'gen', transformers: 'trafo', reactors: 'react', batteries: 'batt',
};

export function art(p, large = false) {
  const key = MAP[p.slug] || 'tower';
  return `<svg class="art${large ? ' large' : ''}" viewBox="0 0 240 200" role="img" aria-label="${p.name || ''}" focusable="false">${SHAPES[key]}</svg>`;
}

export function factorySvg() {
  return `<svg class="factory" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs><linearGradient id="fg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#123152"/><stop offset="1" stop-color="#17324e"/></linearGradient></defs>
<rect width="480" height="300" fill="url(#fg-sky)"/>
<circle cx="360" cy="70" r="46" fill="#f5b82e" opacity=".16"/>
<g fill="#0a1a2c"><path d="M30 220V140l70 30V140l70 30V140l70 30V120h120v100z"/><rect x="326" y="70" width="18" height="120"/><rect x="360" y="90" width="14" height="100"/></g>
<g fill="#f5b82e" opacity=".85">${Array.from({ length: 12 }, (_, i) => `<rect x="${52 + (i % 6) * 28}" y="${186 + Math.floor(i / 6) * 16}" width="14" height="8" rx="1"/>`).join('')}</g>
<g fill="#1d3a58"><rect x="232" y="150" width="62" height="70"/></g>
<g stroke="#f5b82e" stroke-width="1" opacity=".5"><path d="M0 232h480"/></g>
<rect y="220" width="480" height="80" fill="#07121f"/>
<g fill="#cfd5cb" opacity=".25"><rect x="36" y="244" width="60" height="30" rx="2"/><rect x="108" y="238" width="44" height="36" rx="2"/><rect x="166" y="250" width="70" height="24" rx="2"/></g></svg>`;
}

export const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#c8102e"/><path d="M23.5 5 11 22.5h8L16.5 35 29 17.5h-8z" fill="#fff"/></svg>`;
