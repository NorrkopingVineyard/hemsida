# Component inventory

Status: Explore output, agreed direction. This document inventories what the
Figma design needs and how it maps to the current Sanity model. It does not
claim that any of it is implemented. Implementation is planned and agreed
through OpenSpec changes that refer to this document.

## Sources

Exports made and inventoried on 2026-12-18. Later changes in Figma are not
reflected here until this document is updated.

- The team's Figma design for the website. The team has view access only, so
  this inventory is based on PNG exports of each Figma frame, not on Figma's
  MCP server.
- Desktop exports (1512 px wide): Hem, Vår kyrka, Kalender, Kontakt, and Event
  exempel.
- Mobile exports (402 px wide): Hem, Vår kyrka, Kalender, and Kontakt. The
  event page has no mobile design.
- The Sanity schemas in `studio/schemaTypes/` as of 2026-12-18.

Exports are kept locally in the git-ignored `/design-exports/` folder, named
`<page>-desktop.png` and `<page>-mobile.png`. They are working material and go
stale when the design changes. Desktop is the reference for visual details;
mobile is the reference for how components rearrange on small screens. Mobile
frames use placeholder images and copy in places.

## Principles

1. **The repository is the source of truth.** Every component, its options,
   and its default values are defined and maintained in this repository. It
   shows exactly what is built. Figma is a design reference, not the source of
   truth.
2. **Design tokens are defined centrally** and used by every component. No
   component uses a hardcoded color, font, size, or spacing value that bypasses
   the tokens.
3. **Components are our own.** We write them or adapt ready-made components
   into the repository, so we can change them freely.
4. **Fonts and icons may come from package dependencies.**
5. **Do not rely on browser default styles.** To be confirmed when styling
   starts.
6. **No hidden Sanity defaults or behavior.** Everything an editor can do in
   Studio is chosen explicitly in schema code.
7. **Every schema field is either rendered or removed.** A field that editors
   can fill in but the website ignores is hidden behavior.
8. **The frontend renders exactly what the schema allows.** Unknown sections or
   formatting do not fall back silently: the behavior for them is decided
   explicitly, for example a visible notice in preview and nothing on the
   public site.

Editors still own all content and page composition in Sanity, as the project
specification requires. The repository defines what editors can choose;
Sanity stores what they chose. Every page, including the pages shown in the
design, is composed in Sanity from the sections below. No page is hardcoded.

## Design tokens

Starting values. Colors, fonts, and the three radii are confirmed from Figma.
Font sizes are rough guidelines from Figma: when building each component,
choose the size that best matches the design, and add or adjust tokens rather
than hardcoding values. Spacing is still to be estimated. Sizes are desktop
values; mobile sizes are to be determined.

| Token | Value | Use |
| --- | --- | --- |
| Cream | `#FCFBF6` | Page background |
| Olive | `#D9D4B1` | Section backgrounds, cards, boxes |
| Brown | `#3C362A` | Dark sections, footer, text on light backgrounds |
| Blue | `#6E8FA3` | Accent text, icons, blue sections, primary button |
| White | `#FFFFFF` | Light buttons, image placeholders |
| Display font | Gabarito | Heavy, wide, uppercase headings |
| Body font | Roboto | Body text, labels, form fields |
| Page heading size | 64 px | Page titles such as "Vår kyrka" |
| Section heading size | 48 px | Section titles such as "Våra värderingar" and "Du är välkommen!" |
| Vision text size | 48 px | The large blue vision statement, such as the lead text on Hem |
| Body text size | 20 px | Normal text |
| Small text size | 16 px | Occurs in places, such as small details |
| Large radius | 68 px | Hero image |
| Medium radius | 30 px | Cards, value boxes, some images. Both 30 px and 31 px appear in Figma; standardized on 30 px. |
| Small radius | 15 px | Buttons, form fields |
| Breakpoints | Desktop frame 1512 px, mobile frame 402 px | Figma frame widths, not final breakpoints |

