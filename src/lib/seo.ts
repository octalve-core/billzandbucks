import type { Metadata } from 'next';
import { site, phoneContacts } from '@/lib/site';

export function pageMetadata({ title, description, path, image = '/images/living.webp', absolute = false }: {
  title: string; description: string; path: string; image?: string; absolute?: boolean;
}): Metadata {
  const socialTitle = absolute ? title : `${title} | ${site.name}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', locale: 'en_NG', siteName: site.name,
      title: socialTitle, description, url: new URL(path, site.url).href,
      images: [{ url: new URL(image, site.url).href, alt: title }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] },
  };
}

export const homeMetadata = pageMetadata({
  title: 'Furniture & Home Interiors in Abuja, Nigeria | BILLZ & BUCKS INTERIORS',
  description: 'Shop sofas, bed frames, dining tables, TV consoles, chandeliers, lighting, mirrors, wall art, flowers and home décor at BILLZ & BUCKS INTERIORS in Wuse 2, Abuja, Nigeria.',
  path: '/', absolute: true,
});

export const businessId = `${site.url}/#furniture-store`;
export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': ['FurnitureStore', 'HomeGoodsStore'],
  '@id': businessId,
  name: site.name,
  url: site.url,
  telephone: phoneContacts[0].number,
  contactPoint: phoneContacts.map(contact => ({
    '@type': 'ContactPoint', telephone: contact.number, contactType: 'sales',
  })),
  description: 'Furniture and home interiors showroom in Wuse 2, Abuja, Nigeria, offering sofas, beds, dining tables, TV consoles, lighting, mirrors, frames, decorative flowers, home accessories and decorating materials.',
  logo: `${site.url}/images/logo-corrected.webp`,
  image: ['living.webp', 'bedroom.webp', 'dining-light.webp'].map(name => `${site.url}/images/${name}`),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.streetAddress, addressLocality: site.locality,
    addressRegion: site.region, postalCode: site.postalCode, addressCountry: site.country,
  },
  sameAs: [site.instagram, site.facebook],
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
  areaServed: { '@type': 'City', name: 'Abuja' },
};

export const websiteSchema = {
  '@context': 'https://schema.org', '@type': 'WebSite',
  '@id': `${site.url}/#website`, name: site.name, url: site.url,
  inLanguage: 'en-NG', publisher: { '@id': businessId },
};

export function breadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.name,
      item: new URL(item.path, site.url).href,
    })),
  };
}
