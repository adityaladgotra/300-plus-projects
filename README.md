# Kids Lab – 300+ Projects | CurioCraft
Independent Cloudflare Pages website based on the V2.4 homepage. Only one HTML page. No internal checkout, databases, payment integration, admin or order system. SuperProfile is responsible for actual payment and delivery.

## Deploy with GitHub and Cloudflare Pages
1. Create the SuperProfile product with only the 300+ projects, price ₹199, and the actual PDF files. Copy its checkout URL. Verify refund policy, payment methods and delivery on SuperProfile.
2. Extract this ZIP, open the `300-plus-projects` directory in VS Code (the directory containing `public`, `functions`, `lib`, and `package.json`).
3. Optional: `npm test` (Node 18+). No npm install or build is needed for the website.
4. Create an empty GitHub repository, then run:
   ```sh
   git init
   git add .
   git commit -m "Initial Kids Lab projects-only website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/300-plus-projects.git
   git push -u origin main
   ```
5. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git. Select repository. Production branch `main`, framework None, build command `exit 0`, build output `public`, root directory blank (repository root). Deploy. Functions must be at the repository root, not inside public. Use Pages Git integration, not static drag-and-drop.
6. In the Pages project's Settings > Variables and Secrets, select Production and enter the following. Configure Preview separately if needed. Use a secret/encrypted binding for the CAPI token. Redeploy after saving variables (retry the latest deployment or push a new commit if required).

| Variable | Value |
|---|---|
| CHECKOUT_URL | Actual HTTPS SuperProfile checkout URL (no example URL in production) |
| PRODUCT_PRICE | 199 |
| PRODUCT_MRP | 999 (use 0 to hide if not a genuine reference price) |
| PRODUCT_NAME | Kids Lab – 300+ Projects |
| OFFER_LABEL | Special offer |
| WHATSAPP_NUMBER | 917889849436 |
| SUPPORT_EMAIL | curiocraft.in@gmail.com |
| GUARANTEE_DAYS | 14 (verify you honor it) |
| BUSINESS_DETAILS | Actual legal business name/address |
| PRELOADER_ENABLED | true |
| META_MEASUREMENT_MODE | automatic (default; use consent where prior consent is required) |
| META_PIXEL_ID | Your actual Pixel/Dataset ID (public identifier) |
| META_CAPI_TOKEN | Your actual Conversions API access token (SECRET) |
| META_GRAPH_VERSION | v25.0 (optional; default) |
| META_TEST_EVENT_CODE | Optional temporary test code; remove after tests |

The display price is NOT the amount charged by SuperProfile. Change actual checkout price separately there. No database or Netlify variables needed. No real keys included. Do not commit .dev.vars or .env. The config endpoint exposes only explicitly public values, never the CAPI token. With no checkout URL, the purchase buttons show an unavailable message. Only superprofile.bio HTTPS URLs are accepted.

## Meta tracking
Events Manager > Data Sources/Datasets > select Pixel > Settings > Conversions API > manual setup / Generate access token (labels may vary). Copy the Pixel ID and token into Cloudflare as above. If you lack permissions, ask the dataset administrator. Do not put the token in public/config.js. The included code loads Pixel and sends server events automatically in automatic mode where permitted, unless the visitor opts out or sends Global Privacy Control. PageView and ViewContent are sent once on normal page load when measurement is enabled; each purchase CTA click sends InitiateCheckout (not FAQ, WhatsApp or 3D controls). Browser and server use matching event IDs. The server uses the configured price, not a client-supplied amount. No Purchase event is emitted here. Track completed payments separately through supported SuperProfile integrations. Avoid duplicate Pixel installations.

To test: Events Manager > Test Events, use the optional server test code in META_TEST_EVENT_CODE, redeploy, open the website with a clean browser (enable measurement in the footer if using consent mode), click any buy button. Check PageView, ViewContent, InitiateCheckout, browser/server event IDs and value/currency. Remove test code and redeploy. Browser ad blockers/consent and network failures may affect tracking. The public event API validates origin and event types; it is not an authenticated event source. Consider Cloudflare rate limiting on /api/meta-event before large ad campaigns. No secret data in logs.

## Local development
Copy `.dev.vars.example` to `.dev.vars`, fill actual or test values, then `npx wrangler pages dev public`. A plain static file server does not execute Pages Functions. Use matching local configuration and do not commit the private file. `npm test` runs offline unit tests with mocked Meta response.

## Verification before going live
- Confirm price ₹199, MRP ₹999 (only if genuine), and matching SuperProfile price.
- Test all seven purchase links on phone and desktop; confirm same-tab navigation and back button reset.
- Confirm hero video, sample carousel, 3D controls and family/review images; external fonts and Three.js CDN must load. Original sample PDFs may retain internal volume labels in the screenshots; they are not advertised as a six-volume offer.
- Verify testimonials and ratings reflect real customers and are relevant to this product; remove or update REVIEW_IMAGES/RATING if not. Verify all claims, refund terms, support number, and your business details.
- Verify policies expand, WhatsApp opens, test successful SuperProfile payment and file delivery.
- Verify actual browser and server events in Meta Events Manager.

Testing performed: JavaScript syntax, unit tests of settings/redirect, Meta event payload and rejection cases, one-page/CTA checks, original asset preservation. Browser test was attempted but blocked by environment policy. No live Cloudflare deployment, actual Meta credentials or SuperProfile transaction were tested.

## Updating an existing Git-connected site
Copy the updated project contents into your existing repository folder, preserving its .git directory. Run npm test, git status, git add ., git commit -m "Polish checkout and measurement preferences", git push origin main. Cloudflare automatically deploys the configured production branch if enabled. Existing production variables remain in Cloudflare. No popup is displayed; the footer privacy setting retains opt-outs. Use automatic mode only where lawful; set META_MEASUREMENT_MODE=consent where prior consent is required.

V1.3 deployment: use the existing repository and production branch main. Confirm /release-v13.txt displays release 1.3 and /api/config-v13 returns BUILD_VERSION 1.3 plus MEASUREMENT_MODE automatic (where lawful). The homepage uses new versioned assets, and all legacy pixel scripts are popup-free. Preserve .git and existing Cloudflare variables. Rotate any exposed Meta token and store its replacement as a Secret.
