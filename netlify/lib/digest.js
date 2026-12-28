// Aamukooste Katjalle: selkokielinen lista edellisen päivän ilmoittautumisista.

const helsinki = (options) => new Intl.DateTimeFormat('fi-FI', { timeZone: 'Europe/Helsinki', ...options });
const dayFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki' }); // YYYY-MM-DD
const hourFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', hour: '2-digit', hourCycle: 'h23' });

const helsinkiDay = (date) => dayFormat.format(date);
const helsinkiHour = (date) => Number(hourFormat.format(date));
const previousDay = (day) => new Date(Date.parse(`${day}T12:00:00Z`) - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

const niceTime = (iso) => {
  const date = new Date(iso);
  const day = helsinki({ day: 'numeric', month: 'numeric' }).format(date);
  const time = helsinki({ hour: 'numeric', minute: '2-digit' }).format(date).replace(':', '.');
  return `${day.endsWith('.') ? day : `${day}.`} klo ${time}`;
};

// "Baletti 3 (9-12v) (Maanantai klo 17.30-18.30)" -> "Baletti 3 (9-12v), maanantai klo 17.30-18.30"
const niceClass = (label) =>
  label.replace(/ \((maanantai|tiistai|keskiviikko|torstai|perjantai|lauantai|sunnuntai) klo ([^)]+)\)$/i,
    (_, day, time) => `, ${day.toLowerCase()} klo ${time}`);

const sameName = (a, b) => a.nimi.toLowerCase().replace(/\s+/g, ' ') === b.nimi.toLowerCase().replace(/\s+/g, ' ');

// Epäonnistuneista näytetään vain ne, jotka eivät ole sen jälkeen ilmoittautuneet, ja kukin kerran.
const stillFailed = (failed, all) =>
  failed.filter((record) => !all.some((other) =>
    other !== record && sameName(other, record) && other.aika > record.aika));

const personLines = (record) => [
  record.tunnit && record.tunnit.length > 0
    ? `${record.tunnit.length === 1 ? 'Tunti' : 'Tunnit'}: ${record.tunnit.map(niceClass).join('; ')}`
    : '',
  record.huoltaja ? `Huoltaja: ${record.huoltaja}${record.huoltajanPuhelin ? `, puh. ${record.huoltajanPuhelin}` : ''}` : '',
  record.puhelin ? `Puhelin: ${record.puhelin}` : '',
  record.sahkoposti ? `Sähköposti: ${record.sahkoposti}` : '',
  `${record.tila === 'hylatty' ? 'Yritti ilmoittautua' : 'Ilmoittautui'}: ${niceTime(record.aika)}`,
  record.tila === 'hylatty' && record.syy ? `Mikä jäi vajaaksi: ${record.syy}` : '',
  record.epailyttava ? 'Huom: tämä voi olla roskaviesti.' : ''
].filter(Boolean);

