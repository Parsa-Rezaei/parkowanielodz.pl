// Wspólne dane serwisu: nazwa, daty, źródła, fakty i FAQ.
// Jedno źródło prawdy dla stron, JSON-LD, sitemap.xml i llms.txt (generowane przez scripts/build.mjs).

export const SITE = {
  name: 'parkowanielodz.pl',
  url: 'https://parkowanielodz.pl',
  // Data ostatniej aktualizacji treści (dateModified, „Ostatnia aktualizacja”, lastmod w sitemap.xml)
  updated: '2026-12-25',
  // Stan prawny, na który sprawdzono stawki i przepisy
  lawDate: '2026-12-14',
  operator: 'Mohammad Parsa Rezaei',
  email: 'parsa.rezaei.2014@gmail.com',
  address: 'ul. Politechniki 3B, pok. 717, 93-590 Łódź',
  pdfPrice: '9.99',
  sisters: [
    { url: 'https://dziuralodz.pl/', name: 'dziuralodz.pl – zgłoś dziurę w drodze w Łodzi' },
    { url: 'https://licealodz.pl/', name: 'licealodz.pl – licea w Łodzi' }
  ]
};

// Jedna definicja Łodzianina – używana we wszystkich miejscach serwisu (test sprawdza, że występuje dosłownie).
export const LODZIANIN = 'Łodzianin to mieszkaniec Łodzi lub osoba płacąca w Łodzi podatek (pojazd na tablicach EL lub zgłoszony do ZDiT). Auta na innych tablicach, np. w leasingu (WE, DW, PO), trzeba zgłosić do ZDiT – inaczej płacisz stawkę przyjezdnego.';

