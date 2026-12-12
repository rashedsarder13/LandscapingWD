# WD Landscapes LTD website

A one-page marketing site for WD Landscapes LTD, a landscaping company in Derby. It is built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and Lucide icons, and the page is prerendered as static HTML.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Brand

The logo is the company's original, supplied as `src/assets/brand/logo-original.png`. The other files in that folder are lossless crops of it:

| File | Use |
|---|---|
| `logo.png` | Full logo (hexagon emblem + wordmark), in the footer |
| `logo-wordmark.png` | The logo's own horizontal "WD Landscapes LTD" line, in the header |
| `logo-emblem.png` | Hexagon emblem, used for `src/app/icon.png` and `apple-icon.png` |
| `logo-tile.png` | Original square tile with its grey background, used as the structured-data logo |

The first three have the original grey separated out. The artwork pixels are unchanged. On the site the logo sits on charcoal (`#222222`, the `--color-ink` token), chosen so the greens and white lettering stand out. The logo's own grey was too close in brightness to its dark-green "W". To change the dark background everywhere, edit that one token, plus `themeColor` in `src/app/layout.tsx` and the two icon images. The lettering is white, so don't place the logo on light backgrounds.

The brand colours in `src/app/globals.css` come from the logo: hexagon `#0E8B0B`, "W" `#395625` and "D" `#4E8E04`. Buttons use the "W" green, because white on the hexagon green is 4.45:1, just under the 4.5:1 minimum for small text.

## Before going live

These items are still placeholders. Each one is a single, contained change.

### 1. Project photography

Every photo is **illustrative stock photography from Unsplash** (Unsplash License). None of them show WD Landscapes LTD work, and the site says so where projects are shown.

To use the company's own photos:

1. Add the images to `src/assets/photos/`.
2. Register them in `src/content/photos.ts` with a descriptive `alt`. Drop `credit` and `source`, or set them to the company.
3. Point the gallery (`src/content/gallery.ts`), the featured projects and the before/after slider (`src/components/sections/Transformations.tsx`) at the new images. The slider needs a matching before and after photo of the same garden.
4. Remove the "illustrative" notes from `Transformations.tsx`, `Gallery.tsx`, `Intro.tsx`, `Services.tsx`, `WhyChoose.tsx`, the lightbox caption and the footer.

### 2. Domain

Set `NEXT_PUBLIC_SITE_URL` (for example `https://www.example.co.uk`). It is used for the canonical URL, Open Graph image URLs, `sitemap.xml`, `robots.txt` and the structured data.

### 3. Enquiry form

There is no backend yet. The form validates in the browser, then gives the visitor a pre-filled email to send from their own email app, plus call and copy options. It never says a message was sent. To deliver enquiries directly, add a server action or API route (Resend, Postmark or a form service, for example) in `src/components/sections/Contact.tsx`.

### 4. Legal details

UK company websites must show the registered office address alongside the company name, number and place of registration. The footer shows the company number and place of registration from Companies House. Add the registered office address once the client confirms it.

## Content rules

All business details live in `src/config/site.ts`. They come from public sources: Companies House (company 12559036), the company's trade listing (services) and its Facebook page (phone, email).

- There is **no reviews section**, because no review text could be verified. Add one only with genuine, attributed reviews.
- Don't add years of experience, insurance, guarantees, accreditations or awards unless the client confirms them.

## Structure

```
src/
  app/            layout (fonts, metadata, JSON-LD), page, robots, sitemap, icon
  config/site.ts  business details and navigation
  content/        services, gallery and photo catalogue
  components/
    sections/     Hero, Intro, Services, Transformations, WhyChoose, Gallery, CallToAction, Contact
    ui/           Button, Logo, Modal, Lightbox, BeforeAfter, Reveal, FacebookIcon
    Header, Footer, MobileQuoteBar, QuoteContext
```
