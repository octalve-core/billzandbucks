import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import { homeMetadata } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Furniture Store in Abuja, Nigeria | Billz & Bucks Interiors', template: '%s | Billz & Bucks Interiors' },
  description: homeMetadata.description,
  applicationName: site.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en-NG"><body className="min-h-screen bg-ink font-sans text-ivory antialiased selection:bg-gold selection:text-ink">
    {children}
  </body></html>;
}
