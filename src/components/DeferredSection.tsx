'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';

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
    let shouldScrollToHash = false;
    const isScheduleHash = () =>
      name === 'schedule' &&
      ['#ajankohtaista', '#tanssin-taikaa'].includes(window.location.hash);
    const loadSection = (scrollToCurrentHash = false) => {
      shouldScrollToHash = shouldScrollToHash || scrollToCurrentHash;
      if (loadStarted) return;
      loadStarted = true;

      void sectionLoaders[name]()
        .then((module) => {
          if (!cancelled) {
            setSection(() => module.default);
            if (shouldScrollToHash) {
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  const targetId = window.location.hash.slice(1) || 'ajankohtaista';
                  document.getElementById(targetId)?.scrollIntoView({
                    block: 'start',
                    behavior: 'auto'
                  });
                });
              });
            }
          }
        })
        .catch((error: unknown) => {
          console.error(`Failed to load the ${name} section`, error);
          if (!cancelled) setLoadFailed(true);
        });
    };

    const handleHashChange = () => {
      if (isScheduleHash()) {
        loadSection(true);
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        name === 'schedule' &&
        event.target instanceof Element &&
        event.target.closest('a[href="#ajankohtaista"], a[href="#tanssin-taikaa"]')
      ) {
        loadSection(true);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    document.addEventListener('click', handleAnchorClick, true);

    if (isScheduleHash()) {
      loadSection(true);
    }

    if (!('IntersectionObserver' in window)) {
      loadSection();
      return () => {
        cancelled = true;
        window.removeEventListener('hashchange', handleHashChange);
        document.removeEventListener('click', handleAnchorClick, true);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          loadSection();
        }
      },
      { rootMargin: '100px 0px' }
    );

    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleAnchorClick, true);
    };
  }, [name]);

  return (
    <div
      id={id}
      ref={sectionRef}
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
