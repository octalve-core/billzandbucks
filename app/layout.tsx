import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import TopHeader from './_layout/top-header';
import Header from './_layout/header';
import Footer from './_layout/footer';
import Chat from './_layout/chat';
import PromotionPopup from './_layout/pop-up';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Billz & Bucks Interiors | Furniture in Abuja', template: '%s | Billz & Bucks Interiors' },
  description: 'Explore elegant living room, bedroom and dining furniture at Billz & Bucks Interiors in Wuse 2, Abuja.',
  openGraph: { type: 'website', siteName: site.name, images: [{ url: '/images/living.webp', width: 1600, height: 1062, alt: 'Contemporary living room furniture' }] },
  twitter: { card: 'summary_large_image' },
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en-NG"><body className="min-h-screen bg-ink font-sans text-ivory antialiased selection:bg-gold selection:text-ink">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-ivory focus:p-3 focus:text-ink">Skip to content</a>
    <TopHeader/><Header/><main id="main-content">{children}</main><Footer/><Chat/><PromotionPopup/>
  </body></html>;
}
