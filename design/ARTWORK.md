# Artwork and sources

The homepage serves local media. The product scenes combine original illustrations and details from Mohammed’s products. The original website screenshots remain under `public/projects/`. Keep the product links, role names and venture status in `lib/profile.ts`.

| Subject | Files in `public/art/` | Source and treatment |
| --- | --- | --- |
| Mohammed | `portrait.webp`, `profile-mask.svg`, `social-print.png` | A WebP copy of the supplied `public/meg2.png`. A hand-traced mask removes the background. The browser applies monochrome contrast and draws the dial behind him. The 640px social print is the same composition at rest without the caption. Keep the original image for structured data. |
| Gamers8 and Esports World Cup | `world-cup.webp` | Original 3D illustration of a machined dial using the supplied `public/logos/ewc.png` wordmark. The inscriptions reference the dates and location of the work. This is an editorial illustration. Never present it as a trophy or official product. |
| Riddle Esports | `riddle.webp` | Original 3D textile illustration with [Riddle’s crest](https://riddle.no/riddle-logo.png). The image represents the organization. It makes no claim about a team uniform. |
| Ditt Eventyr | `portrait-sample.webp`, `papriko.webp` | The product’s [sample photo](https://www.ditteventyr.no/images/before.webp) and [corresponding illustrated book cover](https://www.ditteventyr.no/images/book-cover-akvarell.webp). Two images let the reader compare input and result. The print border, spine, paper and shadows are CSS. |
| Enkelt.ai | `matches.webp`, `team.webp` | Two crops from the public dashboard demonstration reached via [Enkelt.ai](https://enkelt.ai/) at [Orgside](https://orgside.com/en). Frame a full performance ring, then pull back for both results and the schedule. Keep the demo label visible. The data are examples, separate from Mohammed’s actual Riddle record. |
| ReddMaten | `tomatoes.webp`, `reddmaten-wordmark.webp` | An original rendered still life of irregular tomatoes and the wordmark from the supplied `public/projects/reddmaten.jpg`. Keep “Concept” visible. The project did not launch. |
| GGWP Studio | `studio-caster.webp`, `studio-result.webp`, `control-room.webp` | An editorial pairing of two real GGWP demo screens. Frame the right-hand [commentator](https://broadcast.ggwp.no/media/lol-casters-night.webp) and crop the 380 × 84 score graphic from the [result screen](https://broadcast.ggwp.no/media/lol-result-night.webp). Keep the 1-1 score intact. A wipe reveals the [broadcast controls](https://broadcast.ggwp.no/img/cs2-control-panel.webp). The wider [studio still](https://broadcast.ggwp.no/media/cs2-studio.webp) remains available as `studio-on-air.webp`. |

The CSS and SVG geometry in `components/ui/art/`, `components/ui/brand-mark.tsx` and `app/styles/imagery.css` uses the same circular index. The small tab icons use fewer ticks so the angled hand survives at 16px and 32px. The larger icons reuse the 24-tick brand mark. In `components/ui/sections/career-dial.tsx`, a long stroke marks each year and twelve divisions fill the interval. Small screens drop alternating subdivisions. The arc represents the years printed beside the entry, with no inferred start month.

## Updating a plate

Keep the source image intact and use the frame for cropping. Set intrinsic dimensions or use a fixed aspect ratio for every image. Check the quiet and active views with the focus ring, longest caption and both phone and tablet crops. Give a changed image a fresh URL when publishing because the optimized image cache has a one-year lifetime.

To refresh the social print, render `.portrait-print` at 640px square with the default role, the carbon canvas and reduced motion. Capture just that element, which excludes the sibling caption. The share-card route adds the live name, location, role, domain and typography.
