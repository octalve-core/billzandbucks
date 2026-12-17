# Google Ads measurement — GTM-W3HC25WZ

The website loads this public GTM container only on the canonical public host (www.billzandbucksinteriors.com), after affirmative advertising-measurement consent. No GTM noscript fallback bypasses that consent. No ad script is added to the admin layout. Google Analytics and personalized advertising remain denied; do not configure unrelated tags or enhanced conversions without further review.

## Configure the account and the container
1. Google Ads > Goals > Conversions > Summary > Create conversion action > Website. Select manual setup / Use Google Tag Manager. Create a **Submit lead form** action (Primary, Count One, no invented value). Copy its Conversion ID (AW-...) and Conversion Label.
2. In GTM, add the corresponding Google tag and Conversion Linker; use All Pages, because the container is invoked only after consent. Ensure ad_storage and ad_user_data consent requirements for any advertising tags, and do not add GA or remarketing tags.
3. Add data layer variable `transaction_id`. Add Custom Event trigger `bb_enquiry_submitted`. Add Google Ads Conversion Tracking tag with the conversion ID/label and the transaction ID variable. This event comes from the server-verified database receipt, not a raw URL or button click.
4. Optionally create distinct **secondary** Contact conversions with triggers `bb_whatsapp_click` and `bb_phone_click` (Count One). These are intent signals, not actual messages, calls, or sales. Never mark them as purchase events. Do not assign fabricated revenue.
5. In GTM Preview / Tag Assistant, connect to the production domain, accept measurement, verify Google tag/Conversion Linker and the correct conversion action. Test a successful enquiry with an authorized test record, refresh the confirmation page, decline and withdraw consent, and check clicks. Inspect requests for PII and confirm the lead has appeared in Google Ads diagnostics. Publish the container only after testing. Use Google Ads auto-tagging.
6. Pause/hold the paid campaign until one end-to-end test passes. Offline verified sales measurement is a separate future integration.

The website passes only an opaque transaction UUID for the verified enquiry; signed receipt is stored in an HttpOnly cookie rather than the URL. Browser/session dedup and a Google Ads transaction ID must both be configured to minimize duplicates. Click tracking is best effort, not a guaranteed count of outbound conversations. GTM ID alone does not define any Google Ads conversion action or validate attribution.
