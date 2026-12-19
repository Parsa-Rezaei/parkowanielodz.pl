// Testy SEO/GEO dla wygenerowanych stron w public/ (uruchamiane po npm run build).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, FAQ, RATES, LODZIANIN } from '../scripts/site.mjs';

const PUB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
let failures = 0;
const check = (name, ok, extra = '') => { if (ok) console.log('  PASS', name); else { failures++; console.log('  FAIL', name, extra); } };
const pages = fs.readdirSync(PUB).filter(f => f.endsWith('.html'));
const sitemap = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
const decode = s => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const f of pages) {
  const h = fs.readFileSync(path.join(PUB, f), 'utf8');
  const is404 = f === '404.html';
  const title = decode((/<title>([^<]*)<\/title>/.exec(h) || [])[1] || '');
  const desc = decode((/<meta name="description" content="([^"]*)"/.exec(h) || [])[1] || '');
  check(`${f}: html lang=pl`, /<html lang="pl">/.test(h));
  check(`${f}: exactly one h1`, (h.match(/<h1[\s>]/g) || []).length === 1);
  if (is404) { check('404: noindex', /name="robots" content="noindex/.test(h)); check('404: links to the tool', h.includes('href="/#kalkulator"')); continue; }
  check(`${f}: title 50–60 chars`, title.length >= 50 && title.length <= 60, `${title.length}: ${title}`);
  check(`${f}: description 140–160 chars`, desc.length >= 140 && desc.length <= 160, String(desc.length));
  const canon = (/<link rel="canonical" href="([^"]+)"/.exec(h) || [])[1] || '';
  check(`${f}: canonical absolute https non-www`, canon.startsWith('https://parkowanielodz.pl/') && canon === (f === 'index.html' ? SITE.url + '/' : `${SITE.url}/${f.replace(/\.html$/, '')}`), canon);
  check(`${f}: not noindex`, !/noindex/.test(h));
  check(`${f}: in sitemap`, sitemap.includes(`<loc>${canon}</loc>`));
  check(`${f}: og:image + og:locale pl_PL + twitter card`, h.includes('og:image" content="https://parkowanielodz.pl/og-image.png') && h.includes('og:locale" content="pl_PL') && h.includes('twitter:card'));
  check(`${f}: favicon, apple-touch-icon, manifest`, h.includes('/favicon.ico') && h.includes('/apple-touch-icon.png') && h.includes('/site.webmanifest'));
  check(`${f}: CSP allows partner image host`, h.includes('img-src') && h.includes('https://partner.rankomat.pl'));
  const lds = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  check(`${f}: JSON-LD parses`, lds.length > 0);
  const types = JSON.stringify(lds);
  check(`${f}: no ratings or reviews in JSON-LD`, !/aggregateRating|"Review"/.test(types));
  if (f !== 'index.html') check(`${f}: BreadcrumbList`, types.includes('"BreadcrumbList"'));
  if (/"Article"/.test(types)) check(`${f}: Article has dateModified = visible date`, types.includes(`"dateModified":"${SITE.updated}"`) && h.includes(`datetime="${SITE.updated}"`));
  if (f === 'index.html') {
    for (const t of ['WebSite', 'Organization', 'WebApplication', 'FAQPage']) check(`index: JSON-LD ${t}`, types.includes(`"${t}"`));
    check('index: WebApplication offers real PDF price in PLN', types.includes(`"price":"${SITE.pdfPrice}"`) && types.includes('"priceCurrency":"PLN"'));
    const faq = lds.find(x => x['@type'] === 'FAQPage');
    const visible = [...h.matchAll(/<summary class="faq-q">([^<]*)<span[\s\S]*?<p class="faq-a">([^<]*)<\/p>/g)].map(m => [decode(m[1]), decode(m[2])]);
    check('index: FAQ 8–12 questions', FAQ.length >= 8 && FAQ.length <= 12, String(FAQ.length));
    check('index: FAQ JSON-LD matches visible FAQ text', JSON.stringify(faq.mainEntity.map(q => [q.name, q.acceptedAnswer.text])) === JSON.stringify(visible));
    check('index: direct answer + Stan prawny + Ostatnia aktualizacja before the tool', h.indexOf('Stan prawny na:') < h.indexOf('id="kalkulator"') && h.indexOf('Ostatnia aktualizacja') < h.indexOf('id="kalkulator"'));
    check('index: rate table rendered without JS', (h.match(/<tbody id="rateTable"[\s\S]*?<\/tbody>/)[0].match(/<tr>/g) || []).length === 4);
    check('index: affiliate banner rel=sponsored noopener, labelled Reklama, after results', /id="partnerBanner"[\s\S]*Reklama[\s\S]*rel="sponsored noopener"/.test(h) && h.indexOf('id="partnerBanner"') > h.indexOf('id="stawki"'));
    check('index: at most 2 partner/ad boxes', (h.match(/aria-label="Reklama"|aria-labelledby="ad-h"/g) || []).length <= 2);
  }
  const sisters = (h.match(/https:\/\/(dziuralodz|licealodz)\.pl\//g) || []).length;
  check(`${f}: sister-site links ≤ 3`, sisters <= 3);
  check(`${f}: no placeholder or template text`, !/\[imię i nazwisko|\[adres\]|\[e-mail\]|\[uzupełnij|TWOJA-DOMENA|TWOJ-PROFIL|Wzór regulaminu|Wzór polityki|example\.com/.test(h));
  check(`${f}: no empty or "#" links`, !/href=""|href="#"/.test(h));
  check(`${f}: every price mention of the PDF is 9,99`, !/(?<![\d,])(49|19|29|99),99 zł/.test(h));
}

// sitemap.xml
check('sitemap: valid urlset with absolute https URLs and lastmod', /^<\?xml version="1.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/.test(sitemap) && !/<loc>(?!https:\/\/parkowanielodz\.pl\/)/.test(sitemap) && (sitemap.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length === (sitemap.match(/<url>/g) || []).length);
check('sitemap: excludes 404', !sitemap.includes('404'));
// robots.txt
const robots = fs.readFileSync(path.join(PUB, 'robots.txt'), 'utf8');
check('robots: allows all, lists sitemap', /User-agent: \*\nAllow: \//.test(robots) && robots.includes('Sitemap: https://parkowanielodz.pl/sitemap.xml'));
check('robots: does not block AI/search bots', !/(Googlebot|Bingbot|OAI-SearchBot|ChatGPT-User|PerplexityBot|Claude-SearchBot|Claude-User|Applebot)[\s\S]*?Disallow: \/\s*$/m.test(robots) && !/Disallow: \/\s*\n/.test(robots));
// llms.txt
const llms = fs.readFileSync(path.join(PUB, 'llms.txt'), 'utf8');
check('llms.txt: markdown with name, purpose, pages, sources, last update', llms.startsWith('# parkowanielodz.pl') && llms.includes('\n> ') && llms.includes('## Źródła') && llms.includes(`Ostatnia aktualizacja: ${SITE.updated}`));
// rates in guides equal rates in the calculator
const app = fs.readFileSync(path.join(PUB, 'assets/app.js'), 'utf8');
const g = v => Math.round(v * 100);
check('rates in guides = rates in calculator (app.js)', app.includes(`A: { lodzianin: [${RATES[0].r.map(g).join(', ')}], przyjezdny: [${RATES[1].r.map(g).join(', ')}] }`) && app.includes(`B: { lodzianin: [${RATES[2].r.map(g).join(', ')}], przyjezdny: [${RATES[3].r.map(g).join(', ')}] }`));
// jedna definicja Łodzianina, dane sprzedawcy, stopka, etykiety suwaka
const rd = f => fs.readFileSync(path.join(PUB, f), 'utf8');
const decodeAll = t => decode(t);
for (const f of ['index.html', 'strefa-platnego-parkowania-lodz.html', 'abonament-mieszkanca-lodz.html']) check(`${f}: contains the single Łodzianin definition verbatim`, decodeAll(rd(f)).includes(LODZIANIN));
check('llms.txt: contains the Łodzianin definition', rd('llms.txt').includes(LODZIANIN));
check('FAQ answer about Łodzianin = definition', FAQ.some(([q, a]) => /Łodzianina/.test(q) && a === LODZIANIN));
const cfg = rd('assets/config.js');
check('config.js seller = seller shown on pages (name, address, e-mail)', cfg.includes(`name: '${SITE.operator}'`) && cfg.includes(`address: '${SITE.address}'`) && cfg.includes(`email: '${SITE.email}'`));
check('regulamin page shows seller data', rd('regulamin.html').includes(SITE.operator) && rd('regulamin.html').includes(SITE.address) && rd('regulamin.html').includes(SITE.email));
const idx = rd('index.html');
check('home: footer links to /regulamin and /polityka-prywatnosci pages (no pop-ups)', idx.includes('href="/regulamin"') && idx.includes('href="/polityka-prywatnosci"') && !idx.includes('dlgTerms') && !idx.includes('dlgPrivacy'));
check('home: slider labels are explicit (no bare "1" and "22")', !idx.includes('<span>1</span><span>22</span>') && idx.includes('min. 1 dzień') && idx.includes('maks. 22 dni'));
check('home: Źródła link has a target', idx.includes('href="#zrodla"') && idx.includes('id="zrodla"'));
check('privacy page explains order-id storage (localStorage) and form storage (sessionStorage)', /localStorage[\s\S]*identyfikator zamówienia/.test(rd('polityka-prywatnosci.html')) && rd('polityka-prywatnosci.html').includes('sessionStorage'));
// icons / og image
for (const f of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'og-image.png', 'site.webmanifest']) check(`asset ${f} exists`, fs.existsSync(path.join(PUB, f)));
const og = fs.readFileSync(path.join(PUB, 'og-image.png'));
check('og-image.png is 1200x630', og.readUInt32BE(16) === 1200 && og.readUInt32BE(20) === 630);

if (failures) { console.log(`\n${failures} SEO TEST(S) FAILED`); process.exit(1); }
console.log('\nALL SEO TESTS PASSED');
