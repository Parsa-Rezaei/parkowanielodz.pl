// Build: generuje public/*.html (podstrony + strona główna z szablonu src/index.html), sitemap.xml, llms.txt i CSS.
// Uruchom: npm run build
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { SITE, SOURCES, FAQ, RATES, LAW, LODZIANIN, plDate, plDateLong } from './site.mjs';
import { PAGES } from './pages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const problems = [];

export const CSP = "default-src 'none'; script-src 'self' https://static.cloudflareinsights.com https://aiweblifting.com; style-src 'self'; img-src 'self' data: blob: https://partner.rankomat.pl https://aiweblifting.com; connect-src 'self' https://cloudflareinsights.com https://aiweblifting.com wss://aiweblifting.com; font-src 'none'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src https://aiweblifting.com; media-src https://aiweblifting.com https://storage.googleapis.com";

const ORG = { '@type': 'Organization', '@id': SITE.url + '/#organization', name: SITE.name, url: SITE.url + '/', email: SITE.email, logo: SITE.url + '/icon-512.png' };

function checkMeta(slug, title, description) {
  if (title.length < 50 || title.length > 60) problems.push(`${slug}: title ${title.length} chars (50–60): ${title}`);
  if (description.length < 140 || description.length > 160) problems.push(`${slug}: description ${description.length} chars (140–160)`);
}

function head({ title, description, url, robots = 'index, follow', jsonld = [] }) {
  return `<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#1f48c4">
${url ? `<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">\n` : ''}<meta property="og:type" content="website">
<meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE.url}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kalkulator SPP Łódź 2026 i wniosek do ZDiT w sprawie opłaty dodatkowej 300 zł">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE.url}/og-image.png">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/assets/app.css">
${jsonld.map(j => `<script type="application/ld+json">\n${JSON.stringify(j, null, 1)}\n</script>`).join('\n')}`;
}

const HEADER = `<a href="#tresc" class="skip">Przejdź do treści</a>
<header class="border-b border-slate-200 bg-white">
  <nav class="wrap flex items-center gap-2 py-2" aria-label="Główna nawigacja">
    <a href="/" class="navlink -ml-2 gap-2 font-semibold text-slate-900">
      <span class="grid h-8 w-8 place-items-center rounded-lg bg-brand-700 text-base font-bold text-white" aria-hidden="true">P</span>
      <span>parkowanie<span class="text-brand-700">lodz</span>.pl</span>
    </a>
    <div class="ml-auto hidden gap-1 text-sm sm:flex">
      <a class="navlink" href="/#kalkulator">Kalkulator</a>
      <a class="navlink" href="/strefa-platnego-parkowania-lodz">Cennik</a>
      <a class="navlink" href="/#wniosek">Opłata 300 zł</a>
      <a class="navlink" href="/#faq">FAQ</a>
    </div>
  </nav>
</header>`;

function footer(extra = '') {
  return `<footer class="border-t border-slate-200">
  <div class="wrap space-y-4 py-10 text-xs text-slate-600">
    <nav class="-ml-2 flex flex-wrap gap-x-2 text-sm" aria-label="Stopka">
      <a class="navlink underline-offset-4 hover:underline" href="/#kalkulator">Kalkulator SPP</a>
      <a class="navlink underline-offset-4 hover:underline" href="/strefa-platnego-parkowania-lodz">Cennik i godziny</a>
      <a class="navlink underline-offset-4 hover:underline" href="/oplata-dodatkowa-300-zl">Opłata dodatkowa 300 zł</a>
      <a class="navlink underline-offset-4 hover:underline" href="/abonament-mieszkanca-lodz">Abonament mieszkańca</a>
      <a class="navlink underline-offset-4 hover:underline" href="/o-serwisie">O serwisie</a>
      <a class="navlink underline-offset-4 hover:underline" href="/regulamin">Regulamin</a>
      <a class="navlink underline-offset-4 hover:underline" href="/polityka-prywatnosci">Polityka prywatności</a>
      <a class="navlink underline-offset-4 hover:underline" href="/kontakt">Kontakt / Reklama</a>
      ${extra}
    </nav>
    <p class="text-sm">Inne serwisy dla Łodzi: ${SITE.sisters.map(s => `<a class="underline underline-offset-4 hover:text-slate-900" href="${s.url}">${esc(s.name)}</a>`).join(' · ')}</p>
    <p>Serwis ${SITE.name} nie jest powiązany z Urzędem Miasta Łodzi ani z Zarządem Dróg i Transportu. Wyniki kalkulatora są szacunkowe. Generator tworzy wzór pisma i nie stanowi porady prawnej. Ostatnia aktualizacja: ${plDateLong(SITE.updated)}</p>
  </div>
