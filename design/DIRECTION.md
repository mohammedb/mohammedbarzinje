# Built to ship.

**A recruiter turns one dial through Mohammed Barzinje's career, bringing the right launch, its place in his history and a ready-to-share hiring brief into focus.**

## What people should see

1. **The person.** His name, an unmistakable portrait, his role, the scale of the work and a direct route to his CV or inbox share the first frame. The short headline is the promise. His own work is the proof.
2. **The choice.** Senior PM opens in Riyadh with ESL FACEIT Group. Product Lead brings Riddle Esports and its 27-1 record forward. AI product demonstrates how one photo becomes an illustrated hardcover. The selector belongs against the feature it changes. Make the choice optional. Every link works as a complete profile on first paint.
3. **The record.** A pair of projects, one wide feature and a final pair make room for six distinct stories including the role highlight. Every dated project links to the relevant entry in the career timeline and back. On paper, lime belongs to the date on the dial. Follow with the capabilities a hiring team looks for.
4. **The handoff.** At the featured project a recruiter can copy the hiring note or read it first. Close the page with the opening promise turned into an invitation, one black email button and a copyable address. Keep the CV, LinkedIn, case studies and a route back to the note in the footer.

## Art direction

The round wire frames in Mohammed's photograph are the starting shape. Enlarge one circle to the scale of the page, cut it into precise ticks and give it a fluorescent index. Carry that physical detail into the machined World Cup illustration, the career dates, the selected role and the end of the page. Each repetition must help identify a person, a project, a time or a choice. Let the work interrupt the pattern.

- **Voice.** Direct, factual, specific. Use “On site in Riyadh within four weeks” where a number matters. Skip interchangeable superlatives. Preserve all roles and dates, label concepts and early access, and keep the CV and the shared data authoritative.
- **Type.** Geist for the short, tightly fitted sans display and all reading text. Instrument Serif italic is the moving voice in “ship.” and its closing echo. Give its descenders room. Geist Mono identifies dates, positions, folios and the smallest notes. Use tabular numerals for comparisons. A 16-18px paragraph at roughly 1.5 leading should fit in 42-65 characters. Save the huge optical tracking for the display. Never shrink body copy to make a grid fit.
- **Color.** Carbon and warm white, with a highlighter-yellow green for the index, selected action and final invitation. A warm paper chapter makes the résumé easy to scan. Gold, fabric green, pastel blue and tomato belong to the products. Keep their color inside their images. No ambient burgundy fog, generic gradients or low-contrast gray copy.
- **Grid.** Use the same outer edges for the mark, primary type, chapter labels, image plates and footer. A fluid 12-column field can change from 7/5 to a pair to a full-width print. Align the spines, vary the silhouettes. At 834px keep the face monumental, retain the feature split where the text fits and give touch actions real space. At 390px recompose the cover, use edge-to-edge media where useful and a single reading column. Test narrower screens too. Never fill a screen with a spacer.
- **Images.** Preserve the original photograph in `public/meg2.png`. Its silhouette is a hand-traced mask and the print treatment is CSS. No generated faces or skin retouching. Give each project its own subject in close-up. The World Cup dial and woven Riddle crest are original illustrations using real marks. They do not document merchandise or awards. The book, dashboard and broadcast views are real product details. A concept must remain visibly a concept. Avoid repeating a storefront screenshot and making the reader zoom for evidence.
- **Iconography.** Use the same precise strokes, open arrows and directional logic everywhere. Down downloads, northeast leaves the site, right continues, plus opens details. Let the mark and indicators share the geometry of the dial. Avoid icons added just to fill a column.
- **Motion.** The text and actions arrive immediately. Sweep light across the quiet dial behind the portrait and catch it once in the glasses. On a role change, move the selected marker and exchange the project within the reserved space. On scroll let the dates, project details and captions move with purpose. Give hover and keyboard focus the same affordance. End every gesture at rest. Use native movement on touch, and show the finished composition under reduced motion. Avoid loading gates, perpetual spin, page-length pinning and invisible content waiting for hydration.
- **Controls.** One primary action in a group, clear secondary text links, large touch targets and a two-tone focus outline. Keep quick actions in the header while reading, out of the way of project descriptions and FAQ answers. An open menu is a real page composition with focus containment and an obvious escape. The hiring brief uses proportional type for people and plain text for copying.

