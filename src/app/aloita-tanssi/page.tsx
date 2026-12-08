import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import ClassOffering from '@/components/ClassOffering';
import PageCta from '@/components/PageCta';

const description =
  'Aloita tanssi Nokian Tanssiasemalla. Tutustu lajeihin – lastentanssi, baletti, showtanssi, nykytanssi, dance mix, commercial, breakdance ja heels – ja ilmoittaudu tunnille.';

export const metadata: Metadata = {
  title: 'Aloita tanssi nyt',
  description,
  alternates: {
    canonical: 'https://nokiantanssiasema.fi/aloita-tanssi'
  },
  openGraph: {
    title: 'Aloita tanssi nyt | Nokian Tanssiasema',
    description,
    url: 'https://nokiantanssiasema.fi/aloita-tanssi',
    locale: 'fi_FI',
    type: 'website'
  }
};

export default function AloitaTanssiPage() {
  return (
    <main>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumb
          items={[
            { name: 'Etusivu', url: 'https://nokiantanssiasema.fi' },
            { name: 'Aloita tanssi nyt', url: 'https://nokiantanssiasema.fi/aloita-tanssi' }
          ]}
        />
        <div className="mt-6 space-y-4 text-center">
          <h1 className="heading_h1">Aloita tanssi nyt</h1>
          <p className="paragraph_large leading-relaxed">
            Nokian Tanssiasema on taiteen perusopetusta tarjoava tanssikoulu, jonka juuret ulottuvat
            vuoteen 1963. Tunteja on lapsille, nuorille ja aikuisille – aloittelijoista edistyneisiin.
            Valitse laji alta ja ilmoittaudu mukaan.
          </p>
        </div>
      </div>
      <ClassOffering />
      <PageCta
        links={[
          { href: '/aikataulu', label: 'Aikataulu' },
          { href: '/ajankohtaista', label: 'Ajankohtaista' },
          { href: '/hinnasto', label: 'Hinnasto' }
        ]}
      />
    </main>
  );
}