</footer>`;
}

function crumbsLd(items) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })) };
}

function page(p) {
  const url = `${SITE.url}/${p.slug}`; // Cloudflare Pages: /x.html → 308 → /x
  checkMeta(p.slug, p.title, p.description);
  const words = p.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (p.type === 'article' && (words < 600 || words > 1200)) problems.push(`${p.slug}: ${words} words (600–1200)`);
  const main = p.type === 'article'
    ? { '@context': 'https://schema.org', '@type': 'Article', headline: p.h1, description: p.description, inLanguage: 'pl-PL', datePublished: SITE.updated, dateModified: SITE.updated, author: { '@id': ORG['@id'] }, publisher: ORG, mainEntityOfPage: url, image: SITE.url + '/og-image.png' }
    : { '@context': 'https://schema.org', '@type': 'WebPage', name: p.h1, description: p.description, inLanguage: 'pl-PL', dateModified: SITE.updated, url, publisher: ORG };
  const html = `<!doctype html>
<html lang="pl">
<head>
${head({ title: p.title, description: p.description, url, jsonld: [main, crumbsLd([['Strona główna', SITE.url + '/'], [p.crumb, url]])] })}
</head>
<body class="bg-white font-sans text-slate-900 antialiased">
${HEADER}
<main id="tresc" class="wrap py-10 sm:py-14">
  <nav class="crumbs" aria-label="Ścieżka"><a href="/">Strona główna</a> <span aria-hidden="true">›</span> <span aria-current="page">${esc(p.crumb)}</span></nav>
  <article class="doc">
    <h1>${esc(p.h1)}</h1>
    <p class="meta">Ostatnia aktualizacja: <time datetime="${SITE.updated}">${plDateLong(SITE.updated)}</time>${p.type === 'article' ? ` · Stan prawny na: ${plDate(SITE.lawDate)}` : ''}</p>
${p.body}
  </article>
</main>
${footer()}
<script src="https://aiweblifting.com/widget.js" data-client="parkowanielodz-pl" data-token="73bfca5c-4a58-4b04-9ad4-5b7f0cace28e" async></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(PUB, p.slug + '.html'), html);
  return { url, words };
}

function simplePage(slug, { title, description, robots, body, crumb }) {
  const url = robots.startsWith('noindex') ? null : `${SITE.url}/${slug}`;
  if (url) checkMeta(slug, title, description);
  const ld = url ? [{ '@context': 'https://schema.org', '@type': 'WebPage', name: crumb, description, inLanguage: 'pl-PL', dateModified: SITE.updated, url, publisher: ORG }, crumbsLd([['Strona główna', SITE.url + '/'], [crumb, url]])] : [];
  fs.writeFileSync(path.join(PUB, slug + '.html'), `<!doctype html>
<html lang="pl">
<head>
${head({ title, description, url, robots, jsonld: ld })}
</head>
<body class="bg-white font-sans text-slate-900 antialiased">
${HEADER}
<main id="tresc" class="wrap py-12 sm:py-16">
${body}
</main>
${footer()}
<script src="https://aiweblifting.com/widget.js" data-client="parkowanielodz-pl" data-token="73bfca5c-4a58-4b04-9ad4-5b7f0cace28e" async></script>
</body>
</html>
`);
  return url;
}

