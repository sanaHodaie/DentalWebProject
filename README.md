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
