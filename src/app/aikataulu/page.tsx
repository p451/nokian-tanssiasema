import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import Schedule from '@/components/Schedule';
import PageCta from '@/components/PageCta';

const description =
  'Nokian Tanssiaseman kevään 2027 tuntiaikataulu: baletti, lastentanssi, showtanssi, nykytanssi, breakdance, heels ja K-POP viikonpäivittäin.';

export const metadata: Metadata = {
  title: 'Aikataulu',
  description,
  alternates: {
    canonical: 'https://nokiantanssiasema.fi/aikataulu'
  },
  openGraph: {
    title: 'Aikataulu | Nokian Tanssiasema',
    description,
    url: 'https://nokiantanssiasema.fi/aikataulu',
    locale: 'fi_FI',
    type: 'website'
  }
};

export default function AikatauluPage() {
  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumb
          items={[
            { name: 'Etusivu', url: 'https://nokiantanssiasema.fi' },
            { name: 'Aikataulu', url: 'https://nokiantanssiasema.fi/aikataulu' }
          ]}
        />
        <h1 className="heading_h1 mt-6 text-center">Aikataulu</h1>
      </div>
      <Schedule />
      <PageCta
        links={[
          { href: '/aloita-tanssi', label: 'Tutustu lajeihin' },
          { href: '/ajankohtaista', label: 'Ajankohtaista' },
          { href: '/hinnasto', label: 'Hinnasto' }
        ]}
      />
    </main>
  );
}