/* ---------- podstrony ---------- */
const built = PAGES.map(page);

simplePage('kontakt', {
  title: 'Kontakt i reklama – parkowanielodz.pl, kalkulator SPP Łódź',
  description: 'Kontakt z serwisem parkowanielodz.pl: reklama i współpraca dla firm z centrum Łodzi – parkingi, myjnie, warsztaty. Telefon, WhatsApp i SMS: +48 579 139 744.',
  robots: 'index, follow', crumb: 'Kontakt',
  body: `  <nav class="crumbs" aria-label="Ścieżka"><a href="/">Strona główna</a> <span aria-hidden="true">›</span> <span aria-current="page">Kontakt</span></nav>
  <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">Kontakt</h1>
  <p class="mt-3 max-w-xl text-slate-600">Masz pytanie o serwis albo chcesz się u nas zareklamować? Napisz lub zadzwoń. Sprawy ogólne: <a class="font-medium text-brand-700 underline underline-offset-4" href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  <section class="card mt-8 max-w-xl" aria-labelledby="ads-h">
    <h2 id="ads-h" class="text-xl font-semibold">Reklama i współpraca</h2>
    <p class="mt-2 text-slate-600">Parking, myjnia, warsztat w centrum Łodzi? Dotrzyj do kierowców, którzy parkują w strefie.</p>
    <p class="mt-5 text-sm text-slate-600">Telefon (WhatsApp / SMS)</p>
    <p class="text-2xl font-semibold tracking-tight"><a class="underline-offset-4 hover:underline" href="tel:+48579139744">+48 579 139 744</a></p>
    <div class="mt-5 grid gap-3 sm:flex">
      <a class="btn btn-primary btn-lg" href="https://wa.me/48579139744" rel="noopener">Napisz na WhatsApp</a>
      <a class="btn btn-ghost btn-lg" href="sms:+48579139744">Wyślij SMS</a>
    </div>
  </section>
  <p class="mt-8 max-w-xl text-sm text-slate-600">Kto prowadzi serwis i skąd bierzemy dane: <a class="font-medium text-brand-700 underline underline-offset-4" href="/o-serwisie">O serwisie</a>.</p>`
});

simplePage('404', {
  title: 'Nie znaleziono strony – parkowanielodz.pl',
  description: 'Ta strona nie istnieje. Przejdź do kalkulatora SPP Łódź lub generatora wniosku w sprawie opłaty dodatkowej 300 zł.',
  robots: 'noindex, follow', crumb: '404',
  body: `  <p class="text-sm font-medium text-brand-700">Błąd 404</p>
  <h1 class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Nie ma takiej strony</h1>
  <p class="mt-3 max-w-xl text-slate-600">Adres mógł się zmienić. Wybierz, czego szukasz:</p>
  <div class="mt-6 grid gap-3 sm:flex">
    <a class="btn btn-primary btn-lg" href="/#kalkulator">Policz opłatę za parkowanie</a>
    <a class="btn btn-ghost btn-lg" href="/#wniosek">Odwołaj się od 300 zł</a>
  </div>
  <p class="mt-6 text-sm text-slate-600">Poradniki: <a class="underline" href="/strefa-platnego-parkowania-lodz">cennik i godziny SPP</a>, <a class="underline" href="/oplata-dodatkowa-300-zl">opłata dodatkowa 300 zł</a>, <a class="underline" href="/abonament-mieszkanca-lodz">abonament mieszkańca</a>.</p>`
});

