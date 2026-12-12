# Labkhande No

React + Vite Persian dental clinic prototype.

## Development

```sh
npm install
npm run dev
npm run build
```

`src/main.jsx` mounts React; `src/App.jsx` contains the page; `src/styles.css` uses Tailwind utilities for layout and includes custom responsive styles and motion. App.jsx is a conventional component filename, not a React requirement.

Optimized WebP assets live in `public/images/`. Original PNG files remain locally in `assets/originals/` (ignored by Git). Run `node scripts/optimize-images.mjs` to regenerate the WebP files from the originals. The doctor is loaded with high priority; service images are lazy loaded with explicit dimensions. Reduced motion preferences are respected.

The appointment form is a demo. Clinic history and other lower sections contain placeholder content. Add verified business details and a production domain before adding canonical URLs, sitemap URLs or business structured data. Browser/device QA and production Core Web Vitals measurements remain outstanding.

## Generated image prompts

Built-in image generation was used for the replacements:

- Doctor: Photorealistic beautiful adult Iranian female dentist age 32, natural Persian features, dark brown eyes, thick natural eyebrows, dark brown loosely tied wavy hair, friendly confident smile. White medical coat over teal scrubs, dental loupes around neck, arms crossed. Centered waist-up portrait with entire head and both arms visible, soft studio light. Actual transparent background. No text or logos.
- Implant: Premium photorealistic product photograph of a dental implant lying diagonally almost horizontally, white ceramic molar crown at upper left and entire titanium threaded screw extending toward lower right, fully visible with generous margins, pale icy cyan studio background. Soft light, sharp detail, no text.

Final assets: `public/images/doctor.webp` and `public/images/implant.webp`. Other service photos were also converted to WebP; whitening was cropped to remove its baked-in solid footer and CSS masks provide the shared fade.

## Reference hero update

The latest supplied screenshot supersedes the earlier Iranian-face preference. Built-in image generation produced `public/images/doctor.webp` using the screenshot as a reference: a chestnut-haired female dentist with curled loose strands, light blue scrubs, white coat, dental loupes, crossed arms and black smartwatch, isolated on transparency. The clinic background is `public/images/clinic.webp`: a cool blue dental office with chair and lamp at left, cabinetry at right, no people or text. Both are stored locally as optimized WebP; the background has a subtle photographic blur. Reference matching is approximate; generated portraits are not pixel-identical copies.

## Modular page structure

`src/App.jsx` composes the page and owns booking visibility. Page sections, header, booking modal, service cards and shared icons live in `src/components/`. Service content lives in `src/data/services.js`; scroll reveal behavior lives in `src/hooks/useScrollReveal.js`. Shared responsive styles remain in `src/styles.css`.

Validation: `node scripts/check-render.mjs` verifies server rendering and main content; `npm run build` produces the production bundle.

## Interactive comparison examples

`PortfolioSection` and `BeforeAfterSlider` provide keyboard- and touch-operable before/after comparisons. Drag left for the after image and right for the before image. Whitening and orthodontic pictures are illustrative examples, not clinical case records. WebP outputs are in `public/images/{whitening,ortho}-{before,after}.webp`. `scripts/prepare-comparisons.mjs` rebuilds them from local originals.

Orthodontic source generated with the built-in image tool: two vertically stacked, equally framed photorealistic views of the same smiling mouth, crowded teeth above and aligned teeth below, identical lips, camera, lighting and scale, no lettering. Whitening uses the same source photograph with a simulated ivory tint applied to the before teeth.

## Booking banner

`BookingBanner.jsx` and `styles/booking-banner.css` implement the booking poster after testimonials. The button opens the existing demo booking modal. Mobile headers hide only the header booking button. `public/images/booking-tooth.webp` is generated with the built-in image tool and converted to optimized WebP.

Prompt: Premium minimalist 3D dental advertising asset: one glossy white molar floating above a low circular frosted glass pedestal with a subtle teal rim, soft blue clinical lighting, centered, actual transparent background, no text or logos.

## Standalone booking page

Booking actions navigate to `#/booking` (compatible with the GitHub Pages repository path); the landing page is unmounted and no booking popup is rendered. The modular `src/booking/` directory contains the form, custom keyboard-operable dropdown, Persian calendar, result page and date/availability logic.

This is explicitly a local demo, not a clinic appointment backend. The illustrative schedule is Saturday–Wednesday 09:00–17:00 with a lunch gap, Thursday mornings, Friday closed, with a 90-day horizon and 30-minute lead time. Calendar calculations use the Persian calendar and Tehran's current day/time, including at the midnight boundary. Past dates and elapsed times are rejected again at submission. Slots already recorded in the same browser are unavailable. A missing backend means there is no cross-device capacity, SMS, guaranteed concurrency or confirmed clinic appointment.

Only date, time and a locally generated reference are stored in localStorage. Name, phone, visit type and notes are in memory and are not transmitted. The success and error views replace the entire page. Test date boundaries and availability using `node scripts/check-booking.mjs`.

## Demo account area

`#/account` provides a styled local demo login and dashboard. It does NOT authenticate phone ownership or provide secure authorization. Do not use it as a production identity system. Session-only name and phone data remain in sessionStorage. Local appointments created while logged in carry a demo owner identifier and service title; guest records are not claimed. Cancelling marks an owned appointment as cancelled (preserving history) and frees its local slot. One locally stored review per demo identity can be rated, edited or removed. Reviews are not publicly published. A real shared booking history and trusted reviews require server-side authentication and authorization.

## Account smile poster

The account banner uses `public/images/account-smile.webp`, generated with the built-in image tool. Prompt: wide photorealistic dental clinic campaign, attractive adult woman with chestnut brown hair and a confident natural white smile on the left third, ivory blouse, softly blurred blue/teal dental office; right half dissolves into pale ice-blue mist for live right-aligned website copy, no text or logos. The source remains locally in `assets/originals/account-smile.png`; the WebP uses width 1600 and quality 87. CSS overlays provide the gradual haze and mobile text readability.

## Internal navigation and clinic posters

About and contact pages retain the full site header and footer. Active navigation follows the current internal route or visible landing-page section; its underline uses the shared burnt-orange accent. `ClinicPoster` provides reusable continuous-image banners with a masked glass blur behind copy, including mirrored layouts and mobile adaptation.

Generated with the built-in image tool using the original `about-clinic.webp` as the room-design reference: `public/images/clinic-angle-right.webp` shows a new angle with the blue dental unit on the right and pale space to the left; `public/images/clinic-angle-lounge.webp` shows the room from the opposite side, with the chair on the left and sunlit windows. Prompts preserve blue-gray cabinetry, marble counter, round lamp and green plants; both request realistic cool daylight, no people, no text and no watermark. These are illustrative images, not verified photographs of an actual clinic.
