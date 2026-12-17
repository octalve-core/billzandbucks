# Billz & Bucks Interiors

Next.js App Router, strict TypeScript, Tailwind CSS v4. Public interior catalogue, Neon-backed assisted sales and admin, optional R2 media management. No payment gateway. Consent-gated Google Tag Manager measurement is available on the public production website.

## Development

Node.js 22 recommended. Run `npm ci`, `npm run typecheck`, `npm run build`, then `npm run dev` for development. Commit the lockfile with intentional dependency updates. CI rejects high or critical npm audit findings.

## Source architecture

- `src/app/`: route entry points, root layout, metadata routes, global theme, icon and error page.
- `src/features/{home,about,collections,shop,contact}/`: individual page assemblies and independent sectional TSX files inside each `component/` directory.
- `src/components/layout/`: header, top-header, footer, chat and promotional pop-up.
- `src/components/shared/`: reusable banner and collection/product grids.
- `src/components/seo/`: safe JSON-LD renderer.
- `src/lib/`: typed site configuration, catalogue and metadata helpers.
- `public/images/`: public marketing assets only.
- Root configuration files remain outside src. The @ alias resolves to src.

## Security

Only files intended for public use belong in public/. App Router exposes page and route handlers, not arbitrary source files. A public GitHub repository is readable by everyone; never commit secrets. Keep environment values outside the repository and add server-only data access and authorization when backend routes are introduced. No proxy is required for this public launch. Security headers, disabled production source maps and disabled framework identification are configured in next.config.ts. CSP currently covers framing, object embedding and base URLs; a stricter script policy must be designed and tested before ad trackers are added. Keep dependencies patched; review npm audit and lock dependency versions.

## Deployment and SEO

Import octalve-core/billzandbucks into Vercel with root ./, Next.js preset, Node 22 and production branch main. Public browsing can work without environment variables; the management portal requires DATABASE_URL and ADMIN_PASSWORD_HASH. The canonical production origin is https://www.billzandbucksinteriors.com. Attach any owned legacy domain and the non-www hostname to the Vercel project with permanent redirects to the canonical origin. Preserve existing mail DNS records. Confirm HTTPS (Vercel handles transport security). Preserve public routes during redesigns.

The live routes /robots.txt and /sitemap.xml are generated automatically. Googlebot and Google AdsBot can access the public landing pages and render assets. Submit https://www.billzandbucksinteriors.com/sitemap.xml after verifying ownership in Google Search Console. Verify FurnitureStore, WebSite and BreadcrumbList structured data with Google Rich Results Test; verify the actual business listing separately in Google Business Profile. Keep the public name, address and phone consistent. Do not add unverified reviews, stock, prices, hours or service areas to structured data.

## Before running ads

Confirm the 25% promotion, product images, descriptive catalogue names, prices/availability with the business, and test the WhatsApp destination. Check mobile navigation, promotion, catalogue, links, contact and actual deployed URL. Google Tag Manager is consent-gated; configure and verify conversion tags in the container before launching Google Ads. GA4 and Meta Pixel are not configured by this repository. See [Google Ads measurement setup](docs/google-ads-measurement.md). Change promotion settings in src/lib/site.ts. Google Search Console and advertising-account verification need owner access.

CI runs TypeScript, production build and HTTP smoke checks. The Actions tab is the source of build status.

## Catalogue and management upgrade

See [deployment and operations](docs/operations.md) for database setup, staff access, image management, customer enquiries, orders and reporting. Public routes are now grouped under `src/app/(store)` without changing URLs. Admin is separate and disabled until securely configured.