/* ---------- strona główna (szablon src/index.html) ---------- */
const INDEX = {
  title: 'Kalkulator SPP Łódź 2026 – cennik, opłata 300 zł, wniosek',
  description: 'Policz koszt parkowania w SPP Łódź 2026 co do minuty (podstrefy A, B, C, stawka Łodzianina) i przygotuj wniosek do ZDiT w sprawie opłaty dodatkowej 300 zł.'
};
checkMeta('index', INDEX.title, INDEX.description);
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const graph = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', '@id': SITE.url + '/#website', name: SITE.name, url: SITE.url + '/', inLanguage: 'pl-PL', publisher: { '@id': ORG['@id'] } },
  ORG,
  { '@type': 'WebPage', '@id': SITE.url + '/#webpage', url: SITE.url + '/', name: INDEX.title, inLanguage: 'pl-PL', isPartOf: { '@id': SITE.url + '/#website' }, dateModified: SITE.updated, about: 'Strefa Płatnego Parkowania w Łodzi' },
  { '@type': 'WebApplication', '@id': SITE.url + '/#app', name: 'Kalkulator SPP Łódź i generator wniosku do ZDiT', url: SITE.url + '/', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Dowolny (przeglądarka internetowa)', inLanguage: 'pl', isAccessibleForFree: true, publisher: { '@id': ORG['@id'] },
    description: 'Kalkulator kosztów parkowania w Strefie Płatnego Parkowania w Łodzi (podstrefy A, B, C) i generator wniosku PDF do Zarządu Dróg i Transportu w sprawie opłaty dodatkowej 300 zł.',
    offers: [{ '@type': 'Offer', name: 'Kalkulator SPP Łódź', price: '0', priceCurrency: 'PLN' }, { '@type': 'Offer', name: 'Wniosek PDF do ZDiT w sprawie opłaty dodatkowej', price: SITE.pdfPrice, priceCurrency: 'PLN' }] }
] };
const faqHtml = FAQ.map(([q, a]) => `        <details><summary class="faq-q">${esc(q)}<span class="chev" aria-hidden="true">▾</span></summary><p class="faq-a">${esc(a)}</p></details>`).join('\n');
const fmt = v => v.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł';
const rateRows = RATES.map(x => `<tr><td class="px-4 py-3 font-semibold">${x.zone}</td><td class="px-4 py-3">${x.status === 'Łodzianin' ? 'Łodzianin (EL / ZDiT)' : 'Przyjezdny'}</td>${x.r.slice(0, 3).map(v => `<td class="px-4 py-3 text-right">${fmt(v)}</td>`).join('')}<td class="px-4 py-3 text-right font-semibold">${fmt(x.r[0] + x.r[1] + x.r[2])}</td><td class="px-4 py-3 text-right">${fmt(x.r[3])}</td><td class="px-4 py-3 text-right">${fmt(x.r[0] + x.r[1] + x.r[2] + 9 * x.r[3])}</td></tr>`).join('\n');
const sourcesHtml = SOURCES.map(s => `          <li><a class="underline underline-offset-4 hover:text-slate-900" href="${s.url}">${esc(s.name)}</a></li>`).join('\n');
let index = fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8');
const repl = {
  '{{HEAD}}': head({ title: INDEX.title, description: INDEX.description, url: SITE.url + '/', jsonld: [graph, faqLd] }),
  '{{FAQ}}': faqHtml, '{{RATE_ROWS}}': rateRows, '{{SOURCES}}': sourcesHtml,
  '{{UPDATED_ISO}}': SITE.updated, '{{UPDATED}}': plDateLong(SITE.updated), '{{LAWDATE}}': plDate(SITE.lawDate),
  '{{UCHWALA}}': esc(LAW.uchwala), '{{LODZIANIN}}': esc(LODZIANIN),
  '{{OPERATOR}}': esc(SITE.operator),
  '{{FOOTER}}': footer()
};
for (const [k, v] of Object.entries(repl)) { if (!index.includes(k)) problems.push('index template lacks ' + k); index = index.split(k).join(v); }
if (/\{\{[A-Z_]+\}\}/.test(index)) problems.push('unreplaced placeholder in index');
fs.writeFileSync(path.join(PUB, 'index.html'), index);

