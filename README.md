# House of Sabor — website

Next.js (App Router) site for House of Sabor, Bengaluru. Static export, so it can be hosted anywhere (Vercel, Netlify, any static host).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to ./out
```

## Where to edit

- `src/content/site.ts` — all copy: contact details, address, hours, order links, menu, gallery photos. Items marked TODO are placeholders.
- `src/app/globals.css` — brand tokens at the top (Sabor red #EF2F3F, ink #100F0D, white), then one block per section.
- `src/app/page.tsx` — homepage sections.
- `public/brand/` — logo and doodle pattern, traced from PACKAGING_sabor.pdf.
- `public/photos/` — photos from the shop (resized to 1200px, ~100 KB each).
- `src/components/doodle-data.ts` — individual doodles from the packaging.

## Adding a gallery photo

Resize it to about 1200px on the long side, drop it in `public/photos/`, and add a line to `gallery` in `src/content/site.ts`. Use `size: "big" | "tall" | "wide"` for larger tiles.

## Fonts

Bebas Neue (headlines, from the brand files), Poppins (body), Baloo Tamma 2 (Kannada).