export const plDate = iso => { const [y, m, d] = iso.split('-'); return `${d}.${m}.${y}`; };
const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
export const plDateLong = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y} r.`; };

// Oficjalne nazwy aktów – używane wszędzie w tej samej formie.
export const LAW = {
  uchwala: 'uchwała nr XIII/329/25 Rady Miejskiej w Łodzi z dnia 15 stycznia 2025 r. w sprawie Strefy Płatnego Parkowania (zmieniona uchwałami nr XX/559/25 z 3 września 2025 r. i nr XXV/717/25 z 17 grudnia 2025 r.)',
  udp: 'ustawa z dnia 21 marca 1985 r. o drogach publicznych',
  elektro: 'ustawa z dnia 11 stycznia 2018 r. o elektromobilności i paliwach alternatywnych',
  swieta: 'ustawa z dnia 18 stycznia 1951 r. o dniach wolnych od pracy'
};

export const SOURCES = [
  { id: 'uml', name: 'Urząd Miasta Łodzi – Parkowanie płatne (stawki, raport z kontroli, opłata dodatkowa, FAQ)', url: 'https://uml.lodz.pl/komunikacja-i-transport/kierowca/parkowanie-platne/' },
  { id: 'umlprawo', name: 'Urząd Miasta Łodzi – Parkowanie płatne: podstawy prawne (uchwały Rady Miejskiej)', url: 'https://uml.lodz.pl/komunikacja-i-transport/kierowca/parkowanie-platne/podstawy-prawne/' },
  { id: 'lodzpl', name: 'Łódź.pl (portal Miasta Łodzi), 14.01.2025: „Zmiany w Strefie Płatnego Parkowania w Łodzi. Taniej dla łodzian, nowy obszar, godziny i ceny”', url: 'https://lodz.pl/artykul/zmiany-w-strefie-platnego-parkowania-w-lodzi-taniej-dla-lodzian-nowy-obszar-godziny-i-ceny-65706/' },
  { id: 'udp', name: 'Ustawa z dnia 21 marca 1985 r. o drogach publicznych – art. 13, 13b, 13f (ISAP)', url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19850140060' },
  { id: 'elektro', name: 'Ustawa z dnia 11 stycznia 2018 r. o elektromobilności i paliwach alternatywnych – art. 2 pkt 12 (ISAP)', url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20180000317' },
  { id: 'swieta', name: 'Ustawa z dnia 18 stycznia 1951 r. o dniach wolnych od pracy (ISAP)', url: 'https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19510040028' }
];

// Stawki w zł (1., 2., 3. godzina, 4. i każda kolejna). Muszą być równe stawkom w public/assets/app.js (sprawdza test).
export const RATES = [
  { zone: 'A', status: 'Łodzianin', r: [6.00, 7.20, 8.60, 6.00] },
  { zone: 'A', status: 'Przyjezdny', r: [6.90, 8.20, 9.80, 6.90] },
  { zone: 'B i C', status: 'Łodzianin', r: [5.00, 6.00, 7.20, 5.00] },
  { zone: 'B i C', status: 'Przyjezdny', r: [6.00, 7.20, 8.60, 6.00] }
];
export const zl = v => v.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' zł';

// FAQ – widoczne na stronie głównej i w JSON-LD FAQPage (ten sam tekst). Odpowiedź zaczyna się od krótkiej, bezpośredniej odpowiedzi.
export const FAQ = [
  ['W jakich godzinach obowiązuje Strefa Płatnego Parkowania w Łodzi?',
    'Od poniedziałku do piątku w godzinach 7:00–19:00. Poza tymi godzinami, w soboty, niedziele i święta ustawowo wolne od pracy postój jest bezpłatny (uchwała nr XIII/329/25 Rady Miejskiej w Łodzi).'],
  ['Czy w niedzielę parkowanie w Łodzi jest płatne?',
    'Nie. W niedziele, soboty i święta ustawowo wolne od pracy (także w Wigilię, która od 2025 r. jest dniem wolnym) za postój w strefie się nie płaci.'],
  ['Ile kosztuje parkowanie w podstrefach A, B i C w 2026 roku?',
    'Podstrefa A: Łodzianin 6,00 / 7,20 / 8,60 zł za 1., 2. i 3. godzinę i 6,00 zł za każdą kolejną; przyjezdny 6,90 / 8,20 / 9,80 zł i 6,90 zł. Podstrefy B i C: Łodzianin 5,00 / 6,00 / 7,20 zł i 5,00 zł; przyjezdny 6,00 / 7,20 / 8,60 zł i 6,00 zł.'],
  ['Ile kosztują 3 godziny parkowania w centrum Łodzi?',
    'W podstrefie A 21,80 zł dla Łodzianina i 24,90 zł dla przyjezdnego. W podstrefach B i C 18,20 zł dla Łodzianina i 21,80 zł dla przyjezdnego.'],
  ['Kto płaci w łódzkiej strefie niższą stawkę Łodzianina?',
    LODZIANIN],
  ['Czy samochody elektryczne płacą za parkowanie w SPP w Łodzi?',
    'Nie. Pojazdy elektryczne w rozumieniu art. 2 pkt 12 ustawy z dnia 11 stycznia 2018 r. o elektromobilności i paliwach alternatywnych są zwolnione z opłat na podstawie art. 13 ust. 3 ustawy z dnia 21 marca 1985 r. o drogach publicznych. Hybrydy, także plug-in, płacą.'],
  ['Ile mam czasu na opłacenie postoju po zaparkowaniu?',
    'Opłatę wnosi się niezwłocznie, nie później niż w ciągu 5 minut od zaparkowania. Później kontroler może naliczyć opłatę dodatkową.'],
  ['Ile wynosi opłata dodatkowa za brak biletu w Łodzi?',
    '300 zł, płatne w terminie wskazanym w raporcie z kontroli (14 dni). Opłata powstaje z mocy prawa, gdy postój nie jest opłacony albo opłacony czas się skończył (art. 13f ustawy z dnia 21 marca 1985 r. o drogach publicznych).'],
  ['Jak odwołać się od opłaty dodatkowej 300 zł w Łodzi?',
    'Złóż do ZDiT wniosek o wyjaśnienie powstania opłaty dodatkowej (ul. J. Tuwima 36, 90-002 Łódź, kancelaria lub e-Doręczenia) i dołącz dowody, np. potwierdzenie płatności. To nie jest odwołanie w trybie administracyjnym: od odpowiedzi ZDiT nie ma dalszej drogi, a zarzuty można wnieść dopiero na etapie egzekucji.'],
  ['Co się stanie, jeśli nie zapłacę opłaty dodatkowej?',
    'Miasto wyśle upomnienie, a potem może wszcząć egzekucję administracyjną na podstawie tytułu wykonawczego. Do kwoty dochodzą wtedy koszty upomnienia i egzekucji.'],
  ['Ile kosztuje abonament mieszkańca strefy w Łodzi?',
    '365 zł za rok, czyli 1 zł dziennie, na jeden wskazany pojazd. Abonament jest tylko dla mieszkańców obszaru Strefy Płatnego Parkowania; szczegółowe warunki określa uchwała Rady Miejskiej w Łodzi i ZDiT.']
];
