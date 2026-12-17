import test from 'node:test';
import assert from 'node:assert/strict';
import {contactEventForHref,googleTagManagerId} from '../src/lib/google-ads.ts';
test('GTM ID and exact business contact links',()=>{
 assert.equal(googleTagManagerId,'GTM-W3HC25WZ');
 assert.equal(contactEventForHref('https://wa.me/2348101168366?text=Hello'),'bb_whatsapp_click');
 assert.equal(contactEventForHref('tel:+2348101168366'),'bb_phone_click');
 assert.equal(contactEventForHref('tel:+2348080090039'),'bb_phone_click');
 for(const url of ['https://wa.me/2348080090039','https://wa.me.example.org/2348101168366','/enquire','mailto:test@example.org','tel:123',''])assert.equal(contactEventForHref(url),null);
});
