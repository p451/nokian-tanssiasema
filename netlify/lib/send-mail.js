const nodemailer = require('nodemailer');

// Lomakeviestit lähetetään ensisijaisesti info@-postin oman palvelimen kautta. Brevon jaetut
// lähetysosoitteet ovat ajoittain roskapostilistoilla, jolloin postipalvelin hylkää viestin.
// Brevo jää varalle: sitä käytetään, jos oma palvelin ei vastaa tai salasanaa ei ole asetettu.
const FROM = '"Nokian Tanssiasema" <info@nokiantanssiasema.fi>';
const TO = 'info@nokiantanssiasema.fi';
const OWN_SERVER_TIMEOUT_MS = 6000; // jättää Brevolle aikaa ennen funktion aikarajaa

const ownServer = () => {
  if (!process.env.MAIL_SMTP_PASSWORD) return null;
  return {
    host: process.env.MAIL_SMTP_HOST || 'mail.nokiantanssiasema.fi',
    port: 465,
    secure: true,
    connectionTimeout: 3000,
    greetingTimeout: 4000,
    socketTimeout: OWN_SERVER_TIMEOUT_MS,
    auth: {
      user: process.env.MAIL_SMTP_USER || TO,
      pass: process.env.MAIL_SMTP_PASSWORD
    }
  };
};

const brevo = () => ({
  host: 'smtp-relay.brevo.com',
  port: 587,
  secure: false,
  requireTLS: true,
  auth: {
    user: process.env.BREVO_SMTP_USER,
    pass: process.env.BREVO_SMTP_PASSWORD
  }
});

// Ei henkilötietoja lokiin, vain virheen tyyppi.
const errorLabel = (error) =>
  [error && (error.code || error.name), error && error.responseCode].filter(Boolean).join(' ');

const deliver = (config, message, timeoutMs) => {
  const transporter = nodemailer.createTransport(config);
  const sending = transporter.sendMail(message);
  if (!timeoutMs) return sending;
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      transporter.close();
      reject(Object.assign(new Error('Aikaraja ylittyi'), { code: 'ETIMEOUT' }));
    }, timeoutMs);
  });
  sending.catch(() => {}); // aikarajan jälkeen tuleva virhe ei saa kaataa funktiota
  return Promise.race([sending, timeout]).finally(() => clearTimeout(timer));
};

// Palauttaa käytetyn reitin. Heittää virheen vain, jos kumpikaan reitti ei ota viestiä vastaan.
const sendFormMail = async ({ subject, text, html }) => {
  const message = { from: FROM, to: TO, subject, text, ...(html ? { html } : {}) };
  const own = ownServer();
  if (own) {
    try {
      await deliver(own, message, OWN_SERVER_TIMEOUT_MS);
      return 'oma palvelin';
    } catch (error) {
      console.warn('Own mail server failed, using Brevo:', errorLabel(error));
    }
  }
  await deliver(brevo(), message);
  return 'Brevo';
};

module.exports = { sendFormMail, errorLabel };