**Contrast note.** White on blue and blue on cream reach about 3.4:1. That
meets the WCAG minimum of 3:1 for large or bold text but not the 4.5:1 needed
for normal-size text. Large blue headings, the bold blue button, and bold
headings on blue sections are fine. Small blue text (the email link on
Kontakt, links in the event program) and normal body text on blue sections
fall short. Raise this with the designer or use a darker blue for small text.

## Building blocks

Small parts used inside sections.

| Block | Description |
| --- | --- |
| Button | Rule: the button contrasts with its background. **Light**: white with dark text, on olive, brown, and blue. **Primary**: blue with white text, on cream. The grey button on Hem mobile is treated as unfinished. |
| Arrow link | Small, bold italic text link ending in `>`, for example "Läs mer om oss här >". |
| Label | Small italic text above a title, for example "Varje söndag 15:30" or "Våra pastorer". |
| Section heading | Heavy, uppercase display heading. |
| Rounded image | Image with rounded corners; the radius depends on where it is used. |
| Box | Olive rounded container shared by cards and text boxes. |
| Social icons | Facebook and Instagram. Large and blue on pages, small and white in the footer. |
| Form field | Label above a rounded field with a dark border; single-line and multi-line. |
| Carousel controls | Previous and next arrows. |

## Site-wide components

| Component | Design | Current Sanity model | Notes |
| --- | --- | --- | --- |
| Header | Logo on the left, navigation links on the right. A menu button on mobile. | `siteSettings.navigation`, which also supports submenus | The design shows no submenus. The open mobile menu is not designed: decide when there is something to look at. |
| Footer | Inset brown box with rounded corners: wordmark, "Kontakta oss" (email), "Följ oss" (social icons), "Hitta hit" (address). Stacks on mobile. | `siteSettings.footer` (`footerSettings`) with address, email, and social links | Fits. `footerSettings` also has intro text, link columns, phone, and copyright fields that the design does not show: render or remove them (principle 7). |

## Page sections

