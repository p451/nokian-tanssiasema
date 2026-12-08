// Yhteinen toimintakehote erillisille alasivuille (ajankohtaista, aikataulu, aloita tanssi).
import Link from 'next/link';

type PageCtaProps = {
  links?: { href: string; label: string }[];
};

const defaultLinks = [
  { href: '/aloita-tanssi', label: 'Tutustu lajeihin' },
  { href: '/aikataulu', label: 'Aikataulu' },
  { href: '/hinnasto', label: 'Hinnasto' }
];

const PageCta = ({ links = defaultLinks }: PageCtaProps) => (
  <section className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 lg:px-8">
    <Link href="/#register" className="btn btn_accent_solid">
      Ilmoittaudu tunneille
    </Link>
    <div className="mt-6 flex flex-wrap justify-center gap-4">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="font-medium text-accent-primary hover:underline">
          {link.label}
        </Link>
      ))}
      <Link href="/" className="font-medium text-accent-primary hover:underline">
        Etusivulle
      </Link>
    </div>
  </section>
);

export default PageCta;
