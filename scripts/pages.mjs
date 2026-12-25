// Treść podstron (generowane przez scripts/build.mjs do katalogu public/).
import { SITE, LAW, RATES, LODZIANIN, zl, plDate } from './site.mjs';

const rateRows = RATES.map(x => `<tr><td>${x.zone}</td><td>${x.status}</td>${x.r.map(v => `<td class="num">${zl(v)}</td>`).join('')}<td class="num">${zl(x.r[0] + x.r[1] + x.r[2])}</td></tr>`).join('\n');
export const RATE_TABLE = `<div class="tablewrap"><table class="doc-table">
<caption>Stawki SPP Łódź 2026 (zł za godzinę postoju)</caption>
<thead><tr><th scope="col">Podstrefa</th><th scope="col">Status</th><th scope="col">1. godz.</th><th scope="col">2. godz.</th><th scope="col">3. godz.</th><th scope="col">4. i kolejna</th><th scope="col">Suma 3 h</th></tr></thead>
<tbody>
${rateRows}
</tbody></table></div>`;

const TOOL = `<div class="callout"><p><strong>Policz to w kalkulatorze:</strong> <a href="/#kalkulator">kalkulator SPP Łódź</a> liczy koszt co do minuty, z pominięciem weekendów i świąt. Jeśli dostałeś opłatę dodatkową, <a href="/#wniosek">przygotuj wniosek do ZDiT</a>.</p></div>`;
const src = ids => `<p class="small">Źródła: ${ids}</p>`;