## Integration contract

`app/globals.css` imports the specialist partials, maps Tailwind's theme, and owns the shared layout and first-paint variant rules. See `ownership.json` for exclusive file scopes. Keep token names stable. Adjust the token at its source before introducing a component override. Grid and mobile passes follow integration and can work across the scopes.

Use the supplied capture workflow for each device. Check the complete page, intro frames, wheel transitions, menu, disclosures, hover pairs, unmasked content and every role. Verify keyboard, touch, reduced motion, copy and download separately. A beautiful still that hides a broken interaction fails the brief.

## Production decisions

| Element | Use | Avoid |
| --- | --- | --- |
| Cover | Put the real face beside a two-line headline at 720px and up. Keep the face of the dial at 68% opacity with a single bright hand. Put the Riyadh detail with the work. In phone portrait mode the phrase fits one line above the actions and portrait. In phone landscape mode keep the short line beside the face. | A portrait below a stack of selectors, labels and repeated career totals |
| Role | Use one selector at the featured work and repeat it in the compact menu. Match the role to the introduction, project, career link and hiring note. The portrait light and the black hand in contact turn with the selection, even on a direct visit. | A change of label with identical evidence beneath it |
| Projects | Start with a single clear subject. Frame the GGWP presenter above the score, and the Enkelt.ai result beside its demo label. Show the operator controls and full results on hover or keyboard focus. | A miniature interface as the only view of a product |
| Changelog | Use the same 300-degree scale for the small project links and the large career dial. Keep the current date, organization and controls in view as the entries move underneath on phones. Preserve “Now” when the start date is unknown. | A permanent lime badge beside a different date from the dial |
| Hiring note | Place the selected role and both note actions immediately after the feature. Set the introduction, evidence, contact details and tailored profile link on paper. Use one plain-text source for both the preview and clipboard. If copying is blocked, open the preview and select the note. | A dense paragraph on lime, or a preview that omits what the recruiter will paste |
| Rhythm | At 1440px follow the 7/5 opening spread with two pairs around the wide 27-1 record. Product Lead puts the record first and gives the wide slot to Enkelt.ai. At 834px stack the opening spread. On phones place the full-width crest above the result and its 28 ticks. | Shrinking a desktop layout uniformly until it fits a phone |
| Measure | Keep 4.65vw page edges within the 18px minimum, an 88rem maximum content width, and 16-30px gutters. Scale chapter spacing from 56px to 112px. | A separate container width and padding scale for each chapter |
| Type | Start display tracking near -0.063em, chapter titles near -0.051em and reading text at -0.014em. Use the italic in the promise and its closing echo. | Display tracking on body text, or a paragraph in mono |
| Color | Set warm white #f6f6ef on carbon #101110. Switch to dark ink on paper #eeeee7 in the career section and on lime #ccfa50 in contact. | Lime body copy on pale paper, or faint gray labels that carry meaning |
| Action | Use a 44px minimum target for primary controls. Put quick CV access in the header while the main action is out of view. Keep the first-visit cookie choice in flow. | A floating bar over the writing, or critical actions available only on hover |
| Movement | Give links about 220ms, the role selector and closing hand 550ms and the project artwork about 900ms. Show the studio controls becoming a broadcast and the photograph emerging from the book. | All sections drifting up in lockstep, or motion that withholds facts |

The exact image sources, treatments and replacement guidance are in [ARTWORK.md](ARTWORK.md). The ordinary profile and tailored links must remain equally complete when viewed directly.
