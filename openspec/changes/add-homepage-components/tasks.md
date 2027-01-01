# Tasks

## 1. Shared styles and component examples

- [x] 1.1 Set up shared color, typography, spacing and radius tokens in `web/`, bundle Gabarito and Roboto, and verify that the required font weights and styles resolve locally.
- [x] 1.2 Implement heading, lead, body, italic label and rounded image components in `web/src/lib/`. Replace the starter at `/` with labeled examples using sample content separate from the library. Check computed styles, image alternatives and heading order in the browser.
- [x] 1.3 Add the arrow link and primary and light buttons. Demonstrate both background pairings and verify keyboard activation, focus visibility and working local destinations or actions.

## 2. Compositions in the showcase

- [x] 2.1 Obtain the selected desktop and mobile photo assets from the linked Figma frames. Compose the rounded single-photo hero and verify its crop, heading contrast and optional subtitle at both reference widths.
- [x] 2.2 Compose the blue lead with body and arrow link and the olive image-and-text example with a light action. Show them on `/` and verify the image stacks above the text on mobile. Check longer copy and omitted body, link, question and action in their respective examples.
- [x] 2.3 Confirm the same library components work with independent example data. Check that the built showcase uses local assets, makes no Figma or CMS requests and works without Sanity configuration.
- [x] 2.4 Add an optional background prop to both text compositions and independent swatches on the showcase. Verify defaults, foreground and button contrast, keyboard use and isolation across all four choices.
- [x] 2.5 Add static event and Follow us examples with reusable cards, local images, social links and neutral background choices. Check desktop rows, mobile stacking, optional labels and omitted images.
- [x] 2.6 Add the always-visible values and contact icon cards plus a separate native FAQ. Verify desktop and mobile layouts, keyboard and pointer operation, focus and independent answers.

## 3. Final verification

- [x] 3.1 Compare the implementation with every acceptance scenario and the selected Figma components at 1512 px and 402 px. Inspect an intermediate width for clipping and overflow. Run `pnpm check` and `pnpm build` in `web/` and `pnpm spec:validate` at the repository root. Record results, visual differences, skipped checks and remaining gaps. Leave this task open while required checks or scenarios remain unresolved.

## Verification record

- Compared the built card layouts with the supplied Page 2 screenshots and
  available Hem measurements in Chrome. At 1512 px the event photos measured
  457 × 331 px and the social photos about 377 × 494 px. Values and icon
  cards used two 575 px columns. Checked 820, 402 and 320 px widths, including
  single-column mobile layouts with all items visible and no page overflow.
- Verified optional labels and images, locally loaded assets, all four colors
  for each example, and FAQ focus, Enter, Space, pointer and independent open
  states. Rechecked the existing actions and dialog. Chrome reported no errors
  or warnings. The demo links to social profiles without loading external
  content. External destinations were not tested.
- Figma reached its read limit. As agreed, the event and social demos reuse
  the local photos instead of the original posts and event artwork. The gift
  icon uses a hand with a heart. No payment numbers are shown. The FAQ uses
  sample copy and a matching card treatment without a separate Figma frame.

- Verified all four background choices in each example with Chrome. Checked
  keyboard and pointer selection, focus visibility, independent content toggles
  and the contact dialog. Confirmed cream and olive defaults and the primary
  action on cream. Compared foreground colors against each surface. Dark ink
  on blue gives 6.07:1 contrast and cream on brown gives 11.56:1. Rechecked
  layout at 402, 820 and 1512 px, local assets, types, build and strict specs.

- Compared the built showcase in Chrome against the selected Page 2 frames at
  1512 px and 402 px and inspected an 820 px viewport. No horizontal overflow
  or clipped text appeared. The desktop hero measured 1467 × 906 and the
  welcome photo 603 × 655. On mobile the portrait hero measured about 370 × 427
  and the 300 × 217 welcome photo stacked above the text.
- Checked heading order, image alternatives and computed type sizes. Toggled
  the subtitle, body and link, and question and button independently. The
  remaining examples retained their content. The longer welcome paragraph
  wrapped above its action, including at a narrow 320 px viewport.
- Verified visible focus, the arrow link target, the expandable primary button
  and the light buttons' local contact dialog by keyboard. Checked Escape,
  close and focus return. Chrome reported no errors or warnings.
- Confirmed the production preview loaded the three photos and three font files
  locally across viewport sizes. No external resources or Sanity setup were
  needed. The showcase adds captions and controls and uses consistent Swedish
  sample copy across sizes, so mobile text wraps differently from Frame 1.
  The hero uses a gradient for contrast. The welcome example uses the desktop
  photo and white button in place of mobile placeholders.
- With Node 24, `pnpm check` passed with zero errors and warnings and
  `pnpm build` passed in `web/`. Adapter-auto reported no deployment target
  locally. Root `pnpm spec:validate` passed. No outstanding acceptance gaps
  identified. Other browsers, deployment and live CMS integration were not
  tested. The developer approved opening the PR after verification.