export const PAGES = [
  {
    slug: 'strefa-platnego-parkowania-lodz',
    type: 'article',
    title: 'Strefa Płatnego Parkowania Łódź 2026 – cennik i godziny',
    description: 'SPP Łódź 2026: cennik podstref A, B i C, godziny 7:00–19:00, bezpłatne niedziele i święta, stawka Łodzianina i przyjezdnego, auta elektryczne. Ze źródłami.',
    h1: 'Strefa Płatnego Parkowania w Łodzi 2026: cennik, godziny i podstrefy',
    crumb: 'SPP Łódź – cennik i godziny',
    body: `
<p class="answer">W Łodzi za postój w Strefie Płatnego Parkowania (SPP) płacisz od poniedziałku do piątku w godzinach 7:00–19:00. W weekendy i święta parkowanie jest bezpłatne. Pierwsza godzina kosztuje od 5,00 zł (podstrefy B i C, Łodzianin) do 6,90 zł (podstrefa A, przyjezdny).</p>

<h2>Godziny działania strefy</h2>
<p>Strefa działa w dni robocze od 7:00 do 19:00. Te godziny obowiązują od zmian wprowadzonych uchwałą z 15 stycznia 2025 r.; wcześniej płaciło się w godzinach 8:00–18:00. Miasto uzasadniło wydłużenie tym, że wiele firm i biur w centrum pracuje w innych godzinach niż klasyczne 8–16, więc auta stoją przy ulicach także później.</p>
<p>Postój przed 7:00 i po 19:00 jest bezpłatny. Jeśli zaparkujesz o 6:30 i odjedziesz o 10:15, płacisz tylko za czas od 7:00 do 10:15, czyli 3 godziny i 15 minut.</p>

<h2>Czy w niedzielę i w święta parkowanie w Łodzi jest płatne?</h2>
<p>Nie. W soboty, niedziele i święta ustawowo wolne od pracy postój w strefie jest bezpłatny. Od 2025 r. dniem wolnym jest też Wigilia (24 grudnia), co wynika ze zmiany ustawy z dnia 18 stycznia 1951 r. o dniach wolnych od pracy.</p>
<p>W 2026 r. bezpłatne są więc m.in. te dni robocze: 1 stycznia, 6 stycznia, 6 kwietnia (Poniedziałek Wielkanocny), 1 maja, 4 czerwca (Boże Ciało), 11 listopada, 24 i 25 grudnia. Pozostałe święta (3 maja, 15 sierpnia, 1 listopada, 26 grudnia) wypadają w 2026 r. w weekend.</p>

<h2>Cennik SPP Łódź 2026</h2>
<p>Opłata rośnie z każdą z pierwszych trzech godzin, a od 4. godziny wraca do stawki za pierwszą godzinę. Dzięki temu krótki postój jest stosunkowo tani, a całodzienny – odczuwalnie droższy. Stawki zależą od podstrefy i od tego, czy płacisz jako Łodzianin, czy jako przyjezdny.</p>
${RATE_TABLE}
<p>Pełny dzień (7:00–19:00, 12 godzin) kosztuje w podstrefie A 75,80 zł dla Łodzianina i 87,00 zł dla przyjezdnego, a w podstrefach B i C – 63,20 zł i 75,80 zł. Za niepełną godzinę płacisz proporcjonalnie do minut; aplikacje i parkomaty mogą stosować minimalny czas postoju i własne zaokrąglenia.</p>

<h2>Podstrefy A, B i C</h2>
<ul>
<li><strong>Podstrefa A</strong> – ścisłe centrum: m.in. ul. Piotrkowska, okolice Parku Moniuszki i Galerii Łódzkiej. Najdroższa część strefy.</li>
<li><strong>Podstrefa B</strong> – pozostała część Śródmieścia. Według miasta strefa obejmuje obszar powyżej trasy W-Z od al. Włókniarzy do ul. Kopcińskiego, a poniżej trasy W-Z sięga do ul. Kilińskiego, z osiedlami w rejonie ul. Tymienieckiego i ul. Tylnej. Od października 2025 r. do strefy należy też Radiostacja.</li>
<li><strong>Podstrefa C</strong> – Bałucki Rynek. Stawki jak w podstrefie B.</li>
</ul>
<p>Granice strefy zmieniały się kilka razy, ostatnio uchwałą nr XXV/717/25 z 17 grudnia 2025 r., która dodała kolejne ulice. Rozstrzygające jest oznakowanie na miejscu: znak D-44 „strefa płatnego parkowania” na wjeździe do strefy i D-45 na wyjeździe. Mapę strefy publikuje Zarząd Dróg i Transportu (ZDiT).</p>

<h2>Łodzianin czy przyjezdny?</h2>
<p>${LODZIANIN} Różnica wynosi około 1 zł za godzinę: w podstrefie A Łodzianin płaci za pierwszą godzinę 6,00 zł, a przyjezdny 6,90 zł. Przy 20 dniach parkowania w miesiącu po 8 godzin w podstrefie A różnica to ponad 1800 zł rocznie.</p>

<h2>Kto nie płaci?</h2>
<ul>
<li><strong>Samochody elektryczne</strong> – pojazdy elektryczne w rozumieniu art. 2 pkt 12 ustawy z dnia 11 stycznia 2018 r. o elektromobilności i paliwach alternatywnych są zwolnione z opłat na podstawie art. 13 ust. 3 ustawy z dnia 21 marca 1985 r. o drogach publicznych. Hybrydy, także plug-in, płacą.</li>
<li><strong>Posiadacze abonamentu</strong> – w zakresie, który obejmuje abonament (zobacz <a href="/abonament-mieszkanca-lodz">abonament mieszkańca</a>).</li>
<li>Inne zwolnienia (np. dla pojazdów służb) wynikają z art. 13 ust. 3 ustawy o drogach publicznych i uchwały Rady Miejskiej.</li>
</ul>

<h2>Jak i kiedy zapłacić?</h2>
<p>Opłatę wnosi się w parkomacie albo w aplikacji mobilnej niezwłocznie, nie później niż w ciągu 5 minut od zaparkowania. Bilet musi być wykupiony na właściwy numer rejestracyjny i na właściwą podstrefę. Brak opłaty lub przekroczenie opłaconego czasu oznacza opłatę dodatkową 300 zł – opisujemy ją w poradniku <a href="/oplata-dodatkowa-300-zl">opłata dodatkowa 300 zł: jak się odwołać</a>.</p>

${TOOL}
${src('<a href="https://lodz.pl/artykul/zmiany-w-strefie-platnego-parkowania-w-lodzi-taniej-dla-lodzian-nowy-obszar-godziny-i-ceny-65706/">Łódź.pl, 14.01.2025</a> (godziny, obszar, stawka Łodzianina w podstrefie A); <a href="https://uml.lodz.pl/komunikacja-i-transport/kierowca/parkowanie-platne/podstawy-prawne/">UMŁ – podstawy prawne</a> (' + LAW.uchwala + '); <a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19850140060">' + LAW.udp + '</a>; <a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20180000317">' + LAW.elektro + '</a>; <a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19510040028">' + LAW.swieta + '</a>.')}
`
  },
  {
    slug: 'oplata-dodatkowa-300-zl',
    type: 'article',
    title: 'Opłata dodatkowa 300 zł SPP Łódź – jak się odwołać',
    description: 'Dostałeś 300 zł opłaty dodatkowej w SPP Łódź? Kiedy powstaje, ile masz czasu, jak napisać wniosek do ZDiT, jakie dowody dołączyć i co, jeśli nie zapłacisz.',
    h1: 'Opłata dodatkowa 300 zł w SPP Łódź: kiedy powstaje i jak się odwołać',
    crumb: 'Opłata dodatkowa 300 zł',
    body: `
<p class="answer">Za brak ważnego biletu w łódzkiej Strefie Płatnego Parkowania ZDiT nalicza opłatę dodatkową 300 zł, płatną w terminie z raportu z kontroli (14 dni). Jeśli zapłaciłeś za postój albo nie musiałeś płacić, złóż do ZDiT wniosek o wyjaśnienie powstania opłaty dodatkowej i dołącz dowody.</p>

<h2>Kiedy powstaje opłata dodatkowa?</h2>
<p>Opłata dodatkowa powstaje z mocy prawa, gdy postój w strefie nie jest opłacony albo gdy opłacony czas się skończył (art. 13f ustawy z dnia 21 marca 1985 r. o drogach publicznych). Jej wysokość – 300 zł – ustala Rada Miejska w Łodzi w uchwale o strefie. Kontroler zostawia lub wysyła raport z kontroli z numerem, kwotą, terminem zapłaty i numerem rachunku. Każda opłata ma własne subkonto, więc wpłacaj na rachunek z raportu.</p>
<p>Najczęstsze powody to: brak biletu, bilet kupiony później niż 5 minut po zaparkowaniu, bilet na inną podstrefę, przekroczony czas oraz pomyłka w numerze rejestracyjnym (np. wybrany w aplikacji drugi samochód albo „0” zamiast „O”).</p>

<h2>Czy to mandat? Czy można się odwołać?</h2>
<p>To nie jest mandat ani decyzja administracyjna, tylko opłata o charakterze publicznoprawnym. Dlatego nie ma klasycznego „odwołania”. Urząd Miasta Łodzi wskazuje, że po otrzymaniu raportu można złożyć do ZDiT <strong>wniosek o wyjaśnienie powstania opłaty dodatkowej</strong>. Od odpowiedzi ZDiT nie przysługuje dalsza droga odwoławcza. Formalne środki – zarzuty w sprawie egzekucji administracyjnej – są dostępne dopiero po doręczeniu odpisu tytułu wykonawczego.</p>

<h2>Jak złożyć wniosek do ZDiT – krok po kroku</h2>
<ol>
<li><strong>Zbierz dowody.</strong> Potwierdzenie płatności z aplikacji lub parkomatu (z godziną i numerem transakcji), historia postojów, wyciąg z konta, zdjęcia (np. niedziałającego parkomatu), kopia dowodu rejestracyjnego, abonament lub karta parkingowa.</li>
<li><strong>Opisz stan faktyczny.</strong> Podaj numer raportu, datę, godzinę i miejsce kontroli, numer rejestracyjny i krótko wyjaśnij, dlaczego opłata nie powinna powstać. Trzymaj się faktów i dat.</li>
<li><strong>Wskaż podstawę.</strong> Opłata dodatkowa jest pobierana za nieuiszczenie opłaty (art. 13f ustawy o drogach publicznych). Jeśli opłata była wniesiona – np. na błędny numer rejestracyjny – albo pojazd był zwolniony (np. elektryczny), przesłanka nie zachodzi.</li>
<li><strong>Złóż wniosek.</strong> Listownie lub osobiście w kancelarii: Zarząd Dróg i Transportu, ul. J. Tuwima 36, 90-002 Łódź. Elektronicznie: na adres do e-Doręczeń ZDiT (aktualny adres podaje BIP ZDiT). Zachowaj potwierdzenie nadania.</li>
<li><strong>Pilnuj terminu.</strong> Złożenie wniosku nie oznacza, że termin zapłaty z raportu przestaje biec. Jeśli ZDiT nie uwzględni wniosku przed terminem, rozważ zapłatę, aby uniknąć kosztów egzekucji.</li>
</ol>

<h2>Kiedy wniosek ma największe szanse?</h2>
<ul>
<li><strong>Omyłka w numerze rejestracyjnym</strong> – opłata za postój faktycznie wpłynęła do miasta, tylko na błędny numer. Dołącz potwierdzenie transakcji i dowód, że drugi pojazd nie stał wtedy w strefie.</li>
<li><strong>Bilet kupiony w ciągu 5 minut od zaparkowania</strong> – kontrola mogła odbyć się, zanim informacja z aplikacji trafiła do systemu.</li>
<li><strong>Zwolnienie lub abonament</strong> – pojazd elektryczny, ważny abonament obejmujący to miejsce, uprawnienie karty parkingowej.</li>
<li><strong>Awaria parkomatu</strong> – słabsza podstawa, bo zwykle da się zapłacić w innym parkomacie lub w aplikacji. Opisz, dlaczego nie było to możliwe, i dołącz zdjęcia.</li>
</ul>
<p>Według relacji medialnych ZDiT podkreśla, że nie ma kompetencji do uznawania szczególnych okoliczności osobistych – liczą się dowody wniesienia opłaty lub zwolnienia.</p>

<h2>Co, jeśli nie zapłacę?</h2>
<p>Po upływie terminu miasto wysyła upomnienie, a następnie może wystawić tytuł wykonawczy i prowadzić egzekucję administracyjną. Do 300 zł dochodzą wtedy koszty upomnienia i egzekucji. Na tym etapie można wnieść zarzuty w sprawie egzekucji – zwykle w terminie liczonym od doręczenia odpisu tytułu wykonawczego, który jest wskazany w pouczeniu.</p>

<h2>Gotowy wzór pisma</h2>
<p>Na stronie głównej znajdziesz <a href="/#wniosek">generator wniosku do ZDiT</a>: wybierasz podstawę (omyłka w numerze, bilet w chwili kontroli, zwolnienie lub abonament, awaria parkomatu), wpisujesz dane z raportu i dostajesz pismo A4 w PDF z listą załączników i terminem 14 dni. Podgląd jest bezpłatny, pełny plik PDF kosztuje ${SITE.pdfPrice.replace('.', ',')} zł.</p>
<p>Generator tworzy wzór pisma i nie jest poradą prawną. W skomplikowanej sprawie skorzystaj z pomocy prawnika lub miejskiego rzecznika konsumentów.</p>

${TOOL}
${src('<a href="https://uml.lodz.pl/komunikacja-i-transport/kierowca/parkowanie-platne/">Urząd Miasta Łodzi – parkowanie płatne: raport z kontroli, opłata dodatkowa, egzekucja</a>; <a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU19850140060">' + LAW.udp + ', art. 13f</a>; <a href="https://uml.lodz.pl/komunikacja-i-transport/kierowca/parkowanie-platne/podstawy-prawne/">' + LAW.uchwala + '</a>.')}
`
  },
  {
    slug: 'abonament-mieszkanca-lodz',
    type: 'article',
    title: 'Abonament mieszkańca SPP Łódź 2026 – 365 zł na rok',
    description: 'Abonament mieszkańca strefy w Łodzi kosztuje 365 zł rocznie. Kto może go kupić, kiedy się opłaca, abonament kwartalny i jak liczyć, czy to dla Ciebie.',
    h1: 'Abonament mieszkańca strefy w Łodzi: 365 zł na rok – kiedy się opłaca',
    crumb: 'Abonament mieszkańca',
    body: `
<p class="answer">Abonament mieszkańca Strefy Płatnego Parkowania w Łodzi kosztuje 365 zł za rok, czyli 1 zł dziennie, i dotyczy jednego wskazanego pojazdu. Mogą go kupić wyłącznie mieszkańcy obszaru strefy; opłaca się już przy kilku dniach parkowania w roku.</p>

<h2>Ile kosztuje abonament?</h2>
<p>Od zmian wprowadzonych w 2025 r. abonament mieszkańca strefy kosztuje 365 zł rocznie (wcześniej 240 zł). Dla porównania: miasto podało, że abonament kwartalny dla całej Strefy Płatnego Parkowania kosztuje 1000 zł, a dla podstrefy B – 700 zł. Abonament mieszkańca jest więc wielokrotnie tańszy, ale dostępny tylko dla osób, które mieszkają w strefie.</p>

<h2>Kto może kupić abonament mieszkańca?</h2>
<ul>
<li>osoba mieszkająca na obszarze Strefy Płatnego Parkowania,</li>
<li>na jeden wskazany pojazd (numer rejestracyjny),</li>
<li>na warunkach z uchwały Rady Miejskiej w Łodzi – m.in. dotyczących tytułu do pojazdu i rozliczania podatku.</li>
</ul>
<p>Zasady przyznawania abonamentu były przedmiotem sporu. Rzecznik Praw Obywatelskich zwracał uwagę na wykluczenie mieszkańców korzystających z aut służbowych lub leasingowanych, a uchwała nr XXV/717/25 z 17 grudnia 2025 r. wprowadziła m.in. możliwość wykupienia przez mieszkańca abonamentu na jeden pojazd służbowy. Przed zakupem sprawdź aktualne warunki w ZDiT – mogą wymagać dokumentów potwierdzających miejsce zamieszkania i prawo do pojazdu.</p>

<h2>Kiedy abonament się opłaca? Przykład</h2>
<p>Załóżmy, że mieszkasz w podstrefie B i jako Łodzianin parkujesz pod domem w dni robocze od 7:00 do 9:00, zanim odjedziesz do pracy. Dwie godziny kosztują 5,00 zł + 6,00 zł = 11,00 zł dziennie. Abonament za 365 zł zwraca się już po 34 takich dniach (365 ÷ 11 = 33,2, zaokrąglając w górę). Przy 20 dniach w miesiącu wydałbyś na bilety 2640 zł rocznie, czyli o 2275 zł więcej niż za abonament.</p>
<p>Jeśli parkujesz w strefie cały dzień, różnica jest jeszcze większa: pełny dzień w podstrefie B kosztuje Łodzianina 63,20 zł, więc abonament zwraca się po 6 dniach.</p>
<p>Ogólna zasada: abonament opłaca się od dnia, w którym łączny koszt biletów w roku przekroczy 365 zł. Liczba dni = 365 ÷ dzienny koszt biletów, zaokrąglona w górę. Kalkulator na stronie głównej liczy to automatycznie dla Twoich godzin postoju.</p>

<h2>Ile wydasz w roku: bilety czy abonament?</h2>
<p>Dla porównania roczny koszt biletów przy 20 dniach parkowania w miesiącu (240 dni w roku), stawka Łodzianina:</p>
<ul>
<li>podstrefa B, 2 godziny dziennie (11,00 zł): 2640 zł rocznie,</li>
<li>podstrefa B, cały dzień 7:00–19:00 (63,20 zł): 15 168 zł rocznie,</li>
<li>podstrefa A, 8 godzin dziennie (51,80 zł): 12 432 zł rocznie.</li>
</ul>
<p>Abonament kwartalny dla całej strefy (1000 zł) to około 4000 zł rocznie, a abonament mieszkańca – 365 zł. Jeśli więc mieszkasz w strefie i parkujesz pod domem regularnie, abonament mieszkańca jest najtańszą opcją; jeśli tylko dojeżdżasz do pracy w centrum, porównaj bilety z abonamentem kwartalnym albo z dojazdem komunikacją miejską.</p>

<h2>Abonament a stawka Łodzianina</h2>
<p>Jeśli nie mieszkasz w strefie, abonament mieszkańca nie jest dla Ciebie, ale nadal możesz płacić niższą stawkę Łodzianina. ${LODZIANIN} W podstrefie A różnica między stawką przyjezdnego a Łodzianina to 0,90–1,20 zł za każdą godzinę.</p>

<h2>Jak kupić abonament?</h2>
<ol>
<li>Sprawdź, czy Twój adres leży w obszarze strefy (mapa ZDiT).</li>
<li>Przygotuj dane: numer rejestracyjny, dowód rejestracyjny, dokument potwierdzający miejsce zamieszkania.</li>
<li>Złóż wniosek w ZDiT (ul. J. Tuwima 36, Łódź) lub przez internetowy system abonamentów SPP prowadzony przez miasto.</li>
<li>Pamiętaj o dacie końca ważności – po jej upływie postój znów wymaga biletu.</li>
</ol>

<h2>Na co uważać?</h2>
<ul>
<li>Abonament obejmuje określony obszar i pojazd – postój innym autem lub poza obszarem ważności wymaga biletu.</li>
<li>Abonament nie zwalnia z przepisów o zatrzymaniu i postoju (np. zakaz postoju, koperty dla osób z niepełnosprawnościami).</li>
<li>Przy kontroli liczy się zapis w systemie – sprawdź, czy numer rejestracyjny w abonamencie jest wpisany bezbłędnie.</li>
</ul>

${TOOL}
${src('<a href="https://lodz.pl/artykul/zmiany-w-strefie-platnego-parkowania-w-lodzi-taniej-dla-lodzian-nowy-obszar-godziny-i-ceny-65706/">Łódź.pl, 14.01.2025</a> (abonament kwartalny 1000 zł / 700 zł, stawka Łodzianina); <a href="https://uml.lodz.pl/komunikacja-i-transport/kierowca/parkowanie-platne/podstawy-prawne/">' + LAW.uchwala + '</a>; <a href="https://bip.brpo.gov.pl/pl/content/rpo-lodz-abonament-parkingowy-auta-sluzbowe">Rzecznik Praw Obywatelskich – abonament parkingowy w Łodzi a auta służbowe</a>.')}
`
  },
  {
    slug: 'o-serwisie',
    type: 'webpage',
    title: 'O serwisie parkowanielodz.pl – kto go prowadzi i kontakt',
    description: 'Kto prowadzi parkowanielodz.pl, skąd bierzemy stawki i przepisy SPP Łódź, jak liczymy koszt postoju, kontakt e-mail i zastrzeżenie: to nie jest porada prawna.',
    h1: 'O serwisie',
    crumb: 'O serwisie',
    body: `
<p class="answer">parkowanielodz.pl to niezależny kalkulator kosztów postoju w Strefie Płatnego Parkowania w Łodzi i generator wniosku do Zarządu Dróg i Transportu w sprawie opłaty dodatkowej 300 zł. Serwis prowadzi ${SITE.operator}.</p>

<h2>Kto prowadzi serwis</h2>
<p>Serwis prowadzi <strong>${SITE.operator}</strong>, Łódź. Kontakt: <a href="mailto:${SITE.email}">${SITE.email}</a>. Sprawy reklamy i współpracy: <a href="/kontakt">strona kontaktowa</a>.</p>
<p>Serwis nie jest powiązany z Urzędem Miasta Łodzi ani z Zarządem Dróg i Transportu w Łodzi i nie pośredniczy w opłatach za parkowanie.</p>

<h2>Skąd bierzemy dane</h2>
<p>Stawki, godziny i zasady pochodzą z ${LAW.uchwala}, z ${LAW.udp} (art. 13, 13b, 13f) oraz z informacji Urzędu Miasta Łodzi. Pełna lista źródeł znajduje się na dole strony głównej. Stan prawny sprawdziliśmy na dzień ${plDate(SITE.lawDate)}. Jeśli zauważysz nieaktualną stawkę lub błąd, napisz – poprawimy go.</p>

<h2>Jak liczymy</h2>
<p>Kalkulator liczy wyłącznie czas od 7:00 do 19:00 w dni robocze, pomija soboty, niedziele i święta ustawowe (w tym Wigilię od 2025 r.), a niepełną godzinę rozlicza proporcjonalnie do minut. Szczegóły i dwa przykłady liczbowe są w sekcji <a href="/#jak-liczymy">Jak liczymy</a>.</p>

<h2>Zastrzeżenie</h2>
<p><strong>To nie jest porada prawna.</strong> Wyniki kalkulatora są szacunkowe – aplikacje i parkomaty mogą stosować minimalny czas postoju i własne zaokrąglenia. Generator tworzy wzór pisma; nie gwarantujemy anulowania opłaty dodatkowej. Przed parkowaniem lub złożeniem wniosku sprawdź aktualne zasady w ZDiT.</p>

<h2>Płatności i reklamy</h2>
<p>Kalkulator, poradniki i podgląd wniosku są bezpłatne. Płatny jest wyłącznie plik PDF wniosku (${SITE.pdfPrice.replace('.', ',')} zł, BLIK przez Stripe). Na stronie głównej wyświetlamy oznaczony baner partnerski (link sponsorowany). Zasady przetwarzania danych opisuje <a href="/polityka-prywatnosci">polityka prywatności</a>.</p>
`
  },
  {
    slug: 'regulamin',
    type: 'webpage',
    title: 'Regulamin serwisu parkowanielodz.pl – sprzedaż pliku PDF',
    description: 'Regulamin parkowanielodz.pl: usługi bezpłatne i płatny plik PDF wniosku do ZDiT, płatność BLIK przez Stripe, odstąpienie od umowy, reklamacje i dane sprzedawcy.',
    h1: 'Regulamin serwisu',
    crumb: 'Regulamin',
    body: `
<p class="answer">Serwis parkowanielodz.pl oferuje bezpłatny kalkulator oraz płatny plik PDF wniosku do ZDiT (${SITE.pdfPrice.replace('.', ',')} zł). Poniżej zasady korzystania, płatności, odstąpienia od umowy i reklamacji.</p>

<h2>§ 1. Usługodawca</h2>
<p>Serwis dostępny pod adresem parkowanielodz.pl prowadzi ${SITE.operator}, ${SITE.address}, e-mail: <a href="mailto:${SITE.email}">${SITE.email}</a> („Usługodawca”). Serwis nie jest powiązany z Urzędem Miasta Łodzi ani z Zarządem Dróg i Transportu w Łodzi.</p>

<h2>§ 2. Usługi</h2>
<ol>
<li>Bezpłatnie: kalkulator kosztów postoju i abonamentu w Strefie Płatnego Parkowania w Łodzi, tabela stawek, poradniki, licznik terminu i podgląd wniosku.</li>
<li>Odpłatnie: wygenerowanie pliku PDF wniosku do ZDiT w sprawie opłaty dodatkowej na podstawie danych wprowadzonych przez Użytkownika, w cenie ${SITE.pdfPrice.replace('.', ',')} zł brutto.</li>
<li>Serwis ma charakter informacyjny i nie stanowi porady prawnej. Usługodawca nie gwarantuje anulowania opłaty dodatkowej ani określonego rozstrzygnięcia ZDiT; za treść danych wprowadzonych do pisma odpowiada Użytkownik.</li>
</ol>

<h2>§ 3. Wymagania techniczne</h2>
<p>Urządzenie z dostępem do internetu, aktualna przeglądarka z włączoną obsługą JavaScript i możliwość zapisu plików PDF.</p>

<h2>§ 4. Zawarcie umowy i płatność</h2>
<p>Umowa o dostarczenie treści cyfrowej zostaje zawarta z chwilą złożenia zamówienia przyciskiem „Zamawiam z obowiązkiem zapłaty”. Płatności BLIK obsługuje zewnętrzny operator płatności (Stripe). Treść cyfrowa jest dostarczana niezwłocznie po potwierdzeniu płatności – przez udostępnienie pobrania pliku PDF w przeglądarce Użytkownika; dostęp do ponownego pobierania trwa 30 dni w tej samej przeglądarce, w której złożono zamówienie.</p>

<h2>§ 5. Odstąpienie od umowy</h2>
<p>Konsumentowi przysługuje prawo odstąpienia od umowy w terminie 14 dni. Prawo to nie przysługuje, jeżeli dostarczanie treści cyfrowej rozpoczęło się za wyraźną i uprzednią zgodą konsumenta, który został poinformowany przed rozpoczęciem świadczenia, że po jego spełnieniu utraci prawo odstąpienia od umowy, i przyjął to do wiadomości, a Usługodawca przekazał potwierdzenie zawarcia umowy (art. 38 pkt 13 ustawy z dnia 30 maja 2014 r. o prawach konsumenta). Zgodę i oświadczenie składasz przed płatnością, zaznaczając odpowiednie pola w oknie zamówienia.</p>

<h2>§ 6. Reklamacje</h2>
<p>Reklamacje, w tym dotyczące zgodności treści cyfrowej z umową, można składać na adres e-mail Usługodawcy: <a href="mailto:${SITE.email}">${SITE.email}</a>. Usługodawca odpowiada na reklamację w terminie 14 dni od jej otrzymania.</p>

<h2>§ 7. Postanowienia końcowe</h2>
<p>Do umów stosuje się prawo polskie. Konsument może skorzystać z pozasądowych sposobów rozpatrywania sporów, m.in. z pomocy miejskiego lub powiatowego rzecznika konsumentów albo Inspekcji Handlowej. Zasady przetwarzania danych określa <a href="/polityka-prywatnosci">polityka prywatności</a>.</p>
`
  },
  {
    slug: 'polityka-prywatnosci',
    type: 'webpage',
    title: 'Polityka prywatności i cookies – parkowanielodz.pl',
    description: 'Jak parkowanielodz.pl przetwarza dane: formularze tylko w przeglądarce, płatności Stripe, statystyki bez cookies, baner partnera. Twoje prawa według RODO.',
    h1: 'Polityka prywatności i informacja o cookies',
    crumb: 'Polityka prywatności',
    body: `
<p class="answer">Dane wpisane do kalkulatora i generatora wniosku zostają w Twojej przeglądarce i nie są do nas wysyłane. Serwis nie używa własnych plików cookies ani narzędzi reklamowych śledzących użytkowników.</p>

<h2>Administrator</h2>
<p>Administratorem danych jest ${SITE.operator}, Łódź, e-mail: <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
<p><strong>Czat i asystent głosowy AI.</strong> Na stronie działa czat tekstowy i głosowy AiWebLifting (aiweblifting.com). Odpowiada sztuczna inteligencja, nie człowiek, i może się mylić. Skrypt czatu ładuje się z serwera aiweblifting.com, który otrzymuje techniczne dane połączenia (np. adres IP). Czat może otrzymać adres i tytuł strony, tekst widoczny na stronie (do ok. 5000 znaków) oraz to, co napiszesz lub powiesz w czacie. Formularze i kalkulatory same nie wysyłają wpisanych danych, ale dane wyświetlone na ekranie (np. w wyniku lub podglądzie dokumentu) mogą trafić do czatu – to wyjątek od zapewnień, że dane zostają tylko w przeglądarce. Mikrofon działa tylko po Twojej zgodzie w przeglądarce. Czat zapisuje ustawienia i ostatnie wiadomości w pamięci przeglądarki (localStorage), od 30 minut do ok. 14 dni. Nie podawaj w czacie numeru PESEL, danych o zdrowiu, numerów kont ani haseł. Podstawa: art. 6 ust. 1 lit. f RODO (odpowiadanie na pytania użytkowników).</p>

<h2>Dane w formularzach</h2>
<p>Imię i nazwisko, adres, numer rejestracyjny, numer raportu z kontroli i inne dane wpisane do generatora są przetwarzane wyłącznie lokalnie w przeglądarce. Plik PDF powstaje na Twoim urządzeniu. Aby formularz nie zniknął podczas płatności, jest przechowywany w pamięci bieżącej karty (sessionStorage) i usuwany po jej zamknięciu.</p>

<h2>Płatności</h2>
<p>Płatność BLIK obsługuje Stripe jako odrębny administrator danych płatniczych. Otrzymujemy od Stripe dane transakcji (np. adres e-mail, kwotę, identyfikator płatności) w celu wykonania umowy (art. 6 ust. 1 lit. b RODO) i obowiązków podatkowych (art. 6 ust. 1 lit. c RODO). W pamięci przeglądarki (localStorage) zapisujemy tylko losowy identyfikator zamówienia i identyfikator płatności, bez danych osobowych, aby umożliwić ponowne pobranie opłaconego pliku przez 30 dni.</p>

<h2>Cookies i podobne technologie</h2>
<ul>
<li><strong>Własne cookies:</strong> serwis nie ustawia żadnych własnych cookies.</li>
<li><strong>sessionStorage:</strong> dane formularza bieżącej karty (usuwane po jej zamknięciu), aby nie zniknęły podczas płatności.</li>
<li><strong>localStorage:</strong> wyłącznie losowy identyfikator zamówienia i identyfikator płatności Stripe (bez danych osobowych) – po opłaceniu pozwalają pobrać plik ponownie przez 30 dni w tej samej przeglądarce. Przy każdym pobraniu serwer sprawdza płatność w Stripe.</li>
<li><strong>Statystyki:</strong> hosting Cloudflare może zbierać anonimowe statystyki odwiedzin (Cloudflare Web Analytics), które według Cloudflare nie używają cookies ani nie identyfikują użytkowników.</li>
<li><strong>Płatność:</strong> odbywa się na stronie Stripe, która stosuje własne cookies zgodnie ze swoją polityką prywatności.</li>
<li><strong>Baner partnera (reklama, link sponsorowany):</strong> obrazek jest pobierany z serwera partner.rankomat.pl, który widzi Twój adres IP; samo wyświetlenie obrazka nie ustawia cookies. Po kliknięciu banera partner (Rankomat) ustawia na własnej domenie cookies śledzące służące do rozliczenia poleceń, po czym przechodzisz na jego stronę i obowiązuje jego polityka prywatności. Za kliknięcie lub zakup możemy otrzymać prowizję bez dodatkowych kosztów dla Ciebie.</li>
<li><strong>Nie używamy</strong> sieci reklamowej Awin ani Google Analytics.</li>
</ul>

<h2>Hosting</h2>
<p>Dostawca hostingu (Cloudflare) może rejestrować techniczne dane połączeń (np. adres IP, czas żądania) w celu zapewnienia bezpieczeństwa serwisu (art. 6 ust. 1 lit. f RODO).</p>

<h2>Twoje prawa</h2>
<p>Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, sprzeciwu oraz skargi do Prezesa Urzędu Ochrony Danych Osobowych. W sprawach danych napisz na <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
`
  }
];
