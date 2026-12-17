// Public browser-only Google Ads measurement. Do not send enquiry content or contact details.
export const googleTagManagerId = 'GTM-W3HC25WZ';
export const adsConsentKey = 'bb-ad-measurement-v1';
type Consent = 'yes' | 'no';
type ContactEvent = 'bb_whatsapp_click' | 'bb_phone_click';
type AdsWindow = Window & { dataLayer?: unknown[] };
const productionHost = 'www.billzandbucksinteriors.com';
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
let initialized = false;
let active = false;
const sent = new Set<string>();

export function canMeasureAds() {
 return typeof window !== 'undefined' && window.location.hostname === productionHost &&
  !window.location.pathname.startsWith('/admin') &&
  !new URLSearchParams(window.location.search).has('receipt');
}
function layer() {
 const w = window as AdsWindow;
 return w.dataLayer ||= [];
}
function command(..._args: unknown[]) { layer().push(arguments); }
export function initializeAdsConsent() {
 if (initialized || !canMeasureAds()) return;
 initialized = true;
 command('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
}
export function setAdsMeasurement(consent: Consent) {
 if (!canMeasureAds()) return;
 initializeAdsConsent();
 const allowed = consent === 'yes';
 active = allowed;
 command('consent','update',{ad_storage:allowed?'granted':'denied',ad_user_data:allowed?'granted':'denied',ad_personalization:'denied',analytics_storage:'denied'});
 if (!allowed || document.querySelector('script[data-bb-gtm]')) return;
 layer().push({'gtm.start':Date.now(),event:'gtm.js'});
 const script = document.createElement('script');
 script.async = true;
 script.dataset.bbGtm = 'true';
 script.src = 'https://www.googletagmanager.com/gtm.js?id=' + googleTagManagerId;
 document.head.appendChild(script);
}
export function contactEventForHref(href:string):ContactEvent|null {
 if (href === 'tel:+2348101168366' || href === 'tel:+2348080090039') return 'bb_phone_click';
 try {
  const u = new URL(href);
  if (u.origin === 'https://wa.me' && u.pathname === '/2348101168366') return 'bb_whatsapp_click';
 } catch {}
 return null;
}
export function trackGoogleContact(event:ContactEvent) {
 if (!active || !canMeasureAds()) return;
 layer().push({event});
}
export function trackVerifiedEnquiry(reference:string) {
 if (!active || !canMeasureAds() || !uuid.test(reference) || sent.has(reference)) return;
 const key = 'bb-ad-enquiry:' + reference;
 try { if (sessionStorage.getItem(key)) return; } catch {}
 sent.add(reference);
 layer().push({event:'bb_enquiry_submitted',transaction_id:reference});
 try { sessionStorage.setItem(key,'1'); } catch {}
}
