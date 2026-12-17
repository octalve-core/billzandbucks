import type { ReactNode } from 'react';
import TopHeader from '@/components/layout/top-header';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Chat from '@/components/layout/chat';
import PromotionPopup from '@/components/layout/pop-up';
import CampaignNavigation from '@/components/layout/campaign-navigation';
import Marketing from '@/components/layout/marketing';
import GoogleAdsMeasurement from '@/components/layout/google-ads';
export default function StoreLayout({children}:{children:ReactNode}){return <>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-ivory focus:p-3 focus:text-ink">Skip to content</a>
    <TopHeader/><Header/><main id="main-content">{children}</main><Footer/><Chat/><PromotionPopup/>

<CampaignNavigation/><Marketing/><GoogleAdsMeasurement/>
</>;}
