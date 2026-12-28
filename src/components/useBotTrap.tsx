'use client';

// Kevyt bottisuoja lomakkeille:
// 1) Piilotettu "website"-kenttä (honeypot): ihminen ei näe sitä, mutta botit täyttävät sen.
// 2) Lomakkeen täyttöaika: palvelin merkitsee liian nopeasti (alle 3 s) lähetetyt lomakkeet.
//    Aika mitataan performance.now():lla, joten laitteen väärä kellonaika ei vaikuta siihen.
// Palvelin ei hylkää epäilyttäviä lähetyksiä, vaan lisää viestin otsikkoon merkinnän [Tarkista].
import { useEffect, useRef } from 'react';

export const useBotTrap = () => {
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef(0);

  useEffect(() => {
    startedAtRef.current = performance.now();
  }, []);

  const trapField = (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}
    >
      <label>
        Jätä tämä kenttä tyhjäksi
        <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );

  const botFields = () => ({
    website: honeypotRef.current?.value ?? '',
    formElapsedMs: Math.round(performance.now() - startedAtRef.current)
  });

  return { trapField, botFields };
};
