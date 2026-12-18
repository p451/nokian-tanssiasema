// Vierittää etusivun osioon (esim. #register) luotettavasti.
//
// Etusivun osiot ladataan laiskasti (DeferredSection). Ennen latautumista
// jokainen osio on paikkamerkki, jonka korkeus on arvio. Jos vieritys
// lasketaan paikkamerkkien perusteella, kohde siirtyy, kun osiot latautuvat
// ja niiden oikea korkeus poikkeaa arviosta. Siksi ladataan ensin kaikki
// osiot, odotetaan että ne ovat valmiita, ja vasta sitten vieritetään.

export const LOAD_ALL_SECTIONS_EVENT = 'deferred-sections:load-all';

let scrollToken = 0;

const pendingSections = () =>
  document.querySelectorAll('.deferred-section[data-loaded="false"]').length;

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth') {
  const token = ++scrollToken;

  window.dispatchEvent(new Event(LOAD_ALL_SECTIONS_EVENT));

  // Odota enintään 4 s, että kaikki osiot ovat latautuneet.
  const started = Date.now();
  while (pendingSections() > 0 && Date.now() - started < 4000) {
    await wait(50);
    if (token !== scrollToken) return;
  }
  await nextFrame();
  await nextFrame();
  if (token !== scrollToken) return;

  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ block: 'start', behavior });

  // Varmistus: jos sisältö (esim. kuvat) vielä siirsi asettelua, korjataan.
  await wait(behavior === 'smooth' ? 1200 : 300);
  if (token !== scrollToken) return;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  if (Math.abs(target.getBoundingClientRect().top - margin) > 40) {
    target.scrollIntoView({ block: 'start', behavior: 'auto' });
  }
}
