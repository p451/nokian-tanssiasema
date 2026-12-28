// Kirjastot on tuotava tässä tiedostossa: Netlify ei muuten paketoi niitä tähän funktioon.
import { getStore } from '@netlify/blobs';
import 'nodemailer';
import registrationStore from '../lib/registration-store.js';
import safetyRun from '../lib/safety-run.js';
import mail from '../lib/send-mail.js';

// Ajastettu funktio: ei kutsuttavissa osoitteella. Lokiin vain lukumäärät, ei henkilötietoja.
export default async () => {
  const result = await safetyRun.runSafetyCheck({
    store: getStore(registrationStore.STORE),
    sendMail: mail.sendFormMail,
    errorLabel: mail.errorLabel
  });
  console.log('Registration safety check:', JSON.stringify(result));
};

// Joka tunti viisi yli. Kooste lähtee ensimmäisellä ajolla klo 8 jälkeen Suomen aikaa (kesä- ja talviaika huomioitu).
export const config = { schedule: '5 * * * *' };
