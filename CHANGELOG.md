# Changelog

All notable changes to the **Eon8 Website** (`eon8website`) React + TypeScript application are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [3.11.1] - 2026-12-04

### Changed
- Merged the `main` branch (Ashwin's 3.10.0 to 3.10.5, 27 Nov to 1 Dec) into `merge/backend-frontend`: restored headings, compressed images, mobile fixes, ChatGPT Ads redesign, compact menus, scrollbars, cursor, and live page titles and descriptions.
- Where both branches changed the same thing:
  - Favicon: kept the copy of the live eon8.com icon (3.11.0); removed the redrawn `favicon.svg` and `favicon-192x192.png` and their links. One `theme-color` instead of two.
  - Default share image: the live `banner-1.jpg`; logo in the structured data: `Logo_bg-1.png` (from main).
  - Footer: live typography (Palanquin Dark headings, Poppins links) with main's larger tap targets on links.
  - Blog list description: still editable in the admin; its default is now the live text.
  - Blog post "back" link: keeps the section's own address (/blog or /news) with main's larger tap target.
  - Service pages: pages created in the admin keep working and now also show the bottom call-to-action form.
  - Discord game marketing page: main's new card layout, with the WebP image.

---

## [3.11.0] - 2026-11-28

### Added
- `npm run test:visual`: full-page screenshots of 25 page types at 375/768/1024/1440 px compared with a saved baseline (local Chrome, no download). `tests/style-audit.mjs` measures fonts, alignment, logos and animations on any site for live-vs-new comparisons. `docs/WORKFLOW.md` describes how each migration task is checked.
- Site Settings: "Header logo in dark mode".

### Changed
- Images: WebP copies of 537 PNG/JPG files (134.6 MB -> 28.2 MB); pages use them, originals stay for old URLs and share images. Pages now download 67% fewer image bytes.
- Header logo 39 px high on phones and 45 px on tablets, as on eon8.com; dark mode shows the light-text logo instead of an inverted image.

### Fixed
- Layout shift while pages load: loading placeholders fill the screen and hero images reserve their size (CLS under 0.1 on 35 of 36 measured page/width pairs, was 2 of 36).

---

## [3.10.5] - 2026-12-01

### Fixed
- **Mobile Menu Scroll Lock & Hidden Scrollbar (`Navbar.tsx`, `RootLayout.tsx`, `index.css`)**:
  - Removed the visible vertical blue scrollbar inside the mobile navigation drawer by adding a `.no-scrollbar` utility in `src/index.css` and applying it to the mobile drawer `<nav>`.
  - Fixed Lenis intercepting wheel/touch scrolling inside expanded mobile submenus (such as `Crypto`, `NFT`, and `Our Services`) by enabling `allowNestedScroll: true` in `RootLayout.tsx`, adding `data-lenis-prevent` + `overscroll-contain` + `touch-pan-y` + `h-[100dvh]` across the mobile drawer, desktop dropdowns, `CaptureModal.tsx`, `FloatingWidgets.tsx`, and the `ChatgptAdsAgencyPage.tsx` modal, and locking background body scroll while the mobile menu is open.

---

## [3.10.4] - 2026-11-27

### Improved & Fixed
- **Minimal Brand Cursor (`NeonCursor.tsx`, `NeonCursor.css`)**:
  - Removed the blurry `.cursor-glow` neon glob, heavy box-shadow glow, and white border ring around `.cursor-main`.
  - Refined the cursor to a crisp `9px` solid `#FD5900` inner dot + subtle `28px` `1.5px` trailing outer ring.
  - Added navbar awareness (`#site-header, header`): moving over the navbar cleanly fades out the outer ring (`opacity: 0`) and keeps only the crisp steady inner dot (no enlargement over nav items).
- **Official EON8 Favicon Suite (`public/`, `index.html`)**:
  - Replaced the leftover Vite purple SVG favicon with EON8's official orange `"8"` on midnight-navy mark across `favicon.svg`, `favicon.ico` (16/32/48px), `favicon-32x32.png`, `favicon-192x192.png`, `apple-touch-icon.png` (180×180), and exact live WordPress `/wp-content/uploads/2019/07/favicon.png`, plus `theme-color` (`#071124`) and `msapplication-TileImage`.
- **Full Live `www.eon8.com` SEO & Metadata Parity (`index.html`, `PageSeo.tsx`, `build-seo-manifest.ts`, `server/seoApi.ts`, `server/seoManifest.ts`, `TestimonialsAndFaqSection.tsx`, 15 page/data modules)**:
  - Synced exact live `<title>` and `<meta name="description">` across all React `<PageSeo>` pages (`Home`, `About`, `Contact`, `AI Agent`, `AI Video`, `Blog Hub`, `ChatGPT Ads Blog`, `ChatGPT Ads Education`), policy/service data modules (`privacy-policy-2`, `ads-amazon-marketing-agency`, `seo-services-funnel`, `d2c-branding-and-growth-agency`, `quora-com-complaint-removal`, `remove-complaints-from-google-search`, `remove-negative-reviews-back`, `whatsapp-marketing-services`), and `noIndex` on `ThankYouPage` & `NotFoundPage`.
  - Downloaded live `/wp-content/uploads/2022/07/banner-1.jpg` (`1000×500`) as the default OG/Twitter share image.
  - Upgraded both client-side (`PageSeo.tsx`) and server-side (`server/seoApi.ts`, `server/seoManifest.ts`) SEO output with Rank Math `robots` directives (`follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large`), `og:locale`, `og:site_name: Eon8`, `og:image:secure_url`, `og:image:alt`, `article:*` timestamps/section, `twitter:site` / `twitter:creator` (`@eon8digital`), site-wide Google/Facebook/DMCA verification tags, Chennai HQ `Place`/`PostalAddress`, `AboutPage`/`ContactPage` schema types, `WebSite` `SearchAction`, and automatic `FAQPage` JSON-LD in `FaqAccordionSection`.

---

## [3.10.3] - 2026-11-27

### Improved
- **Minimal EON8-Themed Global Scrollbars (`src/index.css`)**: Styled minimal, thin, rounded scrollbars (`5px` global / `4px` `.custom-scrollbar`) with transparent tracks, subtle EON8 blue/slate thumbs that shift to `#FD5900` on hover, zero arrow buttons, and Firefox fallback via `@supports not selector(::-webkit-scrollbar)`. Added `.custom-scrollbar` to modal and floating drawer scroll containers (`CaptureModal.tsx`, `FloatingWidgets.tsx`, `ChatgptAdsAgencyPage.tsx`).
- **Compact Navbar Dropdowns (`Navbar.tsx`)**: Converted the 14-item `Crypto` dropdown into a clean 2-column grid (`w-[520px]`, `265px` tall — eliminating its tall vertical scrollbar), tightened mega-menu spacing (`NFT` `356px`, `Our Services` `495px`), and moved scroll clamping cleanly to the outer panel so all 5 menus render with `0` unnecessary vertical scrollbars across `1024px`–`1440px`.
- **Refined ChatGPT Ads Hero (`ChatgptAdsAgencyPage.tsx`)**: Replaced the loud multi-color hero & oversized preview bezel with a restrained, editorial EON8 deep-navy hero and a compact monochrome preview card (`382px` tall, fitting comfortably above the fold at `1440×820`) plus unified `#0053C6` / `sky-400` + `#FD5900` brand accents across the page.

---

## [3.10.2] - 2026-11-27

### Changed & Removed
- **Removed ChatGPT Ads Pricing Section (`ChatgptAdsAgencyPage.tsx`)**: Removed the `"AI Visibility Packages — Start with 90 days."` pricing cards section (`₹9,900` / `₹19,900` / `₹12,000`), `#packages` anchor, and package dialog state so visitors convert via custom AI Visibility Audit or 30-Minute Strategy Call flows.
- **Full EON8 AI Theme, Typography & Layout Alignment (`ChatgptAdsAgencyPage.tsx`, `ChatgptAdsSubPage.tsx`)**:
  - Rebuilt `/chatgpt-ads-agency` with EON8's shared `ServiceHeroSection` (`theme="ai"`, studio glass interactive preview frame), indigo/cyan/`#FD5900` vertical tokens, `font-heading` / `font-body` typographic scale, `ProcessRoadmapSection`, `FaqAccordionSection`, `DiscoveryCallSection`, and `BottomCtaBanner`.
  - Upgraded `/chatgpt-ads-agency/blog` and `/chatgpt-ads-agency/education` to EON8's 12-column editorial + sticky sidebar layout (inline `LeadCaptureCard` + EON8 AI hub navigation + `DiscoveryCallSection` + `BottomCtaBanner`), matching `AIAgentPage`, `AIVideoPage`, and `BlogPostPage` across Light and Dark modes.

---

## [3.10.1] - 2026-11-27

### Fixed
- **Full-Site Responsive & Mobile QA (`320px`, `375px`, `430px`, `768px`, `1024px`, `1150px`, `1280px`, `1440px`)**:
  - **Short-Viewport Modal Scrollability (`CaptureModal.tsx`)**: Added `max-h-[92vh] overflow-y-auto overflow-x-hidden` so the consultation form never clips vertically on short mobile/landscape viewports (`320×568`, `375×667`), wrapped the captcha row cleanly on `320px`, and enlarged the Refresh Captcha icon button to `32×32px` with `aria-label`.
  - **Mobile Drawer & Quick Contact Drawer (`Navbar.tsx`, `FloatingWidgets.tsx`)**: Replaced overshooting spring transitions with crisp `0.22s easeOut` slide transitions (preventing right-edge overshoot on `320px`/`375px`), added `Escape` key closing, `role="dialog" aria-modal="true"`, `aria-expanded` on mobile submenu toggles, `max-w-[calc(100vw-16px)] overflow-y-auto` on the quick contact drawer, upgraded mobile drawer phone/email tap targets to `min-h-[36px]`, and synced `useSiteSettings()` (`contact.phone`, `contact.whatsapp`, `contact.address`).
  - **Mobile Tap Targets (`ContactPage.tsx`, `ChatgptAdsAgencyPage.tsx`, `ChatgptAdsSubPage.tsx`)**: Upgraded all `<24px` standalone links and service CTA buttons to `min-h-[36px] py-1.5` (`ContactPage` phone/email + responsive map height `h-[320px] sm:h-[420px] lg:h-[540px]`, `ChatgptAdsAgencyPage` mock ad CTA / phone trust strip / 4 Explore capability buttons + `useSiteSettings()`, and `ChatgptAdsSubPage` back link / anchor pills / 5 article links).
  - **Narrow `320px` Forms, Tables & Pricing Polish (`LeadCaptureCard.tsx`, `TestimonialsAndFaqSection.tsx`, `PricingMatrixSection.tsx`, `AdminDashboardPage.tsx`)**: Adjusted dial-code column width (`94px` at `320px`), tightened `DiscoveryCallSection` Mon–Fri day grid spacing at `320px`, added a mobile-only `"Swipe →"` scroll hint above `PricingMatrixSection` tables, and wrapped the Admin Removed Baseline table in `overflow-x-auto`.

---

## [3.10.0] - 2026-11-27 (main: headings restored, images compressed)

### Added & Restored
- **100% Missing Headings Restored (`148/148` across all `57` URLs from the 25 Nov Gap Report)**:
  - **High-Priority Pages (Tue 24 Nov)**: Restored complete sections, pricing tables, testimonials, and headings across `ads-amazon-marketing-agency.ts` (19 headings + pricing plans + 5 named client testimonials), `seo-services-funnel.ts` (12 headings + Before/After comparison + `10000/20000/30000 INR / Monthly` packages), `instagram-marketing-funnel.ts` (7 headings + `RS. 25000/35000/50000 Monthly` packages), `erp-software-development.ts` (7 headings), `whatsapp-marketing-services.ts` (15 headings including numbered `1.`–`10.` portfolio + Rich Media + Real Growth Metrics + How To Get Started + Quick Contact), `crm-software-development.ts`, `top-digital-marketing-agency-malaysia.ts` (4 headings + expanded copy), and `online-marketing-is-important-for-small-and-big-businesses-know-the-top-reasons-why.ts`.
  - **Medium Content Gaps & Remaining Headings (Thu 26 Nov)**: Restored all missing pillar/step titles across 10 Crypto service pages (`CryptoSectionRenderer.tsx` + `crypto-pr-services.ts` + `crypto-kol-agency.ts`), 10 NFT/Discord pages (`discord-game-marketing-agency.ts`, `discord-moderation-services.ts`, `nft-collection-marketing.ts`, `nft-community-marketing.ts`, `nft-game-discord-marketing.ts`, `nft-pr-services.ts`, `nft-reddit-marketing.ts`, `nft-telegram-marketing.ts`, `nft-twitter-marketing.ts`, `nft-youtube-marketing.ts`), `PortfolioPages.tsx` (`case-study-hidden-secret`), `AIAgentPage.tsx`, `TwitterInfluencerPage.tsx`, `BlogListPage.tsx` (`POSTS_PER_PAGE = 21` so #19 YouTube & #20 LinkedIn guides display on page 1), and 24 service/package data modules (including `bottomCta` support in `OurServicesPage.tsx` + `types.ts` and named `items` testimonials in `TestimonialsAndFaqSection.tsx`).
  - **Thin High-Gap Pages Expanded**: Added full FAQ sections and workflow roadmaps to `immersive-vr-marketing.ts`, `game-marketing-agency-video-mobile-gaming.ts`, `nft-influencer-marketing-agency.ts`, `remove-negative-reviews-back.ts`, `remove-complaints-from-google-search.ts`, `quora-com-complaint-removal.ts`, and `clean-negative-search-results-2.ts`.

### Performance
- **Existing Image Compression (`C22` / `F05`)**: Compressed 402 oversized PNG, JPG, JPEG, and animated GIF files in-place under `public/wp-content/uploads/` while preserving exact filenames, URLs, and alpha transparency — cutting `public/wp-content/uploads/` from `153 MB` down to `55 MB` (**99.1 MB saved**, `-72.1%` across raster images: PNG `-76.2%`, JPG `-60.4%`, `Effective-sms.gif` `-85.5%`, `insta-enquiry.gif` `-84.6%`).

### Fixed
- **Server-Side Service `og:image` Manifest (`scripts/build-seo-manifest.ts`)**: Fixed `hero?.image` lookup to read `hero?.mediaSrc || hero?.image || firstSplitImage`, raising custom `og:image` coverage in `dist/seo-manifest.json` from `2` to `68` pages.
- **Mobile Tap Targets (`375px` QA)**: Added `min-h-[36px]` / vertical hit-area padding to footer links (`Footer.tsx`), homepage card/CTA links (`HomePage.tsx`), blog hub & post links (`BlogListPage.tsx`, `BlogPostPage.tsx`), feature cards (`FeatureGridSection.tsx`), case studies (`PortfolioPages.tsx`), and `ChatgptAdsAgencyPage.tsx` — eliminating baseline `<24px` tap-target warnings across all 308 routes.
- **Frontend & Content Bugs Fixed**:
  - Wired `useSiteSettings()` into the `HomePage.tsx` pre-footer CTA bar so admin contact settings update homepage phone/WhatsApp/email/address consistently with `Footer.tsx`.
  - Fixed `"SPromote your P2E NFT game..."` wrong copy-paste CTA in `nft-instagram-marketing-agency.ts`.
  - Fixed `"DEDICATED ACCOUUNT MANAGER"` typo in `ppc-packages.ts`.
  - Fixed truncated `"Transforming Marketing with"` heading in `immersive-vr-marketing.ts`.
  - Fixed malformed `"Real Estate"` / `"Industries We Serve"` cards jammed inside the service grid in `clean-negative-search-results.ts`.
  - Fixed `"View our Works"` buttons opening the contact modal (`href: "#"`) instead of navigating to `/works` in `search-engine-marketing-service-chennai.ts` and `search-engine-optimization-services-chennai.ts`.
  - Fixed leading `" — "` em-dash bug when `b.title` is empty in `TwitterInfluencerPage.tsx` and removed duplicate Unicode checkmarks/emojis in `game-marketing-agency-video-mobile-gaming.ts`.

---

## [3.10.0] - 2026-11-27 (merge/backend-frontend: editable pages, news and newsletters)

### Added
- **Admin > Pages**: edit the content of 128 existing pages (services, packages, landing pages, crypto, NFT, influencer and policy pages) from a form built from each page's own content: text, rich text, lists, buttons, images from the media library and sections (add, remove, reorder, duplicate). Save as draft or publish, view history, reset to original.
- **New pages from the admin** at `/<slug>/`: "Landing page" (hero with enquiry form + sections such as cards, text + image, process, FAQ, pricing, logos) or "Simple page" (content blocks like a blog post); can start as a copy of an existing landing page. Added to the sitemap with their own SEO tags.
- **News and newsletters**: articles have a content type; `/news/` and `/newsletter/` list pages and `/news/<slug>/`, `/newsletter/<slug>/` URLs, with SEO tags, sitemap entries and 301s between sections.
- **Logos & favicon** in Site Settings (header logo, footer logo, favicon, default share image), chosen from the media library.
- e2e: 28 new checks (168 in total).

### Changed
- Typography matched to the live eon8.com (measured at 1440 px): menu in Alata 14 px, header button in Poppins 17 px, footer headings in Palanquin Dark 500 and footer text in Poppins; home hero heading 72 px / 1.2, section headings 40–64 px as on WordPress, card headings 24 px, body text 18 px / 500 in #424654; header logo 50 px high.

### Fixed
- Admin pages no longer overflow to the right on narrower screens.

---

## [3.9.0] - 2026-11-25

### Added
- **Lead encryption at rest**: lead personal data (name, email, phone, company, message and other form fields) is stored with AES-256-GCM (`server/lib/crypto.ts`, key in `DATA_ENCRYPTION_KEY`, optional `DATA_ENCRYPTION_KEY_OLD` for key rotation). Existing plain-text rows are encrypted on startup; admin search still works. Site Settings shows whether encryption is on.
- **Encrypted backups**: `deploy/backup.sh` encrypts the database dump and uploads archive with `BACKUP_PASSPHRASE` (`.dump.enc`, `.tar.gz.enc`); the restore command is in `docs/DEPLOYMENT.md`.
- **Old WordPress URLs**: old Rank Math / WordPress sitemap URLs (`sitemap_index.xml`, `*-sitemap.xml`, `wp-sitemap*.xml`) redirect to `/sitemap.xml`; dated post URLs (`/YYYY/MM/DD/<slug>`) and `/blog-<slug>` redirect to `/blog/<slug>/`.
- Smoke test checks the sitemap redirect and lead encryption status; e2e covers the new redirects and encryption (140 checks).

### Not encrypted, on purpose
- Blog posts, news and pages stay plain text: they are public, and encrypting them would break search, the sitemap and SEO. Admin passwords remain scrypt hashes and sessions are stored as token hashes.

---

## [3.8.0] - 2026-11-25

### Fixed
- **Deployment guide and Nginx**: get the HTTPS certificate before enabling the site (Nginx cannot load `listen 443 ssl` blocks without certificate files); `certbot certonly --standalone` with stop/start hooks so renewals stay automatic. Production config now has the certificate paths filled in.
- **Blog posts at 320px**: long links (e.g. the Discord developer URL) wrap instead of widening the page.
- **Capture modal and ChatGPT Ads audit dialog**: keyboard focus stays inside the dialog and returns to the opening button on close (`src/lib/useFocusTrap.ts`).
- **Media file names**: 11 files with zero-width spaces, spaces, Cyrillic or decorative Unicode characters or a 231-character name renamed to plain ASCII names; references updated.

### Added
- `deploy/nginx/eon8-staging.conf` for stage.eon8.com (noindex header), and an optional office-IP allow-list for the admin in `eon8.conf`.
- `deploy/deploy.sh` (backup, pull, rebuild, health check, automatic rollback) and `deploy/smoke-test.sh` (read-only checks after a deploy).
- `tests/url-check.mjs` + `tests/live-urls.txt` (`npm run test:urls -- <url>`): checks all 308 old WordPress URLs on any environment.
- Tawk.to live chat as a Site Settings option (property / widget ID), allowed in the CSP, shown on public pages only.
- `generate_lead` event in the GTM data layer when a lead is saved, for conversion tracking.
- Google Search Console verification files (`google2013d7c7aad306e8.html`, `googlea8dfcc88bc452faa.html`) carried over from WordPress.
- `.gitattributes`: shell scripts and server configs always use LF line endings.

### Changed
- GTM, Google Ads and chat scripts are no longer added to the admin page, so staff visits are not counted.

---

## [3.7.0] - 2026-11-25

Merge of `main` (v3.4.0–v3.6.0) with `feature/backend-db-admin` into one codebase.

### Changed
- **Backend now runs on PostgreSQL** (`server/lib/db.ts`, `server/migrations/`): blog CMS, admin users with admin/editor roles, leads, redirects, page SEO, site settings, post revisions and audit log. Replaces the JSON-file storage (`data/cms-content.json`, `data/leads.json`) and the single-admin login.
- **Leads**: forms keep the `SpamHoneypotField` + timing check from 3.5.0; the server stores spam with status `spam` instead of discarding it, emails real leads over SMTP, and returns validation / rate-limit errors that the forms show. The Leads Inbox is now the admin "Leads" tab (`AdminLeadsView`).
- **Server-side SEO**: the 3.5.0 SEO manifest is kept and now feeds `server/seoManifest.ts`; admin Page SEO overrides apply on top, so each page gets one set of tags. Canonicals keep the WordPress trailing slash (also in `PageSeo.tsx`). Legacy WordPress 301s (`?p=`, `/feed/`, `/tag/`, `/author/`, manifest redirects, `/<post>/` → `/blog/<post>/`) run after admin redirects. CSP header kept and widened for Google Tag Manager / Ads.
- **Deployment**: one set of deployment files — `Dockerfile` (Node 24), `docker-compose.yml` (local Postgres), `docker-compose.prod.yml`, `deploy/ecosystem.config.cjs`, `deploy/nginx/`, `deploy/backup.sh`, CI with Postgres + backend e2e tests. Removed the duplicate root `ecosystem.config.cjs` and `deploy/nginx.conf`.

### Removed
- `src/pages/admin/components/AdminLeadsInbox.tsx` (replaced by `AdminLeadsView.tsx`), `src/components/LeadHoneypot.tsx` (replaced by `SpamHoneypotField`).

---

## [3.6.0] - 2026-11-24

### Performance
- **Compressed Hero & Showreel Videos (`F04`)**:
  - Re-encoded `public/wp-content/uploads/2026/06/banner_vid.mp4` (`16 MB` → `899 KB`, `-94%`, faststart H.264, muted) and `public/wp-content/uploads/2026/10/1-1.mp4` (`55 MB` → `10.6 MB`, `-81%`, faststart 720p H.264/AAC), saving ~59.5 MB in media payload, and added `preload="metadata"` on `HomePage.tsx`.
- **Lazy-Loaded 145 KB Blog Index Out of Main Bundle (`C17`)**:
  - Extracted `ADMIN_DASHBOARD_PATH` to `src/lib/cms/constants.ts` and moved `DynamicSlugRoute` into lazy-loaded `src/pages/blog/DynamicSlugRoute.tsx` so `App.tsx` no longer eagerly bundles `blogIndexData.ts` onto non-blog routes.

### Fixed
- **Restored Missing High-Gap Page Sections (`Content Gaps` / `Missing Sections`)**:
  - Restored pricing tiers (`250/350/650 USD`, `18000/35000/65000 INR`, `10000/20000/30000 INR`), separated `Off-Page SEO` / `Technical SEO` / `W3C Compliance`, filled empty SEO service tabs, restored the 5-step Performance Marketing campaign roadmap, restored the 4 PPC ad-type cards + hero subtitle, expanded AR & VR marketing sections/roadmaps, and enriched the Poorvika, Cake Square, and Hidden Secret case studies across `best-seo-agency.ts`, `performance-marketing-agency.ts`, `ppc-company-chennai.ts`, `instagram-marketing-agency-services-instagram.ts`, `instagram-markting-agency.ts`, `seo-agency-in-bangalore.ts`, `augmented-reality-agency.ts`, `vr-product-marketing.ts`, and `PortfolioPages.tsx`.

### Added
- **Production Deployment Package, CI & Updated Documentation (`E01`, `E03`, `E05`, `E08`, `C25`)**:
  - Added multi-stage Node 22 `Dockerfile`, persistent-volume `docker-compose.yml`, PM2 `ecosystem.config.cjs`, hardened Nginx reverse-proxy template (`deploy/nginx.conf`), GitHub Actions CI workflow (`.github/workflows/ci.yml`), and rewrote `README.md` to accurately document the React 19 + Node CMS/Leads architecture and deployment steps.

---

## [3.5.0] - 2026-11-24

### Security
- **Removed Hardcoded Credentials & Browser-Only Production Fallback (`server/cmsApi.ts`, `src/lib/cms/provider.ts`, `src/pages/admin/components/`)**:
  - Removed all hardcoded default admin credentials (`admin@eon8.com` / `Eon8Admin@2026`) from server and client code (`C01`), and removed `BrowserFallbackCmsProvider` so edits never silently fall back to browser `localStorage` (`C05`).
  - Enforced startup credential & session-secret validation (`validateCmsSecurityConfig`): `server/prodServer.ts` refuses to start if `CMS_ADMIN_EMAIL`, `CMS_ADMIN_PASSWORD` (`>= 10` chars, non-placeholder), or `CMS_SESSION_SECRET` (`>= 32` chars, non-placeholder) are missing or weak, and automatically rotates stored secrets & invalidates old tokens when `CMS_SESSION_SECRET` changes (`C02`).
  - Hardened login rate limiting (`C04`) to use `req.socket.remoteAddress` unless `TRUST_PROXY=true` and evict expired IP buckets; added `HttpOnly` + `Secure` cookies on HTTPS/production, strict `path.relative` directory containment checks (`C06`), binary magic-byte image signature validation on uploads (`C07`, `D05`), safe `decodeURIComponent` returning HTTP `400` instead of crashing (`C03`), and full security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **Restricted Supabase RLS Policies (`supabase/schema.sql`)**:
  - Added an allowlisted `public.cms_admins` table + `public.is_cms_admin()` security-definer helper so only explicitly allowlisted admins/editors can write blog content (`C08`).

### Added
- **Server-Side SEO HTML Injection, Real HTTP `404`/`301`, Dynamic `/sitemap.xml` & Compression (`scripts/build-seo-manifest.ts`, `server/prodServer.ts`)**:
  - Added build-time `scripts/build-seo-manifest.ts` generating `dist/seo-manifest.json` across all 153 pages, 169 blog posts, and 41 legacy redirects.
  - Updated `server/prodServer.ts` to inject exact per-route `<title>`, `<meta name="description">`, canonical, `robots`, OpenGraph, Twitter Cards, and Schema.org JSON-LD directly into raw HTML (`C02 SEO`), emit true HTTP `301` redirects for legacy WordPress slugs, root blog slugs (`/<slug>` -> `/blog/<slug>`), `/feed/`, `/author/`, `/tag/`, and `/?p=` (`C01`/`C08 SEO`), return true HTTP `404` for unknown routes & `/wp-admin` probes (`C03 SEO`), serve live dynamic `/sitemap.xml` synced with CMS edits (`A17`), and enable Brotli/Gzip compression (`E03`) + 1-year `immutable` caching on hashed `/assets/*` (`F06`).
- **Synced 164 Live Rank Math Blog Titles & Meta Descriptions (`src/pages/blog/blogIndexData.ts`)**:
  - Populated exact live WordPress Rank Math `metaTitle` and `metaDescription` fields onto all 164 non-colliding blog post entries (`C06 SEO`), flowing automatically into `BlogPostPage.tsx`, the Admin SEO Studio, and server-side HTML injection.
- **Built-In Lead Capture Backend, Anti-Spam Protection & Admin Leads Inbox (`server/leadsApi.ts`, `src/lib/leadSubmission.ts`, `src/components/ui/SpamHoneypotField.tsx`, `src/pages/admin/components/AdminLeadsInbox.tsx`)**:
  - Added `/api/leads` (mounted in both `vite.config.ts` and `server/prodServer.ts`) persisting every website form submission atomically to gitignored `data/leads.json` with optional server-side `LEAD_WEBHOOK_URL` forwarding (`B01`, `C11`).
  - Added multi-layer anti-spam (`B02`) across all 6 website forms (`LeadCaptureCard`, `QuickCallbackBanner`, `CaptureModal`, `FloatingWidgets`, `DiscoveryCallSection`, and `ChatgptAdsAgencyPage`): off-screen honeypot trap (`companyFax`), minimum human timing check, per-IP rate limiting (10/15min), and strict field validation.
  - Added **Leads Inbox** inside `/admin-dashboard` (`A10`) with live unread badge, KPI metrics, search & status filters (`New`, `Contacted`, `Qualified`, `Won`, `Archived`), internal sales notes, one-click WhatsApp/Email/Call outreach, and formula-injection-safe CSV export (`/api/leads/admin/export.csv`), plus `public.leads` RLS schema in `supabase/schema.sql`.

---

## [3.4.0] - 2026-11-24

### Changed
- **ChatGPT Ads Agency Full EON8 Theme UI Rebuild (`src/pages/chatgpt/ChatgptAdsAgencyPage.tsx`, `src/pages/chatgpt/ChatgptAdsSubPage.tsx`)**:
  - Rebuilt `/chatgpt-ads-agency`, `/chatgpt-ads-agency/blog`, and `/chatgpt-ads-agency/education` in 100% native React TSX + Tailwind CSS v4 + Lucide React using EON8's `ai` navy/electric-blue + `#FD5900` orange design system, full Light + Dark mode support, and shared `Navbar`, `Footer`, `NeonCursor`, `FloatingWidgets`, and `CaptureModal` integration via `RootLayout.tsx`.
  - Retained the interactive 4-industry AI search/ad preview, expandable package work-scope cards, FAQ accordion, process roadmap, and accessible audit modal wired to `submitLeadEnquiry()`, eliminating all `768px` horizontal overflow and `<12px` mobile text (`C21`).
  - Removed standalone `src/styles/chatgpt-ads.css`.

### Fixed
- **Navbar `1024px`–`1280px` Overflow & Mega-Menu Viewport Clamping (`src/components/Navbar.tsx`, `src/components/Footer.tsx`)**:
  - Aligned Navbar and Footer containers to `max-w-7xl`, tightened `lg` (`1024px`–`1279px`) nav sizing/spacing so `Get Started` never overflows right, and anchored the `Our Services` mega-menu cleanly within header bounds (`C10`, `C18`, `C26`).
- **Invisible Cursor Bug & `NeonCursor` Performance (`src/components/NeonCursor.tsx`, `src/components/NeonCursor.css`, `src/layouts/RootLayout.tsx`)**:
  - Scoped `cursor: none !important` strictly to `html.neon-cursor-active` under `@media (pointer: fine) and (prefers-reduced-motion: no-preference)`, keeping native cursors visible on `/admin-dashboard`, touch/reduced-motion devices, and all text inputs (`input`, `textarea`, `select`) (`C09`).
  - Replaced React `useState` on `mousemove` with Framer Motion `useMotionValue` + `useSpring` (zero React re-renders per mouse move) and disabled `Lenis` smooth scrolling when `prefers-reduced-motion: reduce` is active (`C16`).
- **Z-Index Scale & Accessible `CaptureModal` (`src/components/CaptureModal.tsx`, `src/components/FloatingWidgets.tsx`, `src/components/Navbar.tsx`)**:
  - Standardized layering (`FloatingWidgets` `z-30`, `Navbar` `z-40`, `CaptureModal` `z-[60]`, `NeonCursor` `z-[99999+]`) and added `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, accessible close label, and `Escape` dismissal to `CaptureModal` (`C14`, `C15`).
- **Privacy Policy & Legal `320px` Layout Fixes (`src/pages/policy/PolicyPage.tsx`, `src/pages/policy/policyPagesData.ts`)**:
  - Added `break-words [overflow-wrap:anywhere]` to prevent `https://policies.google.com/technologies/ads` from overflowing at `320px`, replaced the `www.website.com` placeholder with `www.eon8.com`, and formatted CCPA/GDPR rights as structured bullet lists (`C20`).
- **Frontend SEO Structured Data, `og:image`, `noindex`, Robots/Sitemap & Blog Sidebar Form (`src/components/sections/PageSeo.tsx`, `src/pages/blog/BlogPostPage.tsx`, `src/pages/services/`, `public/robots.txt`, `scripts/generate-sitemap.ts`)**:
  - Restored Schema.org `@graph` JSON-LD (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, and `BlogPosting` on articles), default `og:image`, `og:site_name`, and Twitter Card tags across all routes.
  - Preserved live `noindex` directives on `/ads-amazon-marketing-agency`, `/instagram-marketing-funnel`, and `/seo-services-funnel`, excluded them (plus `nft-marketing-services-testing`) from `public/sitemap.xml` (`305` URLs), and disallowed `/admin-dashboard` & `/api/` in `public/robots.txt`.
  - Restored the sticky consultation enquiry form (`#blog-sidebar-enquiry`) in `BlogPostPage.tsx` (`B03`).
- **Case-Colliding Asset & Node Engine (`public/wp-content/uploads/2022/11/launch-influencer.svg`, `src/pages/influencer/data/influencerAgencyData.ts`, `package.json`)**:
  - Renamed `Launch.svg` -> `launch-influencer.svg` to eliminate the macOS/Windows case collision with `launch.svg` (`C23`) and declared `"engines": { "node": ">=22.18.0" }` (`C13`).

---

## [3.3.0] - 2026-11-18

### Added
- **Hidden Blog Editorial Admin Studio (`/admin-dashboard`)**:
  - Built a standalone, unlinked, `noindex` editorial CMS portal (`src/pages/admin/AdminDashboardPage.tsx`, configurable via `VITE_ADMIN_PATH`) protected by email & password authentication (`scrypt` + constant-time verification + `HMAC-SHA256` `HttpOnly` session cookies + login rate limiting), seeded from `.env` (`CMS_ADMIN_EMAIL` / `CMS_ADMIN_PASSWORD`) with live credential rotation inside **Security & Account**.
  - Added full CRUD across all 169 baseline blog articles and newly authored posts: **Visual Rich-Block Editor** (H2/H3/H4 headings, rich-text formatting bar for bold/italic/accent/links, bullet & numbered lists, interactive tables, blockquotes, CTA buttons, and inline images), one-click **Markdown Import/Export**, **Write / Split / Live Eon8 Preview** modes, **Draft vs Published** status, **Featured Editorial Picks** spotlight on `/blog`, **Category Manager**, **Media Library & Drag-and-Drop Image Uploader** (`public/uploads/blog/`), bulk actions, duplicate post, slug-rename redirects, and baseline post restore.
  - Added **SEO & SERP Suite** with custom URL slug conflict validation, custom meta title & description, OpenGraph image overrides, live Google SERP snippet preview, auto word-count/read-time calculation, and a 7-point SEO Readiness score.
  - Built self-contained Node API middleware (`server/cmsApi.ts` mounted in `vite.config.ts` for `npm run dev` / `npm run preview` and `server/prodServer.ts` for `npm start`) behind a provider adapter (`src/lib/cms/provider.ts`) with ready-to-run `supabase/schema.sql` for future Supabase migration.

### Fixed & Refactored
- **Wired ChatGPT Ads Agency Audit & Package Modal (`src/pages/chatgpt/ChatgptAdsAgencyPage.tsx`)**:
  - Connected `handleAuditSubmit` to `submitLeadEnquiry()` with email/WhatsApp capture plus instant webhook delivery, pre-filled WhatsApp/mailto handoff, and `/thank-you` link.
- **Removed Remaining Scraper `"Elementor"` Naming & Hex Widget IDs**:
  - Renamed `ElementorInfluencerPage.tsx` -> `CreatorPlatformPage.tsx` (`creatorPlatformData.ts`), `ElementorNftPage.tsx` -> `CommunityGrowthPage.tsx` (`src/pages/nft/data/community/`), and `'elementor-delivery'` -> `'split-delivery'` in `PolicyPage.tsx` / `policyPagesData.ts`, stripping all dead `elementorPageClass`, `widgetId`, `colId`, `headingWidgetId`, and `textWidgetId` scraper metadata.

---

## [3.2.0] - 2026-11-18

### Added
- **Unified Lead Delivery Utility (`src/lib/leadSubmission.ts`)**:
  - Wired `LeadCaptureCard`, `QuickCallbackBanner`, `CaptureModal`, `FloatingWidgets`, and `DiscoveryCallSection` through `submitLeadEnquiry()` with optional `VITE_LEAD_WEBHOOK_URL` / `VITE_API_URL` webhook delivery plus one-click WhatsApp, `mailto:`, and `/thank-you` confirmation links.
- **Canonical & OpenGraph Metadata + Hash-Aware Scroll (`src/components/sections/PageSeo.tsx`)**:
  - Added dynamic `<link rel="canonical">`, `og:title`, `og:description`, and `og:url` tags across all routes (including `HomePage`, `NotFoundPage`, `ChatgptAdsAgencyPage`, `ChatgptAdsSubPage`, and canonical `/blog/:slug` tags on `BlogPostPage`), plus automatic smooth scroll to `#hash` targets on cross-page navigation.

### Fixed
- **Repaired 100+ `#hash` & Relative CTA Buttons (`SmartActionButton.tsx` & `OurServicesPage.tsx`)**:
  - Mapped `#enquiry`, `#consult-form`, `#contact`, `#consultation`, and `#bottom-lead-form` to scroll smoothly to the active consultation form (falling back to opening `CaptureModal`), added `id="package"` on `<PricingMatrixSection />` for package CTAs, and converted 7 relative `"contact"` hrefs to SPA `"/contact"` links.
- **Canonical Blog Sitemap URLs (`scripts/generate-sitemap.ts` -> 309 URLs)**:
  - Emitted all 169 blog posts under `/blog/<slug>/` in `public/sitemap.xml`, resolving the 3 slug collisions (`crm-software-development`, `erp-software-development`, `whatsapp-marketing-services`) that were previously omitted.
- **UI, Accessibility & Content Fixes**:
  - Updated `RichText.tsx` with accessible default (`#0053C6` / `dark:text-sky-400`) vs `tone="on-dark"` (`text-amber-300`) link contrast across all vertical suites and blog articles.
  - Repaired all **45** scraper-affected service & package data modules (`src/pages/services/data/*.ts`): fixed all **7** shifted pricing tables (`seo-packages`, `ppc-packages`, `facebook-packages`, `instagram-packages`, `linkedin-packages`, `twitter-packages`, `nft-marketing-services-testing`) with proper tier header prices (`$199/mo`–`$7,999`), restored **10** Elementor stats counter strips (`1250+ / 548+ / 12+ / 250+` & `20k+`), converted **5** mis-scraped client/press sliders into native `logo-marquee` sections, populated all empty/truncated sections (`metaverse`, `social-ar-solutions`, `erp-software-development`, `ecommerce-website-development-services`, `performance-marketing-agency`, `link-building-services-for-high-rankings`, `home-new`, etc.), and replaced all generic `"Key Highlights"` / `"Overview & Capabilities"` placeholder headings.
  - Removed scraper-duplicated inline-link CTA buttons across 14 service data modules, expanded `d2c-branding-and-growth-agency.ts` and `top-digital-marketing-agency-malaysia.ts`, fixed duplicate Section 11 heading & `Manju Groups` showcase card (`HomePage.tsx` & `PortfolioPages.tsx`), wired 3 distinct local MP4 showreel videos in `AIVideoPage.tsx`, added resilient `onError` image handling in `BlogPostPage.tsx`, and fixed `"Get Start"` -> `"Get Started"` in `Navbar.tsx`.

### Removed
- **Purged ~117 MB of Legacy WordPress Snapshots, Orphaned Assets & Dead Template Code**:
  - Removed `www.eon8.com/` (110 scraped WP files), 972 unreferenced files in `public/wp-content/` & `public/imgs/` (including `public/wp-content/plugins/`, 84 unused WP/Elementor/CF7 `.css` files, and 111 unused icon font files), duplicate unimported `src/assets/` & `assets/` folders, dead `.wp-article-content` / `.uagb-*` CSS in `src/index.css`, 11 unimported template files in `src/`, and 8 unused npm packages.

---

## [3.1.0] - 2026-11-18

### Added
- **5 Newly Built & Routed Live Eon8 Pages (`src/pages/ThankYouPage.tsx` & `src/pages/services/data/`)**:
  - Built native React + Tailwind pages for `/whatsapp-marketing-services` (10-section WhatsApp Business API, AI Chatbot & CRM Automation suite), `/instagram-marketing-funnel`, `/seo-services-funnel`, `/ads-amazon-marketing-agency`, and `/thank-you` (`ThankYouPage.tsx`), expanding `ALL_SERVICE_SLUGS` to **83** routes and `public/sitemap.xml` to **305** canonical URLs.
  - Added 6 legacy WordPress `-test` / `-new` fallback redirects in `src/App.tsx` (`LEGACY_WP_REDIRECTS` = **39** redirects).

### Fixed
- **Completed Full ORM Body Sections Across 4 Legacy ORM Routes**:
  - Populated complete multi-section content, 5–6 step process roadmaps, local `/wp-content/uploads/2020/` imagery, and internal ORM cross-links for `/clean-negative-search-results-2`, `/quora-com-complaint-removal`, `/remove-complaints-from-google-search`, and `/remove-negative-reviews-back` (plus `1250+ / 548+ / 12+ / 250+` stats on `/performance-marketing-funnel`).

---

## [3.0.0] - 2026-11-17

### Added
- **Unified Native React + Tailwind CSS v4 Section Design System (`src/components/sections/`)**:
  - Created 12 reusable, strongly typed, Light/Dark-mode-aware React section primitives across 5 vertical palettes (`brand`, `ai`, `crypto`, `nft`, `influencer`): `ServiceHeroSection`, `LeadCaptureCard`, `QuickCallbackBanner`, `ClientLogoMarquee`, `StatsCounterStrip`, `FeatureGridSection`, `AlternatingSplitSection`, `InteractiveTabsSection`, `ProcessRoadmapSection`, `PricingMatrixSection`, `TestimonialsSection`, `FaqAccordionSection`, `DiscoveryCallSection`, `BottomCtaBanner`, `PageSeo`, and `SmartActionButton`.
  - Added `/ai-video-agency` route alias in `src/App.tsx` alongside `/ai-video-creation`, and created dedicated `PortfolioPages.tsx` (`WorksPage` + `CaseStudyPage`) for `/works`, `/case-study-poorvika`, `/case-study-cake-square-chennai`, and `/case-study-hidden-secret`.

### Changed
- **100% Pure React TSX + Tailwind CSS v4 Full-Site Rebuild (Zero WordPress DOM Replay)**:
  - Rebuilt `AIAgentPage.tsx`, `AIVideoPage.tsx`, `AboutPage.tsx`, `ContactPage.tsx`, `PolicyPage.tsx`, the entire **Crypto** suite (15 routes), **Influencer** suite (5 routes), **NFT & Discord** suite (22 routes), **79 Service & Package** routes (`OurServicesPage.tsx` + semantic `ServicePageData` modules), and **Blog Hub + all 169 Blog Articles** (`BlogListPage.tsx`, `BlogPostPage.tsx`, and semantic `ArticleBlock[]` post modules) using clean Tailwind CSS v4 layouts and `lucide-react` icons while preserving all authentic Eon8 copy, metrics, pricing tables, and localized `/wp-content/` assets.

### Removed
- **Eliminated All Legacy WordPress DOM Renderers & 4.2 MB of Scraped CSS**:
  - Deleted `src/pages/services/components/` (`ServiceNodeRenderer.tsx`, `ServicesPageShell.tsx`, `ServicesAccordions.tsx`, `ServicesCarousels.tsx`, `ServicesFormWidget.tsx`, `ServicesSmartLink.tsx`), obsolete legacy Crypto/Influencer/NFT widget wrappers, and all 9 scraped WordPress/Elementor/Bootstrap stylesheets (`legacy-eon8.css`, `legacy-responsive-fixes.css`, `services-pages.css`, `core-packages-works-pages.css`, `nft-pages.css`, `crypto-pages.css`, `influencer-pages.css`, `ai-core-blog-pages.css`, `policy-pages.css`), leaving only `src/index.css` and standalone `src/styles/chatgpt-ads.css`.

---

## [2.4.0] - 2026-11-17

### Added
- **100% 1:1 Live Fidelity Completion Across All Remaining Core, Software, Portfolio, Case Study & Package Pages (`ALL_SERVICE_SLUGS` = 83 Routes)**:
  - Migrated `erp-software-development`, `crm-software-development`, `works`, `case-study-poorvika`, `case-study-cake-square-chennai`, `case-study-hidden-secret`, `seo-packages`, `ppc-packages`, `facebook-packages`, `instagram-packages`, `linkedin-packages`, and `twitter-packages` into pure TypeScript `ServicePageData` modules (`src/pages/services/data/*.ts`) with scoped CSS (`src/styles/core-packages-works-pages.css`).
  - Wired interactive React FAQ accordions, `<NftCalendlyWidget />` consultation booking, `#nft-form` / `#responsive-form` lead capture, and `#nft-client-slider` client logo marquee across the newly migrated pages.
  - Rewrote all **110 inline legacy WordPress 301-redirect links** across **50** blog post and service TypeScript modules directly to their canonical routes, and added 33 `<Navigate replace />` fallback redirect routes in `src/App.tsx` (plus aligned `/gallery` and `HomePage.tsx` metadata 1:1 with live `https://www.eon8.com/`).

### Removed
- Removed earlier non-1:1 Tailwind placeholder components (`src/pages/SoftwarePage.tsx`, `src/pages/WorksPage.tsx`, `src/pages/CaseStudyPage.tsx`, `src/pages/PackagesPage.tsx`, and `src/pages/packagesData.ts`).

---

## [2.3.0] - 2026-11-16

### Added
- **1:1 Pure-React Legal & Policy Footer Pages (`src/pages/policy/` & `src/styles/policy-pages.css`)**:
  - Rebuilt `src/pages/policy/PolicyPage.tsx` and `src/pages/policy/policyPagesData.ts` 1:1 with live `https://www.eon8.com/` in pure TypeScript & React TSX across `/privacy-policy-2` (and `/privacy-policy`), `/refund-policy`, `/terms-and-conditions`, and `/delivery-policy` (including the 2-column Elementor layout and localized hero/service imagery, with zero `dangerouslySetInnerHTML`).

### Changed
- **Live `.neo-footer` Alignment (`src/components/Footer.tsx`)**:
  - Aligned `Our Services` (`Digital Marketing`, `Social Media Marketing`) and `Other Links` (`Blog`, `Contact`, `Privacy Policy`, `Refund Policy`, `Terms And Conditions`, `Delivery Policy`), `2fr 1fr 1fr 1fr` column proportions, certification badges row, and floating contact bar 1:1 with live `https://www.eon8.com/`.

---

## [2.2.0] - 2026-11-16

### Added
- **`ChatGPT Ads Agency` Suite (`src/pages/chatgpt/`)**:
  - Added the `ChatGPT Ads Agency` menu item under `AI-Agent` in `src/components/Navbar.tsx` (desktop dropdown & mobile drawer).
  - Built 1:1 standalone pure-React TSX pages for `/chatgpt-ads-agency` (`ChatgptAdsAgencyPage.tsx`) and its `/chatgpt-ads-agency/blog` & `/chatgpt-ads-agency/education` sub-routes (`ChatgptAdsSubPage.tsx`) with scoped styles (`src/styles/chatgpt-ads.css`), interactive 4-industry AI answer/ad switcher (`Bakery`, `Interiors`, `Wedding venue`, `B2B software`), and interactive service & visibility audit dialog.
- **1:1 Live Fidelity Rebuilds for `AI-Agent`, `Blog`, `About Us` & `Contact Us`**:
  - Rebuilt `src/pages/AIAgentPage.tsx` (`/ai-agent-development-services`) 1:1 with live `https://www.eon8.com/ai-agent-development-services/` (royal-blue split hero, 19 tech stack badges, case study metrics, FAQ accordion, `<NftCalendlyWidget />`, and `#nft-form`).
  - Rebuilt `src/pages/AIVideoPage.tsx` (`/ai-video-creation`) 1:1 with live `https://www.eon8.com/ai-video-creation/` (equalizer player hero, sticky service showcase, interactive `Our Work` `<video>` slider, vector SVG icon set, single-open FAQ accordion, `<NftCalendlyWidget />`, and `#nft-form`).
  - Rebuilt `src/pages/blog/BlogListPage.tsx` (`/blog`, `/blog/page/:pageNum`, `/category/:categorySlug`) and `src/pages/blog/BlogPostPage.tsx` (`/blog/:slug`, `/:slug`) 1:1 with live `https://www.eon8.com/blog/` (`page_title_wrap` banner, 20-card `.bdpp-post-grid-wrap` 3-column archive with author `Aanya`, numbered pagination, `.sin_meta` post bar, and 22-category + 7-recent-post `.post-sidebar`).
  - Rebuilt `src/pages/AboutPage.tsx` (`/about-us`, `/about`) and `src/pages/ContactPage.tsx` (`/contact`) 1:1 with live `https://www.eon8.com/about-us/` and `https://www.eon8.com/contact/` (`src/styles/ai-core-blog-pages.css`), including `12 + 4 = 16` math-quiz validation and Google Maps embed.

---

## [2.1.0] - 2026-11-16

### Added
- **100% Pure TypeScript & React TSX Migration Across Entire Codebase**:
  - Migrated all **34 remaining WordPress & Elementor landing pages** (`best-seo-agency`, `d2c-branding-and-growth-agency`, `seo-by-industry`, `amazon-marketing-service-agency-chennai`, `amazon-seo-consultants`, `amazon-seo-consultant-service-chennai`, `nft-influencer-marketing-agency`, `nft-instagram-marketing-agency`, `performance-marketing-agency`, `performance-marketing-funnel`, `home-new`, industry SEO & ORM landing pages, etc.) into lazy-loaded, strongly typed TypeScript modules under `src/pages/services/data/` (`ALL_SERVICE_SLUGS` = **71 routes**) with scoped CSS in `src/styles/services-pages.css`.
  - Added interactive React widgets for `.elementor-tabs` (`ServicesElementorTabs`), `proposal-4` & `influencer-8` math-quiz forms (`ServicesFormWidget.tsx`), Calendly discovery slot booking (`NftCalendlyWidget`), and repaired the legacy broken shortcode on `/seo-by-industry` with a working React audit callback form.
  - Converted all **169 WordPress blog articles** and blog index metadata into strongly typed TypeScript modules (`src/pages/blog/posts/*.ts`, `src/pages/blog/posts/index.ts`, `src/pages/blog/blogIndexData.ts`) rendered as native React JSX via `<ServiceNodeList />` in `src/pages/blog/BlogPostPage.tsx`.
  - Converted `packagesData` (`src/pages/packagesData.ts`), `policyPagesData` (`src/pages/policy/policyPagesData.ts`), and the XML sitemap generator (`scripts/generate-sitemap.ts`) to strict TypeScript.

### Fixed
- **Broken Internal Links on `HomePage.tsx` & Route Aliases (`src/App.tsx`)**:
  - Updated 4 legacy links on `HomePage.tsx` to canonical routes (`/web-design-development-services-chennai`, `/ppc-company-chennai`, `/digital-marketing-agency-in-chennai`) and added route aliases for `/web-development-services-company`, `/google-ads-management-ppc-agency`, and `/digital-marketing-services-chennai`.

### Removed
- Removed `src/pages/LiveTemplatePage.tsx`, `src/data/` (all 113 raw HTML/CSS `livePages/*.json` blobs, `liveRoutes.json`, all 169 HTML `blogPosts/*.json` blobs, `blogIndex.json`), `scripts/generate-sitemap.js`, and every remaining `dangerouslySetInnerHTML` usage across `src/`.

---

## [2.0.0] - 2026-11-16

### Added
- **Pure-React `Our Services` Mega-Menu Suite (`src/pages/services/`)**:
  - Migrated all **37 WordPress & Elementor `Our Services` routes** into lazy-loaded, strongly typed pure React TSX pages (`OurServicesPage.tsx`, `ServiceNodeRenderer.tsx`, `ServicesFormWidget.tsx`, `ServicesAccordions.tsx`, `ServicesCarousels.tsx`, `ServicesSmartLink.tsx`, `ServicesPageShell.tsx`) alongside native `SoftwarePage.tsx` (`erp-software-development`, `crm-software-development`), `PackagesPage.tsx`, and `WorksPage.tsx`.
  - Covers all **7 mega-menu categories** (`Digital Marketing Agency`, `Social Media Marketing`, `ORM Services`, `Pay-Per-Click`, `App Marketing`, `AR/VR Brand Innovation`, and `Metaverse Solutions`).
  - Built slug-isolated stylesheet `src/styles/services-pages.css` with Elementor post CSS support, shared ASO/App Marketing layout rules, custom hero gradients, infinite logo marquees, interactive card & quote carousels, and responsive breakpoints (`375px`, `768px`, `1440px`).
- **Pure-React `NFT`, `Discord` & `Community` Suite (`src/pages/nft/`)**:
  - Migrated all **21 canonical NFT menu routes** (+ `nft-game-marketing-agency` alias) into pure React TSX components (`NftServicePage.tsx` for 19 WP service templates and `ElementorNftPage.tsx` for `reddit-community-marketing-agency` & `discord-community-building-services`).
  - Added interactive consultation modal (`NftConsultationModal.tsx`), `#nft-form` / `#responsive-form` lead forms (`NftForms.tsx`), Calendly booking widget (`NftCalendlyWidget.tsx`), testimonial slider, pricing matrices, roadmaps, and dual-theme FAQ accordions with scoped CSS (`src/styles/nft-pages.css`).
- **Pure-React `Influencer` Suite (`src/pages/influencer/`)**:
  - Built dedicated 1:1 pure React TSX pages for all **5 Influencer menu routes** (`InfluencerMarketingAgencyPage.tsx`, `InstagramInfluencerPage.tsx`, `ElementorInfluencerPage.tsx` for TikTok & YouTube, and `TwitterInfluencerPage.tsx`) with `src/styles/influencer-pages.css`.
- **Pure-React `Crypto` Suite (`src/pages/crypto/`)**:
  - Built dedicated 1:1 pure React TSX pages for all **14 Crypto menu routes** (+ `crptocurrency-marketing-agency` alias) via `CryptoMarketingAgencyPage.tsx`, `CryptoServicePage.tsx`, and `IeoListingPage.tsx` with `src/styles/crypto-pages.css`.
- **Core Brand, AI, Software, Portfolio, Packages & Blog Suite**:
  - Rebuilt 1:1 native React pages for `HomePage.tsx`, `AboutPage.tsx`, `ContactPage.tsx`, `AIAgentPage.tsx`, `AIVideoPage.tsx`, `SoftwarePage.tsx` (CRM & ERP), `WorksPage.tsx`, `CaseStudyPage.tsx` (`poorvika`, `cake-square`, `hidden-secret`), `PackagesPage.tsx` (SEO, PPC, Facebook, Instagram, LinkedIn, Twitter), `PolicyPage.tsx`, `BlogListPage.tsx`, and `BlogPostPage.tsx` (169 WordPress blog posts).
  - Localized media assets under `public/wp-content/` and generated `public/sitemap.xml` covering all **301 canonical URLs**.

### Changed
- **Navigation (`src/components/Navbar.tsx` & `src/components/Footer.tsx`)**:
  - Aligned desktop mega-menus and mobile drawer navigation 1:1 with `https://www.eon8.com/` across `AI-Agent`, `Crypto`, `Influencer`, `NFT`, and `Our Services`, converting all internal links to React Router `<Link>` navigation.
- **Routing (`src/App.tsx` & `src/data/liveRoutes.json`)**:
  - Wired explicit code-split React routes for all primary navigation menus (`Crypto`, `Influencer`, `NFT`, `Our Services`, `AI-Agent`, `Blog`, `About Us`, `Contact Us`), retaining `LiveTemplatePage.tsx` only for remaining non-menu legacy landing slugs.

### Removed
- Removed obsolete placeholder data/page stubs (`src/pages/crypto/cryptoPagesData.ts`, `src/pages/influencer/InfluencerServicePage.tsx`, `src/pages/influencer/influencerPagesData.ts`, `src/pages/nft/nftPagesData.ts`, and `src/pages/digital/`) and unused `src/App.css`.

---

## [1.1.0] - 2026-09-29

### Added
- Initial multi-page Eon8 React Router architecture, Zustand theme/modal store, Blog hub & article reader, Legal policy suite, and automated XML sitemap generator (`scripts/generate-sitemap.js`).
