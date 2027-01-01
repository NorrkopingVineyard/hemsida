# Studio baseline verification

Apply base `e5edc4f` has the same Studio, web and project documentation as the
design audit at `d6761a9`. Paths below start in `studio/`. The scenario groups
follow [the authoring spec](specs/studio-content-authoring/spec.md) in order.

## Method

Checked `sanity.config.ts` registration against `schemaTypes/index.ts`. A temporary
Node 24 harness transpiled those TypeScript definitions, compiled them with the
installed Sanity `createSchema` and called the corresponding validation rules
with isolated values. No client or dataset was used. All 49 expected pass/fail
results matched. Additional checks evaluated visibility predicates, defaults,
section count and picker settings directly. Source review covers editor controls
and ordering. No authenticated UI session, live reference lookup, published data
inspection or end-to-end rendering test was performed.

## Scenario evidence

Files below are relative to `schemaTypes/` unless indicated. Each row covers
the named scenarios in that requirement. Counts refer to rule inputs only.

| Requirement | Source and observed outcome | Rule cases |
| --- | --- | ---: |
| Authoring areas | `../structure.ts` opens ID `siteSettings` and lists `page`, `recurringEvent` and `event` separately. | 0 |
| Page identity | `page.ts` groups title, slug and sections under content, with summary, search fields and sharing image under SEO. Missing title and slug each failed. | 2 |
| Ordered sections | `page.ts` declares an unrestricted ordered array of eight registered types. No fixed positions or disabled add, remove or reorder actions. In `blocks/`, missing hero heading, text body, image-and-text heading/image/alt, FAQ question/answer and card title failed. Grids of 1 and 6 passed, 0 and 7 failed. | 12 |
| Navigation | `siteSettings.ts` uses ordered menu and child arrays with the same link fields and no deeper children. Both levels reject missing labels and pages. Page pickers disable creation. Legacy URL and new-tab controls are read-only and hidden when undefined. | 4 |
| Shared identity and footer | `siteSettings.ts` and `objects/footerSettings.ts` expose name, logo, intro, ordered columns and links, contact, social and copyright fields. Valid email passed and malformed email failed. Both social fields accepted HTTP and HTTPS and rejected FTP and relative paths. All six legacy fields were read-only, visible with a value alone and hidden with a nested footer or absent value. | 10 |
| Reusable links | `objects/link.ts` rejects missing label. Page alone and URL alone passed, both and neither failed. The page picker disables creation and URL presence controls new-tab visibility. | 5 |
| Inline annotations | `objects/richText.ts` exposes URL and new-tab fields. Missing href failed. | 1 |
| Gatherings | `recurringEvent.ts` defaults to active and weekly. Only other hides weekday across the four frequencies. Schedule note remains available. Missing name, status and frequency failed. | 3 |
| One-off events | `oneOffEvent.ts` includes summary, location, image and description, rich text and registration URL. Missing name, slug and start failed. With a 10:00 UTC start, 09:00 failed while absent, 10:00 and 11:00 passed on the same day. | 7 |
| Event sections | `blocks/eventSections.ts` offers heading and intro on all three types. The ordered picker allows existing gatherings and events only. Missing, empty and duplicate-reference lists with distinct array keys failed. One or two distinct references passed. | 5 |

## Public behavior boundary

Rechecked R2–R8 against `../web/src/routes` from the Studio directory. The layout
and welcome page contain no CMS rendering or form actions. The registered types
have no bilingual publishing model, event section builder on one-off records or
contact form. `presentation.ts` defines locations and `sanity.config.ts` names
preview endpoints absent from the web routes. The [audit](design.md) records
the follow-ups. No required source-level scenario remains unresolved.

## Completion checks

All 25 acceptance scenarios across 10 requirements were reviewed. Studio
`pnpm exec tsc --noEmit`, root `pnpm spec:validate`, local Markdown target and
anchor checks, and Git whitespace checks passed. The diff is limited to the
Studio README, task checklist and this evidence. No schema or app changes.
