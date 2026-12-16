export const site = {
  name: 'BILLZ & BUCKS INTERIORS',
  url: 'https://www.billzandbucksinteriors.com',
  phone: '+234 810 116 8366',
  alternatePhone: '+234 808 009 0039',
  whatsapp: '2348101168366',
  address: 'Drip Mall, No. 73 Aminu Kano Crescent, Wuse 2, Abuja, Nigeria 900108',
  locality: 'Abuja',
  region: 'Federal Capital Territory',
  country: 'NG',
  postalCode: '900108',
  streetAddress: 'Drip Mall, No. 73 Aminu Kano Crescent, Wuse 2',
  instagram: 'https://www.instagram.com/billz_and_bucks_interiors/',
  facebook: 'https://web.facebook.com/billznbucks/',
} as const;
export const phoneContacts = [
  { label: 'Primary line', display: site.phone, number: '+2348101168366' },
  { label: 'Alternative line', display: site.alternatePhone, number: '+2348080090039' },
] as const;
export const telephoneLink = (number: (typeof phoneContacts)[number]['number']) => `tel:${number}`;
const discountPercent = 25;
export const promotion = { enabled: true, percent: discountPercent, id: 'dec-2026-25', label: `${discountPercent}% OFF ALL PRODUCTS`, title: 'Make room for something beautiful.' } as const;
export const navigation = [
  { label: 'Home', href: '/' }, { label: 'About us', href: '/about' }, { label: 'Collections', href: '/collections' }, { label: 'Shop', href: '/shop' }, { label: 'Catalog', href: '/catalog' }, { label: 'Contact', href: '/contact' },
] as const;
export const whatsappLink = (message = 'Hello BILLZ & BUCKS INTERIORS, I would like to ask about your current offer and interior products.') => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
// A known destination; Google Maps handles the visitor’s origin and navigation permissions.
export const mapLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}&travelmode=driving`;
// Public Google Maps embed; a verified Share > Embed URL may replace it centrally.
export const showroomMapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&z=16&output=embed`;
