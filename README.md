# Investicioni klub studenata FON-a, sajt

Statički sajt (HTML, CSS i JavaScript, bez instalacije i bez build koraka). Otvori `index.html` u pregledaču
ili pokreni lokalni server: `python3 -m http.server 8000` pa otvori http://localhost:8000.

## Struktura

```
index.html              sav sadržaj stranice (tekstovi, tim, sponzori, linkovi)
favicon.ico             ikonica u kartici pregledača (mora ostati u korenu)
apple-touch-icon.png    ikonica za iPhone/iPad početni ekran (mora ostati u korenu)
robots.txt              pravila za pretraživače (mora ostati u korenu)
sitemap.xml             mapa sajta za Google (mora ostati u korenu)
.nojekyll               prazan fajl, ubrzava objavu na GitHub Pages-u (ne briši)
css/
  style.css             svi stilovi
js/
  main.js               galerija (lista GALLERY na vrhu), meni, FAQ, animacije
assets/
  brend/                logo, favicon-i i slika za deljenje linka (og-image.png)
  fonts/                font Inter (sopstveni, bez Google Fonts) i njegova licenca
  tim/                  fotografije članova tima (originali)
  sponzori/             logoi sponzora (originali)
  galerija/             fotografije za galeriju (01.jpg, 02.jpg, ...), a u mala/ njihove sličice
  slike/                ostale slike sajta (naslovna, benefiti, FAQ)
  opt/                  AVIF i WebP verzije svih slika. Pravi se automatski, ne menja se ručno
tools/
  optimize-images.py    pravi sadržaj foldera assets/opt/ i sličice za galeriju
```

Na GitHub Pages-u u korenu repozitorijuma mora da postoji i fajl `CNAME` (domen), koji nije deo ovog foldera. Ne briši ga.

## Najčešće izmene

**Promena fotografije člana tima.** Zameni fajl u `assets/tim/` istim imenom (portret 4:5, oko 900×1125 px, JPG).

**Novi član tima.** U `index.html` pronađi sekciju `id="tim"`, kopiraj jedan blok `<article class="person reveal">`,
promeni ime, sektor, putanju slike i linkove.

**Vraćanje kartice „Logistika i projekti".** U `index.html` je kartica sklonjena u HTML komentar sa uputstvom.
Obriši komentar, upiši ime, sliku i linkove, i u `css/style.css` obriši pravila
`.person:nth-child(6)` i `.person:nth-child(7)`.

**Nova fotografija u galeriji.** Ubaci JPG u `assets/galerija/` (najviše ~1280 px po dužoj strani), pokreni `python3 tools/optimize-images.py` i dodaj red
`{ src: "assets/galerija/13.jpg", alt: "kratak opis" }` u listu `GALLERY` na vrhu `js/main.js`.
Redosled u listi je redosled u galeriji, a prvih 5 se vidi u mreži na računaru.

**Sponzori.** Logoi su u `assets/sponzori/` (PNG sa providnom pozadinom), a spisak je u `index.html`, u listi `class="logos"`.

**Društvene mreže.** Linkovi su u `index.html`, uz svaku osobu i u futeru.

## Slike

Za svaku fotografiju sajt koristi tri formata (AVIF, WebP i JPEG). Originali su u `assets/<folder>/`, a generisane verzije u `assets/opt/`.
Posle dodavanja ili zamene slike pokreni `python3 tools/optimize-images.py` (potreban je `pip install pillow`), pa u `index.html` (ili `js/main.js` za galeriju) koristi isto ime kao original.

## Objava (GitHub Pages)

Sajt je na GitHub Pages-u, domen https://investicioniklub.rs. Ubaci fajlove iz foldera u repozitorijum preko postojećih, `index.html` mora da bude u korenu.
Ne briši fajl `CNAME` iz repozitorijuma, inače domen prestaje da radi.
GitHub Pages ne podržava `.htaccess` ni prilagođena zaglavlja; sam kompresuje tekst i kešira oko 10 minuta.

## Sigurnost i pretraga

- Sigurnosna politika sadržaja (CSP) je u `<head>` fajla `index.html`: dozvoljava samo sadržaj sa sopstvenog domena. Ako dodaš tuđu skriptu ili font (analitika, ugrađeni video), dodaj njen domen u tu politiku, inače će je pregledač blokirati.
- Fontovi su na sopstvenom domenu (`assets/fonts/`), bez Google Fonts.
- Za pretraživače: `robots.txt` i `sitemap.xml` su u korenu. Posle objave prijavi `sitemap.xml` u Google Search Console.
