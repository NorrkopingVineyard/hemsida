# Tasks

## 1. Shared styles and component examples

- [ ] 1.1 Set up shared color, typography, spacing and radius tokens in `web/`, bundle Gabarito and Roboto, and verify that the required font weights and styles resolve locally.
- [ ] 1.2 Implement heading, lead, body, italic label and rounded image components in `web/src/lib/`. Replace the starter at `/` with labeled examples using sample content separate from the library. Check computed styles, image alternatives and heading order in the browser.
- [ ] 1.3 Add the arrow link and primary and light buttons. Demonstrate both background pairings and verify keyboard activation, focus visibility and working local destinations or actions.

## 2. Compositions in the showcase

- [ ] 2.1 Obtain the selected desktop and mobile photo assets from the linked Figma frames. Compose the rounded single-photo hero and verify its crop, heading contrast and optional subtitle at both reference widths.
- [ ] 2.2 Compose the blue lead with body and arrow link and the olive image-and-text example with a light action. Show them on `/` and verify the image stacks above the text on mobile. Check longer copy and omitted body, link, question and action in their respective examples.
- [ ] 2.3 Confirm the same library components work with independent example data. Check that the built showcase uses local assets, makes no Figma or CMS requests and works without Sanity configuration.

## 3. Final verification

- [ ] 3.1 Compare the implementation with every acceptance scenario and the selected Figma components at 1512 px and 402 px. Inspect an intermediate width for clipping and overflow. Run `pnpm check` and `pnpm build` in `web/` and `pnpm spec:validate` at the repository root. Record results, visual differences, skipped checks and remaining gaps. Leave this task open while required checks or scenarios remain unresolved.
