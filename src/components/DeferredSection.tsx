'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { LOAD_ALL_SECTIONS_EVENT } from '@/utils/scrollToSection';

type SectionName =
  | 'classOffering'
  | 'schedule'
  | 'gallery'
  | 'registration'
  | 'teachers'
  | 'contact';

type DeferredSectionProps = {
  id: string;
  name: SectionName;
  minHeight: number;
};

const sectionTitles: Record<SectionName, string> = {
  classOffering: 'Lajiesittely',
  schedule: 'Tuntitarjonta',
  gallery: 'Galleria',
  registration: 'Ilmoittautuminen',
  teachers: 'Opettajat',
  contact: 'Yhteystiedot'
};

const sectionLoaders: Record<SectionName, () => Promise<{ default: ComponentType }>> = {
  classOffering: () => import('@/components/ClassOffering'),
  schedule: () => import('@/components/Schedule'),
  gallery: () => import('@/components/Gallery'),
  registration: () => import('@/components/Registration'),
  teachers: () => import('@/components/Opettajat'),
  contact: () => import('@/components/Contact')
};

const DeferredSection = ({ id, name, minHeight }: DeferredSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [Section, setSection] = useState<ComponentType | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    let cancelled = false;
    let loadStarted = false;
    let observer: IntersectionObserver | null = null;

    const loadSection = () => {
      if (loadStarted) return;
      loadStarted = true;
      observer?.disconnect();

      void sectionLoaders[name]()
        .then((module) => {
          if (!cancelled) setSection(() => module.default);
        })
        .catch((error: unknown) => {
          console.error(`Failed to load the ${name} section`, error);
          if (!cancelled) setLoadFailed(true);
        });
    };

    // Osiolinkki (esim. Ilmoittaudu) pyytää lataamaan kaikki osiot ennen vieritystä.
    window.addEventListener(LOAD_ALL_SECTIONS_EVENT, loadSection);

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) loadSection();
        },
        { rootMargin: '100px 0px' }
      );
      observer.observe(element);
    } else {
      loadSection();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener(LOAD_ALL_SECTIONS_EVENT, loadSection);
    };
  }, [name]);

  return (
    <div
      id={id}
      ref={sectionRef}
      data-loaded={Section || loadFailed ? 'true' : 'false'}
      className={`deferred-section deferred-section--${name}`}
      style={{ minHeight: Section || loadFailed ? undefined : minHeight, scrollMarginTop: '110px' }}
    >
      {Section ? (
        <Section />
      ) : loadFailed ? (
        <p role="alert" className="mx-auto max-w-3xl px-4 py-8 text-center">
          Osion lataaminen epäonnistui. Päivitä sivu ja yritä uudelleen.
        </p>
      ) : (
        <div className="mx-auto max-w-7xl px-4 py-16 text-center" role="status">
          <h2 className="heading_h2 mb-4">{sectionTitles[name]}</h2>
          <p className="paragraph_default">Osio latautuu, kun siirryt sen kohdalle.</p>
        </div>
      )}
    </div>
  );
};

export default DeferredSection;
