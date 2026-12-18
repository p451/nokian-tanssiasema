const nodemailer = require('nodemailer');

// Sallitut sivustot, joilta lomakkeen saa lähettää.
const ALLOWED_ORIGINS = [
  'https://nokiantanssiasema.fi',
  'https://www.nokiantanssiasema.fi',
  'https://nokiantanssi.netlify.app'
];
const isAllowedOrigin = (origin) =>
  ALLOWED_ORIGINS.includes(origin) || /^https:\/\/[a-z0-9-]+--nokiantanssi\.netlify\.app$/.test(origin);

const MAX_BODY_BYTES = 30000;
const MIN_FILL_MS = 3000;
const RATE_LIMIT = 5; // lähetystä
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minuutissa
const recentByIp = new Map(); // paras mahdollinen: toimii yhden funktioinstanssin sisällä

const isRateLimited = (ip) => {
  if (!ip) return false;
  const now = Date.now();
  const hits = (recentByIp.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  recentByIp.set(ip, hits);
  if (recentByIp.size > 5000) recentByIp.clear();
  return hits.length > RATE_LIMIT;
};

// Merkkijono: trimmattu, pituusraja, ohjausmerkit pois (rivinvaihdot sallitaan vain monirivisissä).
const cleanText = (value, max, { multiline = false, required = false } = {}) => {
  if (value === undefined || value === null || value === '') return required ? null : '';
  if (typeof value !== 'string') return null;
  const stripped = multiline
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ');
  const trimmed = stripped.trim();
  if (required && trimmed.length === 0) return null;
  if (trimmed.length > max) return null;
  return trimmed;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Puhelinnumerossa oltava vähintään 6 numeroa; muuta tekstiä (esim. "äiti") sallitaan.
const looksLikePhone = (value) => (value.match(/\d/g) || []).length >= 6;

// Ikä täysinä vuosina syntymäpäivästä (YYYY-MM-DD). Palauttaa null, jos päivämäärä ei kelpaa.
const ageFromBirthDate = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const birth = new Date(Date.UTC(year, month - 1, day));
  if (birth.getUTCFullYear() !== year || birth.getUTCMonth() !== month - 1 || birth.getUTCDate() !== day) return null;
  const now = new Date();
  let age = now.getUTCFullYear() - year;
  if (now.getUTCMonth() + 1 < month || (now.getUTCMonth() + 1 === month && now.getUTCDate() < day)) age -= 1;
  if (age < 0 || age > 120) return null;
  return age;
};

exports.handler = async (event) => {
  const origin = event.headers.origin || event.headers.Origin || '';
  const headers = {
    'Access-Control-Allow-Origin': isAllowedOrigin(origin) ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
    'Content-Type': 'application/json'
  };
  const respond = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });
  const fakeSuccess = () => respond(200, { success: true, message: 'Ilmoittautuminen lähetetty onnistuneesti!' });

  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' };
  if (event.httpMethod !== 'POST') return respond(405, { error: 'Method not allowed' });
  if (origin && !isAllowedOrigin(origin)) return respond(403, { error: 'Kielletty' });
  if (!event.body || Buffer.byteLength(event.body, 'utf8') > MAX_BODY_BYTES) {
    return respond(413, { error: 'Ilmoittautuminen on liian suuri' });
  }

  const ip = event.headers['x-nf-client-connection-ip'] || event.headers['client-ip'] || '';
  if (isRateLimited(ip)) {
    return respond(429, { error: 'Liian monta lähetystä. Yritä hetken päästä uudelleen.' });
  }

  let data;
  try {
    data = JSON.parse(event.body);
  } catch {
    return respond(400, { error: 'Virheellinen pyyntö' });
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return respond(400, { error: 'Virheellinen pyyntö' });

  // Bottisuoja: täytetty piilokenttä tai liian nopea lähetys -> näennäinen onnistuminen, ei sähköpostia.
  const startedAt = Number(data.formStartedAt);
  if ((typeof data.website === 'string' && data.website.trim() !== '') ||
      !Number.isFinite(startedAt) || startedAt <= 0 || Date.now() - startedAt < MIN_FILL_MS) {
    return fakeSuccess();
  }

  const invalid = () => respond(400, { error: 'Puuttuvia tai virheellisiä kenttiä' });

  const firstName = cleanText(data.firstName, 80, { required: true });
  const lastName = cleanText(data.lastName, 80, { required: true });
  const email = cleanText(data.email, 254, { required: true });
  const phone = cleanText(data.phone, 40, { required: true });
  const birthDate = cleanText(data.birthDate, 10, { required: true });
  const previousExperience = cleanText(data.previousExperience, 500);
  const medicalConditions = cleanText(data.medicalConditions, 2000, { multiline: true });
  const emergencyContact = cleanText(data.emergencyContact, 120);
  const emergencyPhone = cleanText(data.emergencyPhone, 40);

  if (!firstName || !lastName || !email || !emailPattern.test(email) ||
      !phone || !looksLikePhone(phone) || !birthDate ||
      previousExperience === null || medicalConditions === null ||
      emergencyContact === null || emergencyPhone === null || data.termsAccepted !== true) {
    return invalid();
  }

  if (!Array.isArray(data.danceClasses) || data.danceClasses.length === 0 || data.danceClasses.length > 30) {
    return invalid();
  }
  const danceClasses = data.danceClasses.map((c) => cleanText(c, 200, { required: true }));
  if (danceClasses.some((c) => !c)) return invalid();

  const age = ageFromBirthDate(birthDate);
  if (age === null) return invalid();
  const isMinor = age < 18;
  if (isMinor && (!emergencyContact || !emergencyPhone || !looksLikePhone(emergencyPhone))) {
    return respond(400, { error: 'Huoltajan tiedot ovat pakollisia alaikäisille' });
  }

  const danceClassesText = danceClasses.map((c) => `- ${c}`).join('\n');

  const emailContent = `
UUSI ILMOITTAUTUMINEN - Nokian Tanssiasema

OPPILAAN TIEDOT:
================
Nimi: ${firstName} ${lastName}
Syntymäaika: ${birthDate} (ikä: ${age} vuotta)
Sähköposti: ${email}
Puhelinnumero: ${phone}

${isMinor ? `
HUOLTAJAN TIEDOT:
================
Huoltaja: ${emergencyContact}
Huoltajan puhelin: ${emergencyPhone}
` : ''}

VALITUT TUNNIT:
==============
${danceClassesText}

${data.isNewStudent === true ? `
UUSI OPPILAS:
============
Kiinnostuksen kohteet: ${danceClassesText}
Aiempi kokemus: ${previousExperience || 'Ei annettu'}
${medicalConditions ? `Lisätietoja: ${medicalConditions}` : ''}
` : ''}

SUOSTUMUKSET:
============
Käyttöehdot hyväksytty: Kyllä
Kuvauslupa: ${data.marketingConsent === true ? 'Kyllä' : 'Ei'}

Ilmoittautumisaika: ${new Date().toLocaleString('fi-FI', { timeZone: 'Europe/Helsinki' })}
    `;

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp-relay.brevo.com',
      port: 587,
      secure: false,
      requireTLS: true,
      auth: {
        user: process.env.BREVO_SMTP_USER,
        pass: process.env.BREVO_SMTP_PASSWORD
      }
    });

    await transporter.sendMail({
      from: '"Nokian Tanssiasema" <info@nokiantanssiasema.fi>',
      to: 'info@nokiantanssiasema.fi',
      subject: `Uusi ilmoittautuminen: ${firstName} ${lastName}`,
      text: `Lähettäjän sähköposti: ${email}\n\n${emailContent}`
    });

    return respond(200, { success: true, message: 'Ilmoittautuminen lähetetty onnistuneesti!' });
  } catch (error) {
    // Ei henkilötietoja lokiin, vain virheen tyyppi.
    console.error('Registration submission failed:', error && (error.code || error.name));
    return respond(500, { error: 'Virhe ilmoittautumisen lähetyksessä' });
  }
};
