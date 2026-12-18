const nodemailer = require('nodemailer');

// Sallitut sivustot, joilta lomakkeen saa lähettää.
const ALLOWED_ORIGINS = [
  'https://nokiantanssiasema.fi',
  'https://www.nokiantanssiasema.fi',
  'https://nokiantanssi.netlify.app'
];
const isAllowedOrigin = (origin) =>
  ALLOWED_ORIGINS.includes(origin) || /^https:\/\/[a-z0-9-]+--nokiantanssi\.netlify\.app$/.test(origin);

const MAX_BODY_BYTES = 20000;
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
  const fakeSuccess = () => respond(200, { success: true, message: 'Viesti lähetetty onnistuneesti!' });

  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' };
  if (event.httpMethod !== 'POST') return respond(405, { error: 'Method not allowed' });
  if (origin && !isAllowedOrigin(origin)) return respond(403, { error: 'Kielletty' });
  if (!event.body || Buffer.byteLength(event.body, 'utf8') > MAX_BODY_BYTES) {
    return respond(413, { error: 'Viesti on liian suuri' });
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

  const name = cleanText(data.name, 100, { required: true });
  const email = cleanText(data.email, 254, { required: true });
  const subject = cleanText(data.subject, 150, { required: true });
  const message = cleanText(data.message, 5000, { multiline: true, required: true });

  if (!name || name.length < 2 || !email || !emailPattern.test(email) ||
      !subject || subject.length < 5 || !message || message.length < 10) {
    return respond(400, { error: 'Puuttuvia tai virheellisiä kenttiä' });
  }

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

    const emailContent = `
UUSI YHTEYDENOTTO - Nokian Tanssiasema

LÄHETTÄJÄN TIEDOT:
=================
Nimi: ${name}
Sähköposti: ${email}
Aihe: ${subject}

VIESTI:
=======
${message}

Lähetetty: ${new Date().toLocaleString('fi-FI', { timeZone: 'Europe/Helsinki' })}
    `;

    await transporter.sendMail({
      from: '"Nokian Tanssiasema" <info@nokiantanssiasema.fi>',
      to: 'info@nokiantanssiasema.fi',
      subject: `Yhteydenotto: ${subject}`,
      text: `Lähettäjän sähköposti: ${email}\n\n${emailContent}`
    });

    return respond(200, { success: true, message: 'Viesti lähetetty onnistuneesti!' });
  } catch (error) {
    // Ei henkilötietoja lokiin, vain virheen tyyppi.
    console.error('Contact submission failed:', error && (error.code || error.name));
    return respond(500, { error: 'Virhe viestin lähetyksessä' });
  }
};
