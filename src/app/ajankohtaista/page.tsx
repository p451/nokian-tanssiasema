import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import Ajankohtaista from '@/components/Ajankohtaista';
import PageCta from '@/components/PageCta';

const description =
  'Nokian Tanssiaseman ajankohtaiset: Tanssin taikaa -näytös 16.1.2027, kevätkauden alku 11.1.2027, uudet tunnit, kurssit ja kevätnäytös.';

export const metadata: Metadata = {
  title: 'Ajankohtaista',
  description,
  alternates: {
    canonical: 'https://nokiantanssiasema.fi/ajankohtaista'
  },
  openGraph: {
    title: 'Ajankohtaista | Nokian Tanssiasema',
    description,
    url: 'https://nokiantanssiasema.fi/ajankohtaista',
    locale: 'fi_FI',
    type: 'website'
  }
};

export default function AjankohtaistaPage() {
  return (
    <main className="pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumb
          items={[
            { name: 'Etusivu', url: 'https://nokiantanssiasema.fi' },
            { name: 'Ajankohtaista', url: 'https://nokiantanssiasema.fi/ajankohtaista' }
          ]}
        />
      </div>
      <div className="px-4">
        <Ajankohtaista asPageHeading />
      </div>
      <PageCta />
    </main>
  );
}