Sections are what editors add, remove, and reorder on pages. "Phase" refers to
[the proposed order](#proposed-phases).

| # | Section | Design and options | Mobile | Current Sanity model | Phase |
| --- | --- | --- | --- | --- | --- |
| 1 | **Hero** | Image with large text on top and an optional subtitle (Hem). | Same, smaller | `hero` fits | 2 |
| 2 | **Page intro** | Heading and text on one side, image on the other (Vår kyrka, Kalender, Event). | Image above text | `hero` with a new layout option: *overlay* or *split* | 2 |
| 3 | **Text** | Large blue lead text, normal body text, optional arrow link (Hem). | Same | `textSection`: needs a lead text and a link | 2 |
| 4 | **Image and text** | Background *olive, brown, blue, or none*; image *left or right*; optional label; heading; body with italic subheadings; optional closing line; optional question line and button. Used on Hem, Vår kyrka (twice), Kontakt (pastors), and Event (twice). | Image above text | `imageAndText` has image position; needs background, label, closing line, and call to action | 2 |
| 5 | **Event cards** | Cards filled from gathering and event records: image, title, when, and where. Optional section label, for example "På gång". Hem lists upcoming items; Kalender lists all of them. | One column | `eventsSection`, `recurringEventsSection`, `upcomingEventsSection` | 2 |
| 6 | **Info cards** | Editor-written cards in two columns: image, label, title, longer text, optional link (Vår kyrka: Gudstjänst, Husgrupper). | One column | `cardGrid`: needs a label | 2 |
| 7 | **Text boxes** | Olive boxes in two columns: title, rich text, optional button. Mobile option: *carousel* or *stacked*. Covers "Våra värderingar" (carousel) and "Mer om oss" (stacked; includes a large blue quote). | Carousel or stacked | New | 2 |
| 8 | **Follow us** | Heading, text, large social icons, zero to three hand-picked images that link to the Instagram profile. Still partly undecided. | Two images | New; reuses the footer's social links | 2 (late) |
| 9 | **Contact form** | Heading, text with an email link, social icons; fields Namn, E-post, Meddelande; primary button. | Fields below text | New (project specification R6) | 2 |
| 10 | **Icon cards** | Olive boxes in two columns with heading, text, and a large icon (Kontakt: Hitta hit, Ge en gåva). | One column | New | 2 |
| 11 | **In-page navigation** | A row of links that jump to sections further down (Event). Sections need anchor names. | Vertical list | New | 3 |
| 12 | **Speakers** | Section heading and one blue box per speaker: image, label, name, bio. Several speakers per event. | Image above text, boxes stacked | New | 3 |
| 13 | **Program** | Heading, one column per day, rows of time and activity, optional link per row. | Days stacked, time and activity side by side | New | 3 |

**Event card labels.** The card always shows when and where from its record,
so nobody types dates by hand. The section-level label, such as "På gång", is
optional text. "På gång" itself is a suggestion and may not be used.

**Carousel.** The text-box carousel moves only when the visitor uses the
arrows or swipes. It does not slide automatically.

**FAQ.** The existing `faqList` section is not used anywhere in the design.
"Mer om oss" uses the text-box section instead. Proposed: remove `faqList`,
and add an accordion FAQ later if it is needed.

## Pages in the design

All are composed in Sanity from the sections above.

| Page | Sections, in order |
| --- | --- |
| Hem | Hero, Text, Event cards (upcoming), Image and text (olive, with question and button), Follow us |
| Vår kyrka | Page intro, Info cards, Image and text (brown, with closing line), Text boxes (values, carousel), Image and text (blue, with label), Text boxes (more about us, stacked) |
| Kalender | Page intro, Event cards (all), Follow us |
| Kontakt | Contact form, Icon cards, Image and text (no background, pastors) |
| Event exempel | Page intro, In-page navigation, Image and text (brown), Speakers, Image and text (olive), Program |

The event example is an event landing page (project specification R5). Its
sections are also available to editors for custom event pages.

## Findings in the current Studio

Items to resolve in the relevant OpenSpec changes, following the principles.

1. **Rich text uses Sanity's default lists and formatting.**
   `studio/schemaTypes/objects/richText.ts` sets paragraph styles explicitly
   but not lists or text formatting. Editors therefore get bullet and numbered
   lists and bold, italic, code, underline, and strikethrough by default.
   Define exactly which are allowed.
2. **Vision is available in Studio.** `visionTool()` in `studio/sanity.config.ts`
   is a developer query tool that editors can also see. Decide whether to keep
   it, restrict it to developers, or remove it.
3. **Document actions are Sanity's defaults.** Every document type allows
   actions such as duplicate, delete, and unpublish. Decide which actions each
   type allows, for example for site settings.
4. **Rich text links are external only.** The link inside rich text accepts
   only a web address, while the `link` object accepts an internal page or a
   web address.
5. **Unused fields.** Fields that the design does not show, such as the hero's
   eyebrow and several footer fields, must be rendered or removed.

## Proposed phases

These are candidate boundaries for OpenSpec changes, not a fixed plan. Split
further when useful.

1. **Foundation:** design tokens, fonts, icons, building blocks, header, and
   footer.
2. **Main pages:** the sections needed by Hem, Vår kyrka, Kalender, and
   Kontakt, with Follow us late in the phase.
3. **Event page:** in-page navigation, speakers, and program, reusing sections
   from phase 2.

## Decisions

- Every page, including those in the design, is composed in Sanity from
  library sections with options.
- Instagram: the first version links to the profile; a live Instagram
  integration is a later feature.
- The text-box carousel is intended and moves only on visitor input.
- Events can have several speakers.
- Buttons contrast with their background: light on colored sections, primary
  on cream.
- The event page is designed for mobile using the patterns of the other pages.
  Its in-page navigation becomes a vertical list.

## Open questions

Decide later:

- The open mobile menu.
- Hover and focus states.
- Event program links, such as "Välj ett seminarium". Registration is outside
  the current project specification.
- The details of the Follow us section.

Content to be provided:

- Swish and Bankgiro numbers for "Ge en gåva".
- Spacing and mobile font sizes from Figma, and which radius the remaining
  elements (other images, the footer) use.
