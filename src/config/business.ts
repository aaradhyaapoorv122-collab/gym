export const BRAND = {
  name: 'IRONVAULT FITNESS',
  shortName: 'IRONVAULT',
  tagline: 'FORGED THROUGH DISCIPLINE.',
  heroHeadline: 'BUILD YOUR STRONGER SELF.',
  heroSupporting: 'A space to learn, train and progress.',
  city: 'Amravati',
  region: 'Maharashtra, India',
  fullLocation: 'Amravati, Maharashtra, India',
  addressPlaceholder: '[STREET ADDRESS / LANDMARK PLACEHOLDER], Amravati, Maharashtra, India',
  openingHours: [
    { day: 'Monday – Saturday', hours: '[MORNING & EVENING HOURS PLACEHOLDER]' },
    { day: 'Sunday', hours: '[SUNDAY HOURS PLACEHOLDER]' },
  ],
  contactEmail: 'concierge@ironvaultfitness.placeholder',
  phoneDisplay: '[+91 BUSINESS PHONE PLACEHOLDER]',
  // Replace with verified 10-15 digit international WhatsApp number (digits only, no + or spaces)
  whatsappNumber: '919000000000',
  whatsappConfigured: false,
} as const;

export function buildWhatsAppUrl(message: string): string {
  const digits = BRAND.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}
