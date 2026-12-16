import assert from 'node:assert/strict';
import { get as httpGet } from 'node:http';
import { get as httpsGet } from 'node:https';
const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:3000';
const domain = 'https://www.billzandbucksinteriors.com';
const pages = ['/', '/about', '/offers', '/collections', '/shop', '/catalog', '/contact', '/privacy', '/collections/living-room', '/collections/bedroom', '/collections/dining-room', '/collections/sideboards', '/collections/tv-consoles', '/collections/lighting', '/collections/mirrors', '/collections/wall-art', '/collections/decor-accessories', '/collections/interior-finishes','/products/living-01','/products/bedroom-01','/products/dining-01','/products/storage-01'];
let ready = false;
for (let i = 0; i < 60; i++) {
  try { if ((await fetch(origin)).ok) { ready = true; break; } } catch {}
  await new Promise(resolve => setTimeout(resolve, 1000));
}
assert(ready, 'Production server did not start');
for (const path of pages) {
  const res = await fetch(origin + path);
  assert.equal(res.status, 200, path);
  const html = await res.text();
  assert(html.includes('rel="canonical"'), 'Missing canonical: ' + path);
  assert(html.includes(domain + path), 'Missing canonical URL: ' + path);
  assert(html.includes('og:title'), 'Missing OG title: ' + path);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(res.headers.get('x-frame-options'), 'DENY');
  if (path === '/') assert(html.includes('FurnitureStore')&&html.includes('HomeGoodsStore'), 'Missing local business schema');
}
const contactHtml = await (await fetch(origin + '/contact')).text();
const homeHtml = await (await fetch(origin + '/')).text();
const heroTag=homeHtml.match(/<section\b[^>]*data-home-hero[^>]*>/)?.[0];
assert(heroTag&&heroTag.includes('data-slide-duration="6000"'),'Homepage hero carousel configuration missing');
assert(homeHtml.includes('aria-label="Previous slide"')&&homeHtml.includes('aria-label="Next slide"'),'Manual hero controls missing');
const contactOptions=contactHtml.match(/<section\b[^>]*data-contact-options[^>]*>[\s\S]*?<\/section>/)?.[0];
assert(contactOptions,'Contact options section missing');
assert(!contactOptions.includes('Drip Mall')&&!contactOptions.includes('Showroom address'),'Duplicated showroom address');
for(const number of ['+2348101168366','+2348080090039'])assert(contactOptions.includes('href="tel:'+number+'"'),'Missing direct contact option '+number);
assert(contactOptions.includes('href="/enquire"')&&contactOptions.includes('href="/catalog"')&&contactOptions.includes('https://wa.me/2348101168366'),'Contact sales actions missing');
const locationSection=contactHtml.match(/<section\b[^>]*data-showroom-location[^>]*>[\s\S]*?<\/section>/)?.[0];
assert(locationSection,'Showroom location section missing');
assert(locationSection.includes('data-showroom-photo')&&locationSection.includes('data-showroom-map'),'Missing location image or map');
assert(locationSection.includes('https://www.google.com/maps?q=')&&locationSection.includes('output=embed')&&locationSection.includes('loading="lazy"'),'Map iframe missing or not lazy loaded');
assert(locationSection.includes('data-showroom-directions')&&locationSection.includes('https://www.google.com/maps/dir/?api=1')&&locationSection.includes('travelmode=driving'),'Driving directions link missing');
assert(locationSection.includes('Drip Mall')&&locationSection.includes('Aminu Kano Crescent'),'Showroom address missing');
assert(!locationSection.includes('allow="geolocation'),'Website must not request location permission');
for (const number of ['+2348101168366', '+2348080090039']) {
  assert(contactHtml.includes('tel:' + number), 'Missing contact telephone: ' + number);
  assert(homeHtml.includes('tel:' + number), 'Missing shared telephone: ' + number);
  assert(homeHtml.includes('"telephone":"' + number + '"'), 'Missing telephone schema: ' + number);
}
assert(homeHtml.includes('https://wa.me/2348101168366'), 'Primary WhatsApp link missing');
for(const html of [homeHtml,contactHtml]){
 const floating=html.match(/<a\b[^>]*data-floating-whatsapp[^>]*>[\s\S]*?<\/a>/)?.[0];
 assert(floating&&floating.includes('https://wa.me/2348101168366'),'Floating WhatsApp link missing');
 assert(floating.includes('data-chat-offer-badge')&&floating.includes('1</span> offer'),'Active offer indicator missing');
 assert(floating.includes('motion-safe:animate-ping')&&floating.includes('animation-iteration-count:3'),'Attention animation must be finite and respect reduced motion');
}
assert(!homeHtml.includes('https://wa.me/2348080090039'), 'Unconfirmed alternate WhatsApp number');
// Use real section tags, not repeated heading text in navigation or RSC payloads.
const sectionPosition=(marker)=>homeHtml.search(new RegExp('<section\\b[^>]*\\s'+marker+'(?:="[^"]*")?(?=\\s|>)'));
const collectionsPosition=sectionPosition('data-home-collections');
const showcasePosition=sectionPosition('data-home-video-showcase');
const featuredPosition=sectionPosition('data-home-featured-products');
assert(collectionsPosition>=0&&showcasePosition>collectionsPosition&&featuredPosition>showcasePosition,'Video showcase order');
const videoTag=homeHtml.match(/<video\b[^>]*\bsrc="\/videos\/(?:showroom-graded|interior-showcase)\.mp4"[^>]*>/i)?.[0];
assert(videoTag,'Missing homepage video element');
const overlayTag=homeHtml.match(/<div\b[^>]*\bdata-showcase-overlay[^>]*>/i)?.[0];
assert(overlayTag&&overlayTag.includes('bg-black/40')&&overlayTag.includes('transition-none')&&overlayTag.includes('inset-0')&&overlayTag.includes('pointer-events-none'),'Showcase overlay must be fixed at 40% across the banner');
assert(!/hover:|gradient|opacity-|brightness-|contrast-|saturate-|backdrop-|mix-blend-|animate-/.test(overlayTag),'Showcase overlay must not animate or change with playback or hover');
const showcaseMediaTag=homeHtml.match(/<div\b[^>]*\bdata-showcase-media[^>]*>/i)?.[0];
assert(showcaseMediaTag,'Missing video media layer');
for (const tag of [showcaseMediaTag,videoTag]) {
  const classes=tag.match(/class="([^"]*)"/)?.[1]??'';
  assert(!/\b(?:opacity|brightness|contrast|saturate|grayscale|sepia|invert|hue-rotate|mix-blend|backdrop|animate|transition|filter)(?:-|\s|$)|hover:/.test(classes),'Showcase media must not apply brightness, opacity, or interactive filters');
}
assert(/\sloop(?:=""|(?=\s|>))/i.test(videoTag),'Video loop not enabled');
assert(/\splaysinline(?:=""|(?=\s|>))/i.test(videoTag),'Inline playback not enabled');
const mediaResponse=await fetch(origin+videoTag.match(/src="([^"]+)"/)[1],{method:'HEAD'});
assert.equal(mediaResponse.status,200,'Video asset missing');
assert((mediaResponse.headers.get('content-type')??'').includes('video/mp4'),'Video content type');
assert(Number(mediaResponse.headers.get('content-length'))>0,'Empty video asset');
assert.equal((await fetch(origin+'/videos/showroom-graded-poster.webp',{method:'HEAD'})).status,200,'Video poster missing');
const offerHtml=await (await fetch(origin+'/offers?utm_source=facebook&utm_campaign=christmas25')).text();
assert(offerHtml.includes('data-offer-landing')&&offerHtml.includes('25% off all products'),'Offer landing missing');
assert(offerHtml.includes('href="/enquire?product='),'Product purchase action missing');
assert(offerHtml.includes('https://www.billzandbucksinteriors.com/offers'),'Offer canonical missing');
const moreOptions=offerHtml.match(/<section\b[^>]*data-offer-more-options[^>]*>[\s\S]*?<\/section>/)?.[0];
assert(moreOptions&&moreOptions.includes('Call now')&&moreOptions.includes('Watch product videos'),'Offer CTA missing');
assert(moreOptions.includes('<details')&&moreOptions.includes('data-offer-call-options'),'Call selector missing');
for(const number of ['+2348101168366','+2348080090039'])assert(moreOptions.includes('href="tel:'+number+'"'),'Missing direct call option: '+number);
assert(moreOptions.includes('href="/catalog"'),'Video catalogue link missing');
for(const html of [offerHtml,homeHtml,await(await fetch(origin+'/shop')).text(),await(await fetch(origin+'/products/living-01')).text()])assert(!html.includes('Request offer price'),'Unwanted price placeholder');
const requestHtml=await (await fetch(origin+'/enquire?product=living-01&utm_source=facebook&utm_campaign=christmas25')).text();
assert(requestHtml.includes('Claim your 25% discount')&&requestHtml.includes('Contemporary living room set'),'Purchase request context missing');
assert(requestHtml.includes('name="source"')&&requestHtml.includes('name="campaign"'),'Campaign form fields missing');
const admin = await fetch(origin+'/admin',{redirect:'manual'});
assert([303,307,308].includes(admin.status),'Anonymous admin request must redirect');
assert((admin.headers.get('location')??'').includes('/admin/login'));
const login=await fetch(origin+'/admin/login');assert.equal(login.status,200);assert((await login.text()).includes('Staff sign in'));
for(const path of ['/products/unknown-product','/a-page-that-does-not-exist']){
 const missing=await fetch(origin+path);
 assert.equal(missing.status,404,'Missing page status');
 const html=await missing.text();
 assert(html.includes('data-interior-not-found')&&html.includes('A little out of place.'),'Friendly interior 404 missing');
 assert(html.includes('Shop 25% off')&&html.includes('Back to home')&&html.includes('Need help? Chat with us'),'Missing 404 recovery actions');
 assert(!html.includes('This page could not be found.'),'Generic 404 copy remains');
}
assert.equal((await fetch(origin+'/enquire')).status,200);
const fakeReceipt=await (await fetch(origin+'/enquire?sent=1&ref=11111111-2222-4333-8444-555555555555')).text();
assert(!fakeReceipt.includes('>Request received<'),'An unsigned URL cannot confirm a purchase request');
assert(fakeReceipt.includes('name="phone"'),'Invalid receipt must display the enquiry form');
const catalog=await (await fetch(origin+'/catalog')).text();
const catalogueIds=["DTm_HcDjYD8","DREwDdmDWcr","DOQX5argoOr","DQuAGZHjR6v","DTzyvddDe3p","DRUVCNIjQWj","DgFNBCLN_6c","DeJrj8WNneN","Dd8qwvTN6H7","Dft27-yNtBc","DgkEv6Eigu6","DgZtgZCtjkM","DgM55tTNlWy","DRPVs8BDeQj"];
let previousPosition=-1;
for(const id of catalogueIds){
 const marker='id="reel-'+id+'"';
 const position=catalog.indexOf(marker);
 assert(position>previousPosition,'Missing or out-of-order catalogue post '+id);
 previousPosition=position;
 assert.equal(catalog.split(marker).length-1,1,'Duplicate catalogue post '+id);
 assert(catalog.includes('https://www.instagram.com/p/'+id+'/'),'Missing original post link '+id);
 assert(catalog.includes('https://www.instagram.com/p/'+id+'/embed/'),'Missing post embed '+id);
}
assert.equal((catalog.match(/id="reel-[A-Za-z0-9_-]+"/g)||[]).length,14,'Expected 14 unique posts');
assert(catalog.includes('data-reel-replay'),'Missing in-page replay control');
assert(catalog.includes('data-reel-actions'),'Missing in-card action overlay');
assert(!catalog.includes('Tap to load Instagram video'),'Old placeholder copy remains');
assert(!catalog.includes('Only one video is loaded at a time'),'Technical copy remains');
assert(catalog.includes('lg:grid-cols-4'),'Four-column desktop gallery');
assert(homeHtml.includes('href="/catalog"'),'Missing catalogue navigation');
const robots = await (await fetch(origin + '/robots.txt')).text();
assert(robots.includes('AdsBot-Google-Mobile'));
assert(robots.includes(domain + '/sitemap.xml'));
const sitemap = await (await fetch(origin + '/sitemap.xml')).text();
for (const path of pages) assert(sitemap.includes('<loc>' + domain + path + '</loc>'), 'Missing sitemap URL: ' + path);
assert(sitemap.includes('image:loc'), 'Missing image sitemap entries');
for (const path of ['/src/lib/site.ts', '/src/app/page.tsx', '/app/page.tsx', '/lib/site.ts', '/.env', '/.git/config', '/collections/not-a-real-collection']) {
  const res = await fetch(origin + path);
  assert.equal(res.status, 404, 'Unexpected source or route exposure: ' + path);
}
assert(homeHtml.includes('BILLZ &amp; BUCKS INTERIORS') || homeHtml.includes('BILLZ & BUCKS INTERIORS'), 'Correct brand name missing');
assert(homeHtml.includes('logo-corrected.webp'),'Corrected logo missing');
for (const path of ['/images/logo.webp', '/images/logo-corrected.webp', '/images/brand-icon.webp', '/icon.png', '/images/living.webp']) assert.equal((await fetch(origin + path)).status, 200);
assert(!homeHtml.includes('src="/_next/image?'),'Homepage images must use direct asset URLs');
// Fetch can replace an explicit Host header with the URL's hostname. Use a
// raw HTTP request so the local production server sees the legacy domain.
const redirectPath = '/shop?utm_source=test';
const redirectUrl = new URL(origin + redirectPath);
const requestHost = (host) => new Promise((resolve, reject) => {
  const get = redirectUrl.protocol === 'https:' ? httpsGet : httpGet;
  const request = get(redirectUrl, { headers: { Host: host } }, response => {
    response.resume();
    resolve({ status: response.statusCode, location: response.headers.location });
  });
  request.setTimeout(10000, () => request.destroy(new Error('Redirect check timed out: ' + host)));
  request.on('error', reject);
});
for (const host of ['billznbucks.com', 'www.billznbucks.com', 'billzandbucksinteriors.com']) {
  const oldHost = await requestHost(host);
  assert.equal(oldHost.status, 308, 'Permanent redirect missing for ' + host);
  assert.equal(oldHost.location, domain + redirectPath, 'Wrong redirect destination for ' + host);
}
const canonicalHost = await requestHost('www.billzandbucksinteriors.com');
assert.equal(canonicalHost.status, 200, 'Canonical domain must not redirect to itself');
console.log('HTTP smoke checks passed: public pages, SEO, images, headers, and invalid/source URLs.');
