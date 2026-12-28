import { z } from 'zod';

// Näiden sääntöjen pitää vastata palvelinta (netlify/functions): muuten lomake päästää läpi
// tietoja, jotka palvelin hylkää vasta lähetyksessä.

// Puhelinnumerossa vähintään 6 numeroa; muu teksti (esim. "äiti") sallitaan.
export const looksLikePhone = (value: string) => (value.match(/\d/g) ?? []).length >= 6;

// Ikä täysinä vuosina (YYYY-MM-DD). Palauttaa null, jos päivämäärä ei kelpaa.
export const ageFromBirthDate = (value?: string): number | null => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '');
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const now = new Date();
  let age = now.getUTCFullYear() - year;
  if (now.getUTCMonth() + 1 < month || (now.getUTCMonth() + 1 === month && now.getUTCDate() < day)) age -= 1;
  if (age < 0 || age > 120) return null;
  return age;
};

export const isMinorBirthDate = (value?: string) => {
  const age = ageFromBirthDate(value);
  return age !== null && age < 18;
};

export const registrationSchema = z.object({
  // Personal Information
  firstName: z.string().trim().min(2, 'Etunimi vaaditaan').max(80, 'Etunimi on liian pitkä'),
  lastName: z.string().trim().min(2, 'Sukunimi vaaditaan').max(80, 'Sukunimi on liian pitkä'),
  email: z.string().trim().email('Virheellinen sähköpostiosoite').max(254, 'Sähköpostiosoite on liian pitkä'),
  phone: z.string().trim()
    .refine(looksLikePhone, 'Virheellinen puhelinnumero')
    .refine((value) => value.length <= 40, 'Kirjoita tähän vain yksi puhelinnumero'),
  birthDate: z.string().min(1, 'Syntymäaika vaaditaan')
    .refine((value) => value === '' || ageFromBirthDate(value) !== null, 'Tarkista syntymäaika, vuosi neljällä numerolla (esim. 2015)'),
  isNewStudent: z.boolean().optional(),
  
  // Dance Class Selection - Multiple selections allowed
  danceClasses: z.array(z.string()).min(1, 'Valitse vähintään yksi tanssiluokka'),
  
  // Schedule preferences
  preferredDays: z.array(z.string()).optional(),
  preferredTimes: z.array(z.string()).optional(),
  
  // Additional Information
  previousExperience: z.string().optional(),
  medicalConditions: z.string().max(2000, 'Teksti on liian pitkä').optional(),
  emergencyContact: z.string().trim().max(120, 'Nimi on liian pitkä').optional(),
  emergencyPhone: z.string().trim().max(40, 'Kirjoita tähän vain yksi puhelinnumero').optional(),
  
  // Terms and Privacy
  termsAccepted: z.boolean().refine(val => val === true, {
    message: 'Käyttöehdot täytyy hyväksyä'
  }),
  marketingConsent: z.boolean().optional()
}).superRefine((data, ctx) => {
  // Alaikäiseltä vaaditaan huoltajan nimi ja puhelinnumero. Virhe näytetään siinä kentässä, jota se koskee.
  if (!isMinorBirthDate(data.birthDate)) return;
  if (!data.emergencyContact) {
    ctx.addIssue({ code: 'custom', path: ['emergencyContact'], message: 'Huoltajan nimi vaaditaan' });
  }
  if (!data.emergencyPhone) {
    ctx.addIssue({ code: 'custom', path: ['emergencyPhone'], message: 'Huoltajan puhelinnumero vaaditaan' });
  } else if (!looksLikePhone(data.emergencyPhone)) {
    ctx.addIssue({ code: 'custom', path: ['emergencyPhone'], message: 'Virheellinen puhelinnumero' });
  }
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Nimi on pakollinen').max(100, 'Nimi on liian pitkä'),
  email: z.string().trim().email('Virheellinen sähköpostiosoite').max(254, 'Sähköpostiosoite on liian pitkä'),
  subject: z.string().trim().min(5, 'Aihe on pakollinen').max(150, 'Aihe on liian pitkä'),
  message: z.string().trim().min(10, 'Viesti on liian lyhyt').max(5000, 'Viesti on liian pitkä')
});

export type ContactFormData = z.infer<typeof contactSchema>;