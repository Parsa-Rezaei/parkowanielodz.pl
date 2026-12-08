/* =====================================================================
   KONFIGURACJA SERWISU – jedyny plik, który edytujesz przed startem.
   NIGDY nie wpisuj tutaj kluczy Stripe (sk_…, rk_…) ani haseł –
   ten plik jest publiczny. Klucze trzymasz wyłącznie w ustawieniach
   Cloudflare Pages (Variables and Secrets).
   ===================================================================== */
window.SPP_CONFIG = Object.freeze({
  siteName: 'Kalkulator SPP Łódź',
  siteUrl: 'https://parkowanielodz.pl/',

  // Cena PDF w zł – musi być równa cenie produktu w Stripe i zmiennej EXPECTED_AMOUNT (w groszach: 999).
  price: 9.99,

  // Link płatności Stripe (Payment Link, tylko BLIK), np. 'https://buy.stripe.com/abc123'.
  // Pusty = sprzedaż wyłączona (na localhost / 127.0.0.1 działa tryb demonstracyjny).
  paymentUrl: 'https://buy.stripe.com/9B6fZjca79wVdzs4B183C04',

  // Weryfikacja płatności po stronie serwera (functions/api/verify.js na Cloudflare Pages).
  verifyEndpoint: '/api/verify',

  // Partner / reklama. Puste pola = neutralne pole „Miejsce dla partnera – kontakt”.
  partner: Object.freeze({
    name: '',   // nazwa partnera, np. prawdziwy parking strzeżony, z którym masz umowę
    text: '',   // krótki opis oferty partnera
    url: ''     // link partnerski (https://…)
  }),
  // Baner partnerski (obrazek + link). Pusty url = baner ukryty.
  banner: Object.freeze({
    url: 'https://partner.rankomat.pl/tracking/click/831e334deed6193d6366599ba245e49f',
    img: 'https://partner.rankomat.pl/tracking/media/831e334deed6193d6366599ba245e49f',
    alt: 'Porownaj ceny OC/AC w Rankomat',
    width: 750,
    height: 200
  }),
  // Kontakt w sprawie współpracy reklamowej (https:// lub mailto:).
  adContactUrl: 'mailto:parsa.rezaei.2014@gmail.com?subject=Reklama%20-%20Kalkulator%20SPP%20%C5%81%C3%B3d%C5%BA',

  // Dane sprzedawcy do regulaminu i polityki prywatności.
  seller: Object.freeze({
    name: 'Mohammad Parsa Rezaei',
    address: 'ul. Politechniki 3B, pok. 717, 93-590 Łódź',
    email: 'parsa.rezaei.2014@gmail.com',
    nip: ''
  })
});