/* ---------- sitemap.xml ---------- */
const urls = [SITE.url + '/', ...built.map(b => b.url), SITE.url + '/kontakt'];
fs.writeFileSync(path.join(PUB, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${SITE.updated}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);

/* ---------- llms.txt ---------- */
const byslug = Object.fromEntries(PAGES.map(p => [p.slug, p]));
fs.writeFileSync(path.join(PUB, 'llms.txt'), `# ${SITE.name}

> Kalkulator kosztów postoju w Strefie Płatnego Parkowania (SPP) w Łodzi na 2026 r. i generator wniosku do Zarządu Dróg i Transportu (ZDiT) w sprawie opłaty dodatkowej 300 zł.

Ostatnia aktualizacja: ${SITE.updated}. Stan prawny na: ${SITE.lawDate}. Język: polski.

## Najważniejsze strony

- [Kalkulator SPP Łódź 2026](${SITE.url}/#kalkulator): koszt postoju w podstrefach A, B i C co do minuty, stawka Łodzianina i przyjezdnego, koszt miesięczny i roczny, porównanie z abonamentem mieszkańca 365 zł.
- [Generator wniosku do ZDiT](${SITE.url}/#wniosek): pismo PDF w sprawie opłaty dodatkowej 300 zł (podgląd bezpłatny, PDF ${SITE.pdfPrice.replace('.', ',')} zł).
- [FAQ](${SITE.url}/#faq): ${FAQ.length} pytań o godziny, stawki, zwolnienia, opłatę dodatkową i abonament.
${PAGES.filter(p => p.type === 'article').map(p => `- [${p.h1}](${SITE.url}/${p.slug}): ${p.description}`).join('\n')}
- [O serwisie](${SITE.url}/o-serwisie): kto prowadzi serwis, źródła danych, zastrzeżenie (to nie jest porada prawna).
- [Polityka prywatności](${SITE.url}/polityka-prywatnosci)
- [Kontakt i reklama](${SITE.url}/kontakt)

## Najważniejsze fakty (stan prawny na ${SITE.lawDate})

- SPP Łódź działa od poniedziałku do piątku w godzinach 7:00–19:00; soboty, niedziele i święta ustawowo wolne od pracy (także Wigilia od 2025 r.) są bezpłatne.
${RATES.map(x => `- Podstrefa ${x.zone}, ${x.status}: ${x.r.slice(0, 3).map(v => v.toFixed(2).replace('.', ',')).join(' / ')} zł za 1., 2. i 3. godzinę, od 4. godziny ${x.r[3].toFixed(2).replace('.', ',')} zł.`).join('\n')}
- ${LODZIANIN}
- Pojazdy elektryczne są zwolnione z opłat (art. 13 ust. 3 ustawy z dnia 21 marca 1985 r. o drogach publicznych); hybrydy płacą.
- Opłatę za postój wnosi się w ciągu 5 minut od zaparkowania.
- Opłata dodatkowa: 300 zł, termin z raportu z kontroli (14 dni). Wniosek o wyjaśnienie składa się do ZDiT, ul. J. Tuwima 36, 90-002 Łódź; nie jest to odwołanie.
- Abonament mieszkańca strefy: 365 zł rocznie na jeden pojazd.

## Źródła

${SOURCES.map(s => `- [${s.name}](${s.url})`).join('\n')}

Serwis nie jest powiązany z Urzędem Miasta Łodzi ani ZDiT i nie udziela porad prawnych.
`);

/* ---------- CSS ---------- */
const tw = path.join(ROOT, 'node_modules/.bin/tailwindcss');
if (fs.existsSync(tw)) execFileSync(tw, ['-i', path.join(ROOT, 'src/input.css'), '-o', path.join(PUB, 'assets/app.css'), '--minify'], { cwd: ROOT, stdio: 'inherit' });
else console.warn('tailwindcss not installed (npm install) – CSS not rebuilt');

if (problems.length) { console.error('BUILD PROBLEMS:\n- ' + problems.join('\n- ')); process.exit(1); }
console.log('built:', ['index', ...PAGES.map(p => p.slug), 'kontakt', '404'].join(', '), '| words:', built.map(b => b.words).join('/'));
