const { randomBytes } = require('crypto');

// Ilmoittautumisten varmuuskopiot (Netlify Blobs). Kopio tallennetaan samalla kun sähköposti lähtee,
// joten ilmoittautuminen ei katoa, vaikka posti ei toimisi. Kopiot säilytetään EU:ssa (Frankfurt).
//
// avoin/<aika>-<tunnus>   odottaa lähetystä tai koostetta
// valmis/<aika>-<tunnus>  lähetetty ja mukana koosteessa
// kooste/<päivä>          kirjanpito siitä, onko päivän kooste jo lähetetty
//
// Region on annettava jokaisella avauskerralla: ilman sitä tiedot menisivät Yhdysvaltoihin.
const STORE = { name: 'ilmoittautumiset', region: 'eu-central-1' };
const KEEP_DAYS = 30; // sama aika on kerrottu tietosuojaselosteessa
const OPEN = 'avoin/';
const DONE = 'valmis/';
const DIGEST = 'kooste/';

// Lomakefunktioiden käyttöön. Kirjasto ladataan vasta täällä, jotta sen vika ei kaada lomaketta.
const openStore = (event) => {
  const { getStore, connectLambda } = require('@netlify/blobs');
  connectLambda(event);
  return getStore(STORE);
};

const newId = (now = new Date()) => `${now.toISOString()}-${randomBytes(4).toString('hex')}`;

const withTimeout = (promise, ms) => {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(Object.assign(new Error('Aikaraja ylittyi'), { code: 'ETIMEOUT' })), ms);
  });
  promise.catch(() => {}); // aikarajan jälkeen tuleva virhe ei saa kaataa funktiota
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

// Tallentaa kopion lomakefunktiosta. Ei koskaan heitä virhettä: tallennusvika ei saa estää ilmoittautumista.
const saveCopy = async (event, id, record, timeoutMs = 2500) => {
  // Esikatseluversiot (deploy-preview-1--...) eivät kirjoita oikeiden ilmoittautumisten joukkoon.
  if (/--/.test((event.headers && event.headers.host) || '')) return false;
  try {
    await withTimeout(openStore(event).setJSON(OPEN + id, record), timeoutMs);
    return true;
  } catch (error) {
    console.error('Registration copy not saved:', (error && (error.code || error.name)) || 'unknown');
    return false;
  }
};

module.exports = { STORE, newId, saveCopy, KEEP_DAYS, OPEN, DONE, DIGEST };
