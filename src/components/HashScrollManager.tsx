'use client';

// Hoitaa etusivulla kaikki osiolinkit (#register, /#register, #schedule jne.)
// sekä osoitteen lopussa olevan #-kohteen sivua avattaessa.
import { useEffect } from 'react';
import { scrollToSection } from '@/utils/scrollToSection';

const hashTargetFromLink = (anchor: HTMLAnchorElement): string | null => {
  const href = anchor.getAttribute('href');
  if (!href || anchor.target === '_blank') return null;
  if (href.startsWith('#') && href.length > 1) return href.slice(1);
  if (href.startsWith('/#') && href.length > 2 && window.location.pathname === '/') {
    return href.slice(2);
  }
  return null;
};

const HashScrollManager = () => {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest('a');
      if (!anchor) return;
      const id = hashTargetFromLink(anchor);
      if (!id) return;

      event.preventDefault();
      if (window.location.hash !== `#${id}`) {
        history.pushState(null, '', `#${id}`);
      }
      void scrollToSection(id);
    };

    const handleHashChange = () => {
      const id = window.location.hash.slice(1);
      if (id) void scrollToSection(id, 'auto');
    };

    // Capture-vaihe: ehditään ennen Next.js:n Link-komponenttia.
    document.addEventListener('click', handleClick, true);
    window.addEventListener('hashchange', handleHashChange);

    // Sivu avattiin suoraan osoitteella /#jotain (esim. alasivun Ilmoittaudu-napista).
    if (window.location.hash.length > 1) {
      void scrollToSection(window.location.hash.slice(1), 'auto');
    }

    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return null;
};

export default HashScrollManager;
