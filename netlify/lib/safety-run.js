const { KEEP_DAYS, OPEN, DONE, DIGEST } = require('./registration-store');
const { buildDigest, helsinkiDay, helsinkiHour } = require('./digest');

const RETRY_AFTER_MS = 10 * 60 * 1000; // lomakefunktio on varmasti jo valmis
const RETRY_BUDGET_MS = 12 * 1000; // ajastetun funktion aikaraja on 30 s
const DIGEST_FROM_HOUR = 8;
const DIGEST_UNTIL_HOUR = 21;
const MAX_DIGEST_ATTEMPTS = 6; // päivässä; estää saman koosteen toistumisen loputtomiin

const inBatches = async (items, size, work) => {
  const results = [];
  for (let i = 0; i < items.length; i += size) {
    results.push(...await Promise.all(items.slice(i, i + size).map(work)));
  }
  return results;
};

// Kerran tunnissa: poistaa vanhat kopiot, lähettää lähtemättä jääneet viestit ja aamulla koosteen.
const runSafetyCheck = async ({ store, sendMail, errorLabel, now = new Date() }) => {
  const result = { poistettu: 0, avoimia: 0, lahetettyUudelleen: 0, yhaLahettamatta: 0, kooste: 'ei tarvetta' };
  const { blobs } = await store.list();

  // 1. Vanhat pois. Avaimessa on tallennusaika (kooste-avaimessa päivä).
  const oldest = new Date(now.getTime() - KEEP_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const expired = blobs.filter(({ key }) => key.slice(key.indexOf('/') + 1) < oldest);
  await inBatches(expired, 10, ({ key }) => store.delete(key));
  result.poistettu = expired.length;

  const openKeys = blobs.map(({ key }) => key).filter((key) => key.startsWith(OPEN) && key.slice(OPEN.length) >= oldest);
  const open = (await inBatches(openKeys, 10, async (key) => {
    const record = await store.get(key, { type: 'json' });
    return record ? { key, record } : null;
  })).filter(Boolean);
  result.avoimia = open.length;

  // Kopio on valmis, kun viesti on lähtenyt ja se on ollut koosteessa.
  const save = async ({ key, record }) => {
    if (record.koosteessa && record.tila !== 'lahettamatta') {
      await store.setJSON(DONE + key.slice(OPEN.length), record);
      await store.delete(key);
    } else {
      await store.setJSON(key, record);
    }
  };

  // 2. Lähtemättä jääneet uudelleen.
  const started = Date.now();
  for (const item of open) {
    const { record } = item;
    if (record.tila !== 'lahettamatta' || !record.viesti) continue;
    if (now - new Date(record.aika) < RETRY_AFTER_MS) continue;
    if (Date.now() - started > RETRY_BUDGET_MS) { result.yhaLahettamatta += 1; continue; }
    try {
      await sendMail(record.viesti);
      record.tila = 'lahetetty';
      delete record.viesti;
      await save(item);
      result.lahetettyUudelleen += 1;
    } catch (error) {
      result.yhaLahettamatta += 1;
      console.error('Retry failed:', errorLabel(error));
    }
  }

  // 3. Aamukooste edellisistä päivistä. Jos lähetys ei onnistu, yritetään tunnin päästä uudelleen.
  const today = helsinkiDay(now);
  const hour = helsinkiHour(now);
  if (hour < DIGEST_FROM_HOUR || hour > DIGEST_UNTIL_HOUR) return { ...result, kooste: 'ei vielä aika' };
  const pending = open.filter(({ record }) => !record.koosteessa && helsinkiDay(new Date(record.aika)) < today);
  if (pending.length === 0) return result;

  const digest = buildDigest(pending.map((i) => i.record), open.map((i) => i.record), now);
  if (digest) {
    const markerKey = DIGEST + today;
    const marker = (await store.get(markerKey, { type: 'json' })) || { yritykset: 0 };
    if (marker.lahetetty || marker.yritykset >= MAX_DIGEST_ATTEMPTS) return { ...result, kooste: 'jo käsitelty tänään' };
    await store.setJSON(markerKey, { yritykset: marker.yritykset + 1 });
    try {
      await sendMail(digest);
    } catch (error) {
      console.error('Digest failed:', errorLabel(error));
      return { ...result, kooste: 'lähetys epäonnistui' };
    }
    await store.setJSON(markerKey, { yritykset: marker.yritykset + 1, lahetetty: true });
    result.kooste = 'lähetetty';
  }
  await inBatches(pending, 10, async (item) => {
    item.record.koosteessa = true;
    await save(item);
  });
  return result;
};

module.exports = { runSafetyCheck };