const heading = (record) => `${record.nimi}${Number.isInteger(record.ika) ? `, ${record.ika} v` : ''}`;

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// records: koosteeseen tulevat. all: kaikki tiedossa olevat (myös tältä aamulta).
// Palauttaa null, jos kerrottavaa ei ole.
const buildDigest = (records, all, now) => {
  const byTime = (a, b) => (a.aika < b.aika ? -1 : 1);
  const arrived = records.filter((r) => r.tila !== 'hylatty').sort(byTime);
  const failed = stillFailed(records.filter((r) => r.tila === 'hylatty'), all).sort(byTime);
  if (arrived.length === 0 && failed.length === 0) return null;

  const yesterday = previousDay(helsinkiDay(now));
  const onlyYesterday = [...arrived, ...failed].every((r) => helsinkiDay(new Date(r.aika)) === yesterday);
  const when = onlyYesterday ? 'Eilen' : 'Viime päivinä';
  const whose = onlyYesterday ? 'eilisen' : 'viime päivien';
  const one = arrived.length === 1;

  // Viesti rakennetaan osista, joista tehdään sekä tekstiversio että muotoiltu versio.
  const parts = [{ p: 'Hei Katja!' }];
  if (arrived.length > 0) {
    parts.push(
      { p: `${when} nettisivujen kautta tuli ${arrived.length} ${one ? 'ilmoittautuminen' : 'ilmoittautumista'}. ` +
        `Saat tämän listan varmuuden vuoksi, jotta ${one ? 'se ei jää' : 'yksikään niistä ei jää'} huomaamatta.` },
      { h: 'TEE NÄIN' },
      { p: 'Katso, että jokaisesta alla olevasta nimestä on tullut sähköpostiin myös oma viesti. ' +
        'Sen otsikossa lukee "Uusi ilmoittautuminen" ja oppilaan nimi.' },
      { p: 'Jos kaikki löytyvät, kaikki on kunnossa.' }
    );
    if (failed.length > 0) {
      parts.push({ p: 'Ota lisäksi yhteyttä niihin, joilla ilmoittautuminen ei onnistunut. Heidän tietonsa ovat listan jälkeen.' });
    }
    parts.push({ h: `${when.toUpperCase()} ILMOITTAUTUIVAT` }, { people: arrived });
  } else {
    parts.push({ p: `${when} nettisivuilla yritettiin ilmoittautua, mutta ilmoittautuminen ei mennyt perille.` });
  }
  if (failed.length > 0) {
    parts.push(
      { h: 'NÄILLÄ ILMOITTAUTUMINEN EI ONNISTUNUT' },
      { p: 'Soita tai kirjoita heille ja kysy, haluavatko he vielä mukaan.' },
      { people: failed }
    );
  }
  if (arrived.length > 0) {
    parts.push(
      { h: 'JOS JONKUN VIESTI PUUTTUU' },
      { steps: [
        'Katso roskapostikansiosta. Jos viesti on siellä, siirrä se Saapuneet-kansioon.',
        'Jos viestiä ei löydy sieltäkään, ei hätää. Ilmoittautujan tiedot ovat tässä listassa, joten voit ottaa häneen yhteyttä normaalisti.',
        'Kerro Antonille, että viesti puuttui. Hän selvittää syyn. Älä lähetä tätä listaa eteenpäin, koska siinä on ilmoittautujien tietoja.'
      ] }
    );
  }
  parts.push({ p: 'Tämä viesti tulee aamulla, jos edellisenä päivänä on tullut ilmoittautumisia. ' +
    'Se lähtee automaattisesti, joten siihen ei tarvitse vastata.' });

  const text = parts.map((part) => {
    if (part.h) return part.h;
    if (part.steps) return part.steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
    if (part.people) return part.people.map((r, i) => [`${i + 1}. ${heading(r)}`, ...personLines(r).map((l) => `   ${l}`)].join('\n')).join('\n\n');
    return part.p;
  }).join('\n\n');

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#222;max-width:600px">${parts.map((part) => {
    if (part.h) return `<h2 style="font-size:17px;margin:28px 0 8px">${escapeHtml(part.h)}</h2>`;
    if (part.steps) return `<ol style="margin:0 0 16px;padding-left:24px">${part.steps.map((s) => `<li style="margin-bottom:8px">${escapeHtml(s)}</li>`).join('')}</ol>`;
    if (part.people) {
      return part.people.map((r, i) =>
        `<p style="margin:0 0 16px"><strong>${i + 1}. ${escapeHtml(heading(r))}</strong><br>${personLines(r).map(escapeHtml).join('<br>')}</p>`).join('');
    }
    return `<p style="margin:0 0 16px">${escapeHtml(part.p)}</p>`;
  }).join('')}</div>`;

  const subject = arrived.length > 0
    ? `Tarkista ${whose} ilmoittautumiset (${arrived.length} kpl)`
    : `Ilmoittautuminen ei onnistunut (${failed.length} kpl)`;
  return { subject, text, html };
};

module.exports = { buildDigest, helsinkiDay, helsinkiHour };
