# Nokian Tanssiasema

Nokian Tanssiaseman verkkosivusto. Sivusto on toteutettu Next.js App Routerilla ja TypeScriptillä. Julkinen sivu sisältää tuntitarjonnan, aikataulut, ajankohtaiset tapahtumat, ilmoittautumisen, gallerian ja yhteystiedot.

## Kehitys

Asenna riippuvuudet ja käynnistä kehityspalvelin:

```bash
npm install
npm run dev
```

Sivusto avautuu osoitteessa [http://localhost:3000](http://localhost:3000).

## Tarkistukset ja tuotanto

```bash
npm run lint
npm run build
npm run start
```

`npm run lighthouse` suorittaa Lighthouse CLI:n paikallista `http://localhost:3000`-osoitetta vasten. Lighthouse CLI pitää asentaa erikseen.

## Projektin rakenne

- `src/app` sisältää reitit, metatiedot, globaalit tyylit, robots-tiedoston ja sivukartan.
- `src/components` sisältää sivuston käyttöliittymän osiot.
- `src/data` sisältää aikataulut ja lakitekstit.
- `public/images` sisältää alkuperäiset kuvalähteet; `public/images/optimized` sisältää sivuston käyttämät esikäsitellyt kuvat.
- `netlify/functions` sisältää yhteydenotto- ja ilmoittautumislomakkeiden palvelintoiminnot.
- Lomakeviestit lähtevät info@-postin oman palvelimen kautta, kun ympäristömuuttuja `MAIL_SMTP_PASSWORD` (info@-postilaatikon salasana) on asetettu. Muuten ja virhetilanteissa käytetään Brevoa (`BREVO_SMTP_USER`, `BREVO_SMTP_PASSWORD`).
- Ilmoittautumisista tallennetaan varmuuskopio Netlify Blobsiin (`netlify/lib/registration-store.js`, säilytys EU:ssa). Ajastettu funktio `ilmoittautumisvarmistus` lähettää tunnin välein lähtemättä jääneet viestit uudelleen, poistaa yli 30 päivää vanhat kopiot ja lähettää aamulla klo 8 jälkeen info@-postiin koosteen edellisen päivän ilmoittautumisista.

Kuvien optimointiskripti on `optimize-images.js`; se lukee kuvalähteet `public/images`-kansiosta ja kirjoittaa tulokset `public/images/optimized`-kansioon.
