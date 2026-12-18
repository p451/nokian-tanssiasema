import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import PerformanceMonitor from '@/components/PerformanceMonitor';
import DeferredSection from '@/components/DeferredSection';
import HashScrollManager from '@/components/HashScrollManager';

const showEventStructuredData = {
  '@context': 'https://schema.org',
  '@graph': ['13:00', '15:30'].map((time) => ({
    '@type': 'Event',
    '@id': `https://nokiantanssiasema.fi/#tanssin-taikaa-${time.replace(':', '')}`,
    name: 'TANSSIN TAIKAA – tanssin ja musiikin yhteinen juhla',
    description:
      'Nokian Tanssiaseman ja Musiikkikoulu Josetten yhteinen oppilasnäytös. Liput 12 €, alle 3-vuotiaat maksutta. Lippuja myydään Tanssiasemalla 7.12.2026 alkaen. Musiikkikoulun oppilaiden lippuvaraukset: josette@musiikkikoulujosette.fi.',
    startDate: `2027-01-16T${time}:00+02:00`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Kerhola',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nokia',
        addressCountry: 'FI'
      }
    },
    organizer: [
      {
        '@type': 'Organization',
        name: 'Nokian Tanssiasema',
        url: 'https://nokiantanssiasema.fi'
      },
      {
        '@type': 'MusicSchool',
        name: 'Musiikkikoulu Josette',
        email: 'josette@musiikkikoulujosette.fi'
      }
    ],
    offers: {
      '@type': 'Offer',
      price: '12',
      priceCurrency: 'EUR',
      validFrom: '2026-12-07T00:00:00+02:00',
      url: 'https://nokiantanssiasema.fi/#ajankohtaista'
    },
    url: 'https://nokiantanssiasema.fi/#ajankohtaista'
  }))
};

export default function Home() {
  // Strukturoitu data sivun osioille
  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Nokian Tanssiasema",
    "url": "https://nokiantanssiasema.fi",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://nokiantanssiasema.fi/#search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "mainEntity": [
      {
        "@type": "WebPageElement",
        "@id": "https://nokiantanssiasema.fi#lajiesittely",
        "name": "Lajiesittely",
        "description": "Tutustu tanssikoulumme monipuolisiin lajeihin"
      },
      {
        "@type": "WebPageElement", 
        "@id": "https://nokiantanssiasema.fi#schedule",
        "name": "Aikataulu",
        "description": "Katso tanssituntien aikataulu"
      },
      {
        "@type": "WebPageElement",
        "@id": "https://nokiantanssiasema.fi#teachers", 
        "name": "Opettajat",
        "description": "Tutustu ammattitaitoisiin opettajiimme"
      },
      {
        "@type": "WebPageElement",
        "@id": "https://nokiantanssiasema.fi#gallery",
        "name": "Galleria", 
        "description": "Kuvia tanssikoulumme toiminnasta"
      },
      {
        "@type": "WebPageElement",
        "@id": "https://nokiantanssiasema.fi#contact",
        "name": "Yhteystiedot",
        "description": "Ota yhteyttä tanssikouluun"
      },
      {
        "@type": "WebPageElement",
        "@id": "https://nokiantanssiasema.fi#register", 
        "name": "Ilmoittautuminen",
        "description": "Ilmoittaudu tanssitunneille"
      }
    ]
  };

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      {/* Sivun strukturoitu data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(showEventStructuredData) }}
      />
      
      <PerformanceMonitor />
      <HashScrollManager />
      <Navigation />
      <Hero />
      
      {/* Esittelyteksti Section */}
      <section className="bg_neutral_primary py-16">
        <div className="max-w-xl mx-auto text-center space-y-8 px-8 min-h-[300px] flex flex-col justify-center">
          <h2 className="heading_h2">Nokian Tanssiasema</h2>
          <p className="paragraph_large leading-relaxed">
on taiteen perusopetusta tarjoava yksityinen tanssikoulu, jonka juuret ulottuvat vuoteen 1963.
Tanssikoulun perustajana toimi Anneli Suova, joka aloitti Balettikoulun toimintansa Nokian Kerholassa ja johti sitä vuoteen 1991 saakka. Tämän jälkeen vastuun otti hänen tyttärensä, Katja Suova, ja opetusta jatkettiin Myllyhaan koulun tiloissa.
Vuonna 2012 koulu muutti nykyisiin tiloihinsa Teollisuusasemalle, ja samalla nimi vaihtui Balettikoulu Katja Suovasta Nokian Tanssiasemaksi.
Vahva tanssiperinne jatkuu nyt jo kolmannessa polvessa, kun myös Katjan tytär, Karita, on liittynyt mukaan opetustyöhön isoäitinsä ja äitinsä jalanjäljissä.          </p>
          
          {/* Sisäiset linkit Googlen sitelinkkejä varten */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href="/aloita-tanssi" className="text-accent-primary hover:underline font-medium">
              Aloita tanssi nyt
            </Link>
            <span className="text-neutral-400">•</span>
            <Link href="/aikataulu" className="text-accent-primary hover:underline font-medium">
              Aikataulu
            </Link>
            <span className="text-neutral-400">•</span>
            <Link href="/ajankohtaista" className="text-accent-primary hover:underline font-medium">
              Ajankohtaista
            </Link>
            <span className="text-neutral-400">•</span>
            <Link href="/hinnasto" className="text-accent-primary hover:underline font-medium">
              Hinnasto
            </Link>
          </div>
        </div>
      </section>

      <DeferredSection id="lajiesittely" name="classOffering" minHeight={1070} />
      <DeferredSection id="schedule" name="schedule" minHeight={3100} />
      <DeferredSection id="gallery" name="gallery" minHeight={900} />
      <DeferredSection id="register" name="registration" minHeight={1180} />
      <DeferredSection id="teachers" name="teachers" minHeight={2350} />
      <DeferredSection id="contact" name="contact" minHeight={1680} />
      
      <Footer />
    </main>
  );
}
