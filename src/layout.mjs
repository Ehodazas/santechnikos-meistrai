import { readFileSync } from 'node:fs';
import { company as c } from './company.mjs';

const images = JSON.parse(readFileSync('src/images.json', 'utf8'));
export const demo = c.demo ? ' <span class="demo">[DEMO]</span>' : '';

/** Nuotrauka su AVIF/WebP variantais. eager = pagrindinė (LCP) nuotrauka. */
export function pic(name, alt, sizes, { eager = false } = {}) {
  const { original: o, variants } = images[name];
  const set = f => variants.filter(v => v.format === f).map(v => `img/${name}-${v.width}.${f} ${v.width}w`).join(', ');
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img src="img/${name}-800.webp" srcset="${set('webp')}" sizes="${sizes}" width="${o.width}" height="${o.height}" alt="${alt}" ${eager === 'plain' ? '' : eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`;
}

export const callBtn = (testid = '') =>
  `<a class="btn" href="tel:${c.phoneHref}"${testid ? ` data-testid="${testid}"` : ''}>Skambinti meistrui</a>`;

export const chat = [
  c.whatsapp && `<a class="link" href="https://wa.me/${c.whatsapp}" rel="noopener">Rašyti per „WhatsApp“</a>`,
  c.viber && `<a class="link" href="viber://chat?number=${encodeURIComponent(c.viber)}">Rašyti per „Viber“</a>`,
].filter(Boolean).join(' ');

const nav = [
  ['paslaugos.html', 'Paslaugos'],
  ['gedimai.html', 'Gedimai'],
  ['irengimas.html', 'Įrengimas'],
  ['darbai.html', 'Darbai'],
  ['kaina.html', 'Kainos'],
  ['apie.html', 'Apie mus'],
  ['kontaktai.html', 'Kontaktai'],
];

export function page({ file, title, description, body, v, noindex = false, home = false, ogImage = 'meistras-1200.webp', ld = '' }) {
  const url = c.siteUrl + (file === 'index.html' ? '' : file);
  // 404 rodomas bet kuriame gylyje, todėl jam reikia pastovaus pagrindo.
  const base = file === '404.html' ? `\n  <base href="${new URL(c.siteUrl).pathname}">` : '';
  return `<!doctype html>
<html lang="lt">
<head>
  <meta charset="utf-8">${base}
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self' mailto:; base-uri 'self'; object-src 'none'">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
  <meta name="theme-color" content="#FBF7EE">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="lt_LT">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${c.siteUrl}img/${ogImage}">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/site.css?v=${v}">
  <script type="module" src="js/main.js?v=${v}"></script>${ld}
</head>
<body>
  <a class="skip" href="#turinys">Pereiti prie turinio</a>
  <header class="top">
    <a class="logo" href="index.html"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 4h14a18 18 0 0 1 18 18v14H22V22a4 4 0 0 0-4-4H4z"/></svg><span>Santechnikos meistrai</span></a>
    <nav id="meniu" data-testid="nav-menu" aria-label="Pagrindinis">
      ${nav.map(([h, t]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`).join('\n      ')}
      <a class="nav-tel" href="tel:${c.phoneHref}">${c.phone}</a>
    </nav>
    <a class="top-call${home ? ' quiet' : ''}" href="tel:${c.phoneHref}"><span class="tc-short">Skambinti</span><span class="tc-num num">${c.phone}</span></a>
    <button class="toggle" type="button" data-testid="nav-toggle" aria-expanded="false" aria-controls="meniu">Meniu</button>
  </header>
  <main id="turinys">
${body}
  </main>
  <footer class="foot">
    <div class="foot-main">
      <div>
        <p class="foot-q">Paskambinkite ir pasakykite, ką reikia sutvarkyti ar įrengti</p>
        <p><a class="foot-tel" href="tel:${c.phoneHref}">${c.phone}</a>${demo}</p>
        <div class="row">${chat}</div>
      </div>
      <dl>
        <div><dt>Darbo laikas</dt><dd>${c.hours}${demo}</dd></div>
        <div><dt>Teritorija</dt><dd>${c.area}${demo}</dd></div>
        <div><dt>El. paštas</dt><dd><a href="mailto:${c.email}">${c.email}</a>${demo}</dd></div>
      </dl>
    </div>
    <div class="foot-end">
      <p>${c.legal}${demo}</p>
      <p>Demonstracinė svetainė. Nuotraukos iliustracinės, iš „Unsplash“.</p>
      <p><a href="privatumo-politika.html">Privatumo politika</a></p>
    </div>
  </footer>
</body>
</html>
`;
}
