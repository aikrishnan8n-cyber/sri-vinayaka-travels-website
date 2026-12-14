# Sri Vinayaka Travels — Complete Website Project

This is the updated React + TypeScript + Vite website package built around the supplied Sri Vinayaka Travels homepage reference.

## 1. Open the project

1. Extract this ZIP into a folder, for example `C:\Projects\Sri_Vinayaka_Travels`.
2. Open that folder in Visual Studio Code.
3. Open **Terminal → New Terminal**.

## 2. Install and run

Run these commands in the VS Code terminal:

```cmd
npm.cmd install
npm.cmd run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`).

## 3. Production build

Run:

```cmd
npm.cmd run build
```

The production website is written to the `dist` folder.

## 4. Business details and WhatsApp setup

Edit `src/config/business.ts` to change contact details.

The phone link is already set to `tel:+919703230850`.

WhatsApp is enabled for the business number confirmed by the owner: `+91 9703230850`.

The configuration stores the international number as digits only:

```ts
whatsappNumber: "919703230850",
```

Each vehicle button opens WhatsApp with that vehicle's enquiry message pre-filled. The customer must press Send; the website never sends a message automatically. The URL message is encoded with `encodeURIComponent`.

## 5. Editable vehicle and page data

- `src/data/vehicles.ts` — vehicle names, seating, kilometre tariffs, minimum kilometres and image paths.
- `src/data/services.ts` — service-card labels and descriptions.
- `src/data/destinations.ts` — popular route cards and 30 gallery destinations.
- `src/config/business.ts` — name, proprietor, phone and WhatsApp configuration.

The published rates are labelled as **outstation tariff information**. No calculated daily minimum fare is displayed. Confirm tariff applicability and final pricing with the business before launch.

## 6. Logo and photographs

### Business logo

- The exact square logo supplied by the business owner is stored at `public/images/sri-vinayaka-travels-logo.webp`.
- The file was copied byte-for-byte from the uploaded image. It has not been cropped, recoloured, sharpened, stretched, or edited.
- Header and footer continue to use their existing logo containers and dimensions. The logo uses `object-fit: contain`, preserving the full original aspect ratio.
- `public/favicon.png` is a proportional 256 × 256 rendition of the same logo for the browser tab.

### Hero photograph

- `public/images/hero-scene.webp` remains unchanged. It is the existing wide Tirupati temple, green-hill, and multiple-vehicle composition used in the approved hero. Keeping it avoids changing the visual framing and balance of the approved homepage.
- It is 2216 × 744 pixels. It is not an external stock-photo request.

### Fleet and destination photographs

- Vehicle and destination image records are in `src/data/vehicles.ts` and `src/data/destinations.ts`.
- Cards request high-resolution images directly from Wikimedia Commons and Pexels. The CSS image boxes, dimensions, object-fit, card layout, page spacing, and section order have not been changed.
- Existing local image files under `public/images/` remain available as per-image fallbacks. If a remote image cannot load, the browser switches to the matching local fallback instead of leaving a blank card.
- The vehicle image sources are selected for the named models: Toyota Innova Crysta, standard Toyota Innova, Toyota Etios, and Maruti Suzuki Dzire. The model-specific image URLs are documented in `IMAGE_CREDITS.md`.
- Some gallery destinations use representative landscape or heritage photographs rather than photographs verified as the exact named site. Review those image/label pairs before commercial launch and replace any that could misidentify a destination.
- External photos need an internet connection in the visitor's browser. They are image URLs, not downloaded local binaries in this ZIP. If you prefer fully self-hosted images, download each source after reviewing its license, place it in `public/images/`, and change the corresponding `image` value in the data file to its local path.

### Photo credits and commercial use

- Read `IMAGE_CREDITS.md` for the specific source-page links, contributor details, and license notes.
- A Pexels photo may be used under the Pexels License, but depicted trademarks, people, buildings, or other content can involve separate rights. Do not imply endorsement by a vehicle manufacturer or represent a stock car photo as a vehicle owned by the business.
- Wikimedia Commons images can have different licenses. Follow the license and attribution for each individual file; keep the credits file with the deployed site.
- For convenience, a copy is also available at `public/IMAGE_CREDITS.md` after build, at `/IMAGE_CREDITS.md`.

## 7. Version 1 booking behaviour

- The old pickup/drop booking form is not displayed.
- Customers can call the business using the phone links.
- WhatsApp enquiry buttons open a pre-filled chat to the confirmed business number `+91 9703230850`; the customer sends the message manually.
- No customer login, database, Supabase, payment or fare calculator is included.
- Vehicle availability and final fare require direct confirmation by Sri Vinayaka Travels.

## 8. Preserve your previous project

Keep your backed-up project unchanged. Test this extracted folder separately first. When you are satisfied, you can move the completed source files into your working project.

## 9. Build verification note

The source files and stylesheet passed static syntax checks in the preparation environment, including verification that the referenced local image files exist. A complete `npm.cmd run build` could not be executed here because the environment could not resolve `registry.npmjs.org` while trying to install dependencies. Run the two npm commands above on your Windows development machine to install the dependencies and perform the full production build.


## Exact logo and HD image update

This update is deliberately limited to image assets and image sources. The existing page structure, visual layout, CSS dimensions, colours, typography, section order, copy, navigation, booking behaviour, vehicle tariff data, and responsive breakpoints are preserved. The only CSS adjustment is the logo image's existing fit mode changing to `object-fit: contain` so the complete square artwork is visible without cropping.

- Exact owner-provided logo: `public/images/sri-vinayaka-travels-logo.webp`.
- Favicon: `public/favicon.png`, proportionally created from the same logo.
- Hero: existing approved wide image retained unchanged.
- Vehicle / destination imagery: remote high-resolution Wikimedia Commons and Pexels image sources with retained local fallbacks.
- Credits: see root `IMAGE_CREDITS.md` and `public/IMAGE_CREDITS.md`.

## Build and deployment check

On Windows 11, from the extracted project folder:

```cmd
npm.cmd install
npm.cmd run build
```

Only deploy after `npm.cmd run build` completes successfully and you have manually checked the generated site at desktop and mobile widths. Upload the **contents** of the generated `dist` folder to your static hosting provider. The ZIP itself is source code; it is not the deployable build output. Keep `IMAGE_CREDITS.md` included in the deployed public files and review source-specific license obligations before launch.
