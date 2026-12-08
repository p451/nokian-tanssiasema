// Ajankohtaista-osio: käytetään etusivun aikataulussa sekä omalla /ajankohtaista-sivullaan.
import Link from 'next/link';

type AjankohtaistaProps = {
  /** Omalla sivullaan otsikko on sivun pääotsikko (h1). */
  asPageHeading?: boolean;
};

const Ajankohtaista = ({ asPageHeading = false }: AjankohtaistaProps) => {
  const Heading = asPageHeading ? 'h1' : 'h2';
  return (
  <section
    id="ajankohtaista"
    className="mx-auto mt-12 mb-0 max-w-6xl rounded-2xl border border-stone-200 bg-[#FAF8F5] px-4 py-10 shadow-sm sm:px-6"
    style={{ scrollMarginTop: '110px' }}
  >
    <Heading className="heading_h2 mb-8 text-center text-charcoal">Ajankohtaista</Heading>

    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
        <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">16.1.2027</p>
        <h3 id="tanssin-taikaa" className="mb-3 scroll-mt-28 text-xl font-bold text-charcoal">❄️ TANSSIN TAIKAA ❄️</h3>
        <p className="mb-3 font-semibold text-charcoal">
          Tanssin ja musiikin yhteinen juhla Kerholassa klo 13.00 ja 15.30
        </p>
        <p className="mb-4 text-sm text-charcoal/80">
          Tervetuloa nauttimaan Tanssiaseman ja Musiikkikoulu Josetten yhteisestä oppilasnäytöksestä ❤️
        </p>
        <details className="mb-4 text-sm text-charcoal/80">
          <summary className="cursor-pointer font-semibold text-accent-primary underline underline-offset-2">
            Lue lisää lipuista ja esiintyvistä ryhmistä
          </summary>
          <div className="space-y-3 pt-3">
            <ul className="list-disc space-y-1 pl-5">
              <li>Lipunmyynti alkaa maanantaina 7.12.2026.</li>
              <li>Lippuja myydään tanssituntien aikana Tanssiasemalla.</li>
              <li>Maksu MobilePaylla tai käteisellä; mieluiten tasaraha, kiitos 🫶🏻</li>
              <li>Lipun hinta on 12 €. Alle 3-vuotiaat pääsevät maksutta.</li>
            </ul>
            <p>
              Huomio: Tanssiaseman lastentanssi, alkeisbaletti, breikin alkeet ja aikuisryhmät eivät esiinny näytöksessä.
            </p>
          </div>
        </details>
      </article>

      <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
        <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">11.1.2027</p>
        <h3 className="mb-3 text-xl font-bold text-charcoal">Kevätkausi alkaa</h3>
        <p className="mb-4 text-sm text-charcoal/80">Kevätkauden tunnit alkavat maanantaina 11.1.2027.</p>
        <Link href="/#register" className="btn btn_accent_solid mt-auto w-full">
          <span>Katso tuntitarjonta ja ilmoittaudu</span>
          <span aria-hidden="true">→</span>
        </Link>
      </article>

      <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
        <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">Uusi tunti · tiistaisin</p>
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-xl font-bold text-charcoal">Showtanssi aikuiset edistyneet</h3>
          <span className="rounded-full bg-accent-primary/15 px-3 py-1 text-xs font-bold text-accent-primary">Uusi</span>
        </div>
        <p className="mb-1 font-semibold text-charcoal">Klo 18.45–19.45</p>
        <p className="mb-4 text-sm text-charcoal/80">Opettajana Karita Suova.</p>
        <Link href="/#register" className="btn btn_accent_solid mt-auto w-full">
          <span>Ilmoittaudu Karitan tunnille</span>
          <span aria-hidden="true">→</span>
        </Link>
      </article>

      <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
        <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">13.1.–10.2.2027</p>
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-xl font-bold text-charcoal">Heels aikuiset</h3>
          <span className="rounded-full bg-accent-primary/15 px-3 py-1 text-xs font-bold text-accent-primary">Kurssi</span>
        </div>
        <p className="mb-1 font-semibold text-charcoal">5 kerran kurssi · klo 19.15–20.15</p>
        <p className="mb-4 text-sm text-charcoal/80">Kurssin hinta 65 €.</p>
        <Link href="/#register" className="btn btn_accent_solid mt-auto w-full">
          <span>Ilmoittaudu Heels-kurssille</span>
          <span aria-hidden="true">→</span>
        </Link>
      </article>

      <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
        <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">6.2., 13.2., 20.2., 27.2. ja 13.3.2027</p>
        <h3 className="mb-3 text-xl font-bold text-charcoal">K-POP · 8–11 v ja 12–15 v</h3>
        <p className="mb-4 text-sm text-charcoal/80">
          Laulu ja tanssi kahdelle ikäryhmälle. Laulu 100 €, tanssi 65 € tai molemmat 140 €.
        </p>
        <Link href="/#register" className="btn btn_accent_solid mt-auto w-full">
          <span>Katso aikataulu ja ilmoittaudu</span>
          <span aria-hidden="true">→</span>
        </Link>
      </article>

      <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
        <p className="mb-2 text-sm font-semibold tracking-wide text-accent-primary">23.5.2027</p>
        <h3 className="mb-3 text-xl font-bold text-charcoal">Kevätnäytös</h3>
        <p className="font-semibold text-charcoal">Pirkkala-sali</p>
        <p className="mb-4 text-sm text-charcoal/80">Urheilutie 7, Pirkkala</p>
      </article>
    </div>
  </section>
  );
};

export default Ajankohtaista;
