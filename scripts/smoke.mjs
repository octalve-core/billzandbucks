import assert from 'node:assert/strict';
const origin = process.env.TEST_ORIGIN || 'http://127.0.0.1:3000';
const domain = 'https://billznbucks.com';
const pages = ['/', '/about', '/collections', '/shop', '/contact', '/privacy', '/collections/living-room', '/collections/bedroom', '/collections/dining-room', '/collections/sideboards'];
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
  if (path === '/') assert(html.includes('FurnitureStore'), 'Missing local business schema');
}
const contactHtml = await (await fetch(origin + '/contact')).text();
const homeHtml = await (await fetch(origin + '/')).text();
for (const number of ['+2348101168366', '+2348080090039']) {
  assert(contactHtml.includes('tel:' + number), 'Missing contact telephone: ' + number);
  assert(homeHtml.includes('tel:' + number), 'Missing shared telephone: ' + number);
  assert(homeHtml.includes('"telephone":"' + number + '"'), 'Missing telephone schema: ' + number);
}
assert(homeHtml.includes('https://wa.me/2348101168366'), 'Primary WhatsApp link missing');
assert(!homeHtml.includes('https://wa.me/2348080090039'), 'Unconfirmed alternate WhatsApp number');
for (const href of ['/collections/living-room','/collections/bedroom','/collections/dining-room','/shop','/contact']) assert(homeHtml.includes(href), 'Missing homepage journey link: '+href);
assert(homeHtml.includes('Request price'), 'Missing product enquiry CTA');
assert(homeHtml.includes('Shopping, made personal.'), 'Missing shopping guidance');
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
for (const path of ['/images/logo.webp', '/images/living.webp']) assert.equal((await fetch(origin + path)).status, 200);
console.log('HTTP smoke checks passed: public pages, SEO, images, headers, and invalid/source URLs.');
