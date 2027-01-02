# Design

## Context

The web app uses SvelteKit, Svelte 5, TypeScript and the `#lib` alias. Its
layout adds a favicon and renders the route. There is no component library,
font package or CSS framework. Page 2 contains two desktop Hem frames. For the
hero use the single-photo frame and its mobile counterpart linked in the proposal.

## Goals / Non-Goals

Keep each component usable on another route without importing demo content.
The root route is a review surface. It defines no permanent page structure,
CMS schema, localization policy or editorial workflow.

## Decisions

### Separate the library from its examples

Keep shared styles and reusable Svelte components under `web/src/lib/`. Put
sample data, example labels and demo interactions beside the root route.
Use typed inputs for content, image sources, alternative text and destinations.
Allow consumers to choose semantic heading levels independently of visual size.
Compose the larger examples from these elements. A single page template
would couple copy and positioning to Hem, while a separate gallery tool would
duplicate the review surface already available at `/`.

Use native links for navigation and buttons for actions. Demonstrate links
with real fragment targets and actions with a visible local result, such as
toggling optional example content. Keep controls and captions outside the
reference compositions. Label the showcase as a demo and set the language of
Swedish content appropriately.

### Derive responsive styles from the selected frames

Use shared CSS custom properties and locally bundled Gabarito and Roboto
weights. Define explicit base styles. Use fluid sizing, grid and normal flow
so examples can grow with content. Absolute positioning from Figma would
clip longer copy. Limit overlays to the photo and its text.

| Visual role | Desktop at 1512 px | Mobile at 402 px |
| --- | --- | --- |
| Hero photo | Approx. 1467 × 906, 68 px radius | 369 × 426, 59 px radius |
| Hero heading | Gabarito Black 96 px | 36 px |
| Blue lead | Gabarito Black 48 px | 20 px |
| Welcome heading | Gabarito Black 48 px | 32 px |
| Body | Roboto 20 px | 16 px |
| Arrow link | Roboto Black Italic 16 px | 16 px |
| Welcome photo | 603 × 655 on the left | 300 × 217 above the text |
| Welcome action | Gabarito Black 24 px | 20 px |

These are comparison points for the components. Gallery captions and spacing
between examples are independent of Hem's page coordinates. Use the inventory
palette of cream `#FCFBF6`, olive `#D9D4B1`, brown `#3C362A`, blue `#6E8FA3`
and white. Use 30 px for the welcome photo and 15 px for buttons. Follow the
inventory's white button on olive at both sizes. The mobile grey button and
blank welcome image are placeholders. Use the desktop welcome photo at both
sizes and the respective Hem hero crops. Keep the primary button on cream in
the standalone examples.

### Choose the background per instance

Expose an optional `background` prop on `TextSection` and `ImageAndText`.
The design system owns the four palette names. Each component resolves its
own default (cream and olive respectively). Keep interactive selection in
the showcase. Reuse the [Vår kyrka](https://www.figma.com/design/R2Mm8UOqHZQ51RitHBwYUW/?node-id=129-55)
brown and blue surfaces. Use dark body text on blue for contrast. Keep the
blue lead on cream and inherit the section foreground elsewhere. Select the
action treatment from the surface so callers need only supply one prop.

### Use static card layouts

Use ordinary CSS grids for the Hem event and social rows. At 1512 px use
three columns with 20 px gaps, about 457 × 331 px for each event image and
376 × 493 px for each social image. Follow the supplied Page 2 screenshots
for the eight Vår kyrka values and two Kontakt icon cards, using two columns
of rounded boxes within a 1170 px content area. Keep all cards visible and
stack them in source order on mobile. This review decision supersedes the
inventory's two-image mobile limit and proposed values carousel for the demo.
Use local photos as sample inputs and bundle icons locally. No live feed,
carousel controls or contact form. Use the same neutral palette prop for
card surfaces and the Follow us section.

Keep values readable at all times. Demonstrate a separate FAQ with native
details and summary elements for keyboard and pointer interaction. Reuse
the card styling since the reference does not include an FAQ design.

### Keep the demo self-contained

Use the selected source images from Figma as local assets with responsive
cropping. Avoid runtime links to temporary exports or embedding whole frames.
Use the desktop and mobile references for visual comparison. Wiring Sanity
directly into these components would make them harder to reuse. A later
CMS change can adapt editor data to their inputs and verify draft preview
and Visual Editing under R2 and R7.

## Risks / Trade-offs

- Changing photos can reduce overlay contrast. Check both crops and use a
  restrained local gradient where needed to keep the heading readable.
- Blue on cream and white on blue have limited contrast. Use these pairings
  for large bold text, dark text for small labels and a visible focus outline.
- A build exposes the demo at the root route. Keep examples clearly identified
  and replace the showcase in a later page-rendering change. No data migration
  is involved.
