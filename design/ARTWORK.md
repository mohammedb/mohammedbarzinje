# Artwork and sources

The homepage serves local media. The product scenes combine original illustrations and details from Mohammed’s products. The original website screenshots remain under `public/projects/`. Keep the product links, role names and venture status in `lib/profile.ts`.

| Subject | Files in `public/art/` | Source and treatment |
| --- | --- | --- |
| Mohammed | `portrait.webp`, `profile-mask.svg`, `social-print.png` | A WebP copy of the supplied `public/meg2.png`. A hand-traced mask removes the background. The browser applies monochrome contrast and draws the dial behind him. The 640px social print is the same composition at rest without the caption. Keep the original image for structured data. |
| Gamers8 and Esports World Cup | `world-cup.webp` | Original 3D illustration of a machined dial using the supplied `public/logos/ewc.png` wordmark. The inscriptions reference the dates and location of the work. This is an editorial illustration. Never present it as a trophy or official product. |
| Riddle Esports | `riddle.webp` | Original 3D textile illustration with [Riddle’s crest](https://riddle.no/riddle-logo.png). The image represents the organization. It makes no claim about a team uniform. |
| Ditt Eventyr | `portrait-sample.webp`, `papriko.webp` | The product’s [sample photo](https://www.ditteventyr.no/images/before.webp) and [corresponding illustrated book cover](https://www.ditteventyr.no/images/book-cover-akvarell.webp). Two images let the reader compare input and result. The print border, spine, paper and shadows are CSS. |
| Enkelt.ai | `matches.webp`, `team.webp` | Two crops from the public dashboard demonstration reached via [Enkelt.ai](https://enkelt.ai/) at [Orgside](https://orgside.com/en). Keep the demo label visible. The performance and schedule data are examples, separate from Mohammed’s actual Riddle record. |
| ReddMaten | `tomatoes.webp`, `reddmaten-wordmark.webp` | An original rendered still life of irregular tomatoes and the wordmark from the supplied `public/projects/reddmaten.jpg`. Keep “Concept” visible. The project did not launch. |
| GGWP Studio | `studio-on-air.webp`, `control-room.webp` | Product stills of the [on-air studio](https://broadcast.ggwp.no/media/cs2-studio.webp) and [broadcast controls](https://broadcast.ggwp.no/img/cs2-control-panel.webp). The wipe connects the operator’s view to the finished output. |

The CSS and SVG geometry in `components/ui/art/`, `components/ui/brand-mark.tsx` and `app/styles/imagery.css` uses the same circular index. The small tab icons use fewer ticks so the angled hand survives at 16px and 32px. The larger icons reuse the 24-tick brand mark.

## Updating a plate

Keep the source image intact and use the frame for cropping. Set intrinsic dimensions or use a fixed aspect ratio for every image. Check the quiet and active views with the focus ring, longest caption and both phone and tablet crops. Give a changed image a fresh URL when publishing because the optimized image cache has a one-year lifetime.

To refresh the social print, render `.portrait-print` at 640px square with the default role, the carbon canvas and reduced motion. Capture just that element, which excludes the sibling caption. The share-card route adds the live name, location, role, domain and typography.
