GCG C1 FOUNDATIONAL V6 — Student/Individual website

Base: approved Foundational V5.
Changes: replaced header image with supplied clean GCGLogoHorizontal.jpg; revised nav to a continuous fixed-position morph from full-width bar to floating pill (150px threshold with hysteresis). Previous hero, journey strip, carousel, footer, and links unchanged.

The supplied G2M index.html references external styles.css and main.js not present in its upload, so this is a smooth adaptation of its intended effect, not a verbatim port of its original animation settings.
Open index.html locally to review.

FOUNDATIONAL V7 — 2026-11-22
- Floating pill is 100% opaque white (#FFFFFF), with no backdrop blur.
- Header Schedule Now button uses brand metallic gold (#C2953B) with navy text (#0E3360), light gold hover (#E0C486).
- No other layout, content, or functional edits from V6.

FOUNDATIONAL V8: Navigation Schedule Now button is Global Green #3F7727 with white text by default, and Metallic Gold #C2953B with navy text on hover/focus. Pill remains opaque white. All other V7 elements unchanged.

FINALIZATION V1.0 — 2026-12-09
- Accepted Foundational V8 as unchanged design baseline.
- Replaced duplicate FAQ with About Us in desktop and mobile Resources menus. About Us remains a preview link until its page is approved.
- Removed unused CSS selectors, obsolete HTML comments, unused demo-action listener, and consolidated footer demo notification behavior.
- Removed Mac archive metadata. Existing design, catalog and external destinations retained.

FINALIZATION V1.1 - 2026-12-09
- Header Schedule Now hover/focus uses existing benefit yellow (#F4D35E), navy text, and a 2px green border (#296a3c), matching the hero secondary CTA.
- Preserved outer button dimensions and existing navigation morph; no HTML, JavaScript or asset changes.

FINALIZATION V1.2 — 2026-12-09
- Floating pill lower edge uses #004519 from the hero fee badge, fading to transparent at 30% of pill height over the white base.
- Gradient fades in/out with the existing 560ms morph; reduced-motion preference respected.
- Existing logo and other assets retained for isolated gradient review.


FINALIZATION V1.3 — 2026-12-09
- Replaced the header logo source with the new transparent-background PNG asset (background removed outside the logo artwork while preserving the internal white circle area).
- Updated the floating pill gradient to use the lighter green from the FREE word in the hero fee badge (#d0f140), fading to transparent at 50% of pill height over the white base.
- No layout, JavaScript, or navigation-structure changes beyond the logo asset swap and pill gradient adjustment.

FINALIZATION V1.4 - 2026-12-09
- Kelly green (#4CBB17) floating pill gradient, retaining the 50% fade and existing morph.
- Hero Schedule Now retains its default white background and matches the header button hover/focus colors, border, shadow and 200ms color transition.
- All other page content and assets unchanged.


FINALIZATION V1.5 — 2026-12-09
- Updated the floating nav pill gradient to use the same dominant site green as the section immediately below the hero image (Benefit Strip green: #3F7727).
- Preserved the 50% fade-to-transparent, white pill base, transparent logo, and the matched hover styling for the nav and hero Schedule Now buttons.
- No other layout, content, JavaScript, or asset changes.


FINALIZATION V1.6 - 2026-12-09
- Locked the approved V1.5 gradient color to the benefits strip green (#3F7727).
- Added clearly labeled NAVIGATION PILL gradient controls in styles.css. Adjust --nav-pill-gradient-fade (default 50%) to change the fade height.
- No intended visual or functional changes.


FINALIZATION V1.7 — 2026-12-09
- Added --nav-pill-gradient-end-color in the marked CSS gradient controls. Default transparent preserves the approved look. Set to var(--benefit-yellow) for green-to-yellow, or another CSS color. The end color continues above the fade point. No other changes.


FINALIZATION V1.8 - 2026-12-09
- Hero eyebrow updated to FOR STUDENTS AND INDIVIDUALS. All other website content, styling, scripts and assets unchanged.


FINALIZATION V1.9 - 2026-12-09
- Removed redundant carousel heading, Scroll to explore label and instruction text; removed associated unused CSS rules.
- Preserved card geometry, hover effects, search, filters, arrows, accessibility labels and detail panel.
- Proctor Fee FREE and benefits strip approved; no changes.


FINALIZATION V1.10 — 2026-12-09
- Selecting a certification card updates its details and scrolls to the detail panel with focus on the program heading. Initial load, search and filters do not trigger automatic scrolling.
- Back to Certifications link returns to the carousel and focuses the selected card (or carousel if no matches).
- Added documented scroll controls: --cert-scroll-gap (20px) in styles.css, responsive nav clearance, and autoScrollOnSelection in script.js. Reduced-motion preferences bypass smooth scrolling.
- Preserved approved navigation, hero, benefits, carousel cards and existing program content.

FINALIZATION V1.11 — 2026-12-09
- V1.10 is the approved master index design; this revision is link integration only.
- All four Schedule Now links use https://live.vcita.com/site/getcertifiedglobal/online-scheduling.
- Both Purchase vouchers links use https://getcertified.store/collections/all.
- Newsletter submission is prevented with no endpoint, storage or response. Social and legal controls remain inactive placeholders. Program detail destinations are null in script.js until supplied.
- Existing catalog browse, storefront, test center and internal navigation retained. No CSS or asset changes.

FINALIZATION V1.12 — 2026-12-09
- Added Proctor Fee FREE page with V1.11 master header/footer and shared styles/script. Index design unchanged; nav and footer Proctor Fee FREE links now point to new page.
- Removed old pre-hero trust strip and obsolete page navigation/footer script; retained in-content proof strip and supplied promotional copy pending review.
- Hero uses supplied WebP. Individual certification tiles use general index directory until destinations supplied. Newsletter/social/legal placeholders inherited.


FINALIZATION V1.13 — 2026-12-09
- Restored the original index trust strip beneath navigation, including the 25,000+ historical exam count, tagline, responsive styling, and original 1450ms count-up animation.
- Strip fades/retracts when the navigation morphs; reduced motion supported.
- Restored only on index.html; Proctor Fee FREE page and existing links unchanged.
- Source files supplied for the restoration; unrelated older styles and scripts were not imported.

FINALIZATION V1.14 — 2026-12-09
- Proctor Fee FREE How It Works button matches master secondary CTA hover/focus.
- Four-step section uses full-width master benefits palette, white/green hover, responsive columns and keyboard focus. Existing heading, icons, numbering and copy retained.
- Index and shared CSS/JS unchanged.


FINALIZATION V1.15 - 2026-12-09
- Implemented approved Option 3 purchase comparison: neutral alternative, prominent green GCG card, yellow headline and savings, direct voucher purchase CTA.
- Explicit qualifying voucher purchase and first-attempt remote proctoring inclusion. Existing $35 promotional claim retained pending confirmation.
- Master index and shared files unchanged.


FINALIZATION V1.16 — 2026-12-09
- Refined the Proctor Fee FREE page proof/trust strip formatting to prevent overlap in the 25,000+ proof item by widening the value column logic and improving label spacing.
- Wrapped the Proctor Fee FREE certification path section in the approved GCG darker blue (#0E3360) to create stronger section separation while preserving the white certification cards.
- Updated the View All Certification Programs button styling within that blue section for better contrast and consistency.


FINALIZATION V1.17 — 2026-12-09
- Approved V1.16 proof strip and certification section retained.
- Restored the exact master index trust strip beneath navigation on Proctor Fee FREE. Existing shared CSS and JS supply the responsive layout, retraction and historical count-up.
- Website-wide standard: every new page must include the approved header, header spacer, trust strip and mobile navigation markup, with shared styles.css and script.js. Copy from approved index; adapt page-relative links as needed.
- Master index V1.13 remains the design reference.

FINALIZATION V1.18 — Proctor Fee FREE refinements: remove redundant proof caption, align proof icons and counter at equal font sizes, use master yellow tile hover, revise initiative wording and split seal wording over two lines.

FINALIZATION V1.19 — How Remote Testing Works integration. Approved V1.18 baseline preserved; existing page changes limited to two Resources links per page. New page inherits shared header, trust strip, footer, legal bar, styles and scripts. Supplied study body and WebP assets retained; CTA hover standardized, readiness image labeled illustrative. Pending page design review and exam-specific requirements validation.

FINALIZATION V1.20 — How Remote Testing Works: full-width four-column benefits strip using shared green/yellow and white/green hover variables; original heading, icons and copy retained. Responsive 2/1 columns and keyboard focus. No other pages or shared files changed.


FINALIZATION V1.21 — 2026-12-09
- How Remote Testing Works: removed the outlined eyebrow capsule and gold rule; matched the approved Proctor Fee FREE plain green eyebrow typography. Preserved existing wording and all other page components.

V1.22 — About Us initial integration. Source: https://getcertifiedglobal.com/about-us/ (reviewed Dec 9 2026). Condensed corporate copy; all nine audiences and six services retained. Shared 25,000+ counter retained instead of older 20,000+ source figure. New abstract globe artwork, no unapproved stock imagery. Existing contact email used for CTAs pending dedicated contact page. About Us nav activated across all pages.

V1.23 — About Us hero study: Concept 2B, Education Meets Industry, within A Connected World of Talent. Original generated photographic illustration with independent SVG network overlay (adjustable --about-network-opacity). Existing headline, content and global components preserved. Concept 1, The Journey of Opportunity, and Concept 2 retained as creative directions for future corporate pages.


FINALIZATION V1.24 - Our Story section: full-width GCG navy background, white copy, gold eyebrow and light-yellow headline accent. No other design or content changes.

FINALIZATION V1.25 — 2026-12-09
- About Us V1.24 design approved and locked.
- Global desktop/mobile Resources menu order: How remote testing works; Frequently asked questions (existing inactive demo placeholder); Contact support (existing customer care email); About Us. Removed Proctor Fee FREE eligibility from Resources only. Standalone primary nav retained.
- All four approved page designs, shared styles/scripts and assets preserved. V1.25 pending navigation approval.


V1.26 — Gateway review. Open gateway.html. Option B diagonal composition recreated because gateway.css was not supplied; uploaded CSS/JS were older index files, so V1.25 shared files retained. Individual destination index.html; organizational destination temporarily aboutus.html pending corporate landing page. Existing index remains unchanged; root deployment routing deferred. Master header/trust/footer applied.


V1.27 — Gateway focus: remove navigation menus and search, move voucher-holder prompt into header, remove duplicate scheduling band, update welcome copy, retain only Support and Connect with us in compact footer; newsletter omitted on gateway only. Logo links to gateway itself. Shared trust strip, audience panels and legal bar retained. Other pages unchanged.

FINALIZATION V1.28 — Gateway audience-first typography; original slogans retained as secondary lines. Supporting copy and CTA typography reduced. Support and Connect with us columns centered. All other pages and shared assets unchanged.


FINALIZATION V1.29 — 2026-12-09
- Gateway page: adjusted the organization audience heading to break across two lines ("For" / "Organizations") to match the student-side title treatment and improve visual consistency.
- No other content, styling, navigation, or footer changes.

FINALIZATION V1.30
- Gateway: photo-only hover and keyboard-focus zoom, 12% default, adjustable in gateway.css. Reduced-motion support. No other design changes.


V1.31 — Corporate Option 1 approved design direction. Added organizations.html/css/js and corporate-collaboration-hero.webp; removed study switcher and alternate design CSS; gateway organization link now points to organizations.html. Existing service placeholders retained pending production. Removed unreferenced assets: gcg-horizontal-logo.png, GCGLogoHorizontal.jpg. Corporate lower sections remain under review.


FINALIZATION V1.32
- Corporate hero eyebrow: FOR ENTERPRISE, GOVERNMENT AND EDUCATION.
- Solutions at Scale cards: independent light-yellow (#F4D35E) hover, navy text, 230ms color transition, no movement.
- All other files unchanged.


V1.33 - Corporate index: Why Get Certified Global section uses approved Light Yellow (#F4D35E) with navy text and proof count for contrast. No other page changes.


FINALIZATION V1.34 — Gateway organization photography
- Replaced university image with approved gradient-free institutional complex, optimized as WebP.
- Preserved existing CSS overlay, crop positions, diagonal geometry and 12% hover zoom.
- Removed unreferenced university asset and updated asset register.
- All other page source and assets unchanged.


FINALIZATION V1.35 - Individual navigation
- V1.34 gateway image approved and locked.
- Individual index, Proctor Fee FREE, How Remote Testing Works and About Us: logo returns to gateway.html; Home precedes Certifications in desktop and mobile navigation and links to index.html.
- Removed header search and mobile search controls and their unused handlers. Catalog search remains intact.
- Corporate and gateway page source, shared styling, and all images unchanged.


FINALIZATION V1.36
- Gateway: reduced the diagonal yellow audience separator to 1 CSS pixel and the mobile horizontal separator to 1px. Footer top divider unchanged. No other design changes.


V1.37 — Source code maintenance release (2026-12-10)
- Expanded all 18 HTML, CSS and JS files; added descriptive section comments.
- Preserved HTML element hierarchy, attributes and normalized text; CSS rules and declarations remain in original order.
- VS Code workspace defaults: word wrap on, 100-column ruler, format-on-save off.
- No intentional design or functionality changes; all image assets unchanged.
- Open the extracted folder in VS Code to activate workspace settings. Browser visual regression testing remains pending.


V1.38 — Website architecture finalization (2026-12-10)
- Gateway promoted to index.html; individual home renamed individuals.html.
- Logo links return to index.html; individual Home and certification storefront links updated.
- Corporate Home added to desktop and mobile navigation.
- All existing visual styling, scripts and images preserved.
- Asset audit: 9 active images retained; 0 unused images removed.
- Local file and fragment references checked; existing demonstration placeholders retained.
- Production URL routing and browser visual regression testing remain pending.
