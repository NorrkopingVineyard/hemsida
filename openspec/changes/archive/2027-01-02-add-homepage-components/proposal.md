# Proposal

## Why

The SvelteKit starter has no shared visual styles or component library. Build
the first reusable pieces of the Vineyard design system and use `/` as a
temporary showcase so reviewers can compare each piece with Figma.

## What Changes

- Define shared colors, typography, spacing and corner radii. Build reusable
  headings, lead and body text, labels, arrow links, light and primary buttons,
  and rounded images.
- Demonstrate those pieces in the selected single-photo hero, lead text with
  arrow link and image-and-text example. Give both text compositions an
  optional background prop and independent color controls in the showcase.
  Use [desktop Hem](https://www.figma.com/design/R2Mm8UOqHZQ51RitHBwYUW/?node-id=121-3)
  and [mobile Hem](https://www.figma.com/design/R2Mm8UOqHZQ51RitHBwYUW/?node-id=222-496)
  on Page 2 as component references.
- Replace the welcome screen with a small showcase using local examples.
  Keep the components independent of the route, sample copy and Sanity.
- Include static event cards, a Follow us section with social links and
  image cards, values and contact cards, and a separate expandable FAQ.
  Use the supplied Page 2 screenshots and local demo images.
- Defer production page composition, navigation and menu behavior, the
  email form, footer, additional hero layouts and CMS integration.

## Capabilities

### New Capabilities

- `design-system-components` covers reusable visual elements, responsive
  combinations and the examples available for review.

### Modified Capabilities

None.

## Impact

The implementation affects `web/`, including its root route, reusable Svelte
components, local images and fonts. There are no Studio, API or dataset changes.
The demo is temporary and uses the ordinary root route in a build, so any
deployment of that build will show sample content. It does not deliver the
editor-managed site described in the [project specification](../../../../docs/project-specification.md).
The [component inventory](../../../../docs/design/component-inventory.md) remains
the reference for the wider component set.
