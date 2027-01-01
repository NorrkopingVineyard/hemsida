# Norrköping Vineyard website: project specification

Status: agreed project direction and first-release target. This document does not
claim that the target website is implemented. The foundation change delivers this
specification; application capabilities are delivered through subsequent changes.

## Purpose and audience

The website primarily serves people who are considering visiting Norrköping
Vineyard. It should help them discover current gatherings and events, get a sense
of what participating in the church would feel like, and make contact easily.
Internal/member functionality is outside the first release.

This specification defines structure and behavior. Editors own the copy and
content in Sanity; this document does not prescribe that copy or a fixed sitemap.

## Existing repository baseline

The following describes the source at the time this specification was established,
not an audit of published CMS data or proof of end-to-end website behavior.

| Area | Existing implementation | Boundary |
| --- | --- | --- |
| Studio | Sanity Studio with content schemas and a custom content structure | Use the current model as a starting point and extend it through focused changes. |
| Pages | Title, slug, search/sharing metadata, and ordered hero, text, image-and-text, card, FAQ, and event sections | Public page rendering is not implemented in the frontend starter. |
| Shared settings | Site identity, page-based navigation with submenus, and structured footer content | Having fields does not establish that the website renders them. |
| Gatherings and events | Recurring-gathering records and one-off event records; page sections for selected events, recurring gatherings, and upcoming events | One-off events currently have a rich-text description, not flexible page sections. |
| Visual Editing | Sanity Presentation configuration and document-location mappings | Working frontend draft previews and content-editing integration are still to be implemented. |
| Frontend | A minimal TypeScript SvelteKit application under `/web` | The home route remains the SvelteKit welcome page. |
| Localization and forms | No bilingual content model or reusable contact-form section in the current schemas | These are planned capabilities. |

Baseline evidence: [registered schemas](../studio/schemaTypes/index.ts),
[page model](../studio/schemaTypes/page.ts),
[shared settings](../studio/schemaTypes/siteSettings.ts),
[one-off event model](../studio/schemaTypes/oneOffEvent.ts),
[Presentation configuration](../studio/sanity.config.ts), and
[frontend starter](../web/src/routes/+page.svelte).

Existing Presentation mappings for recurring-gathering detail routes do not
establish a requirement to build such pages. Studio field descriptions and query
examples likewise do not prove their described frontend behavior is implemented.

## First-release requirements

The requirements and acceptance examples below describe the intended website.
Each implementation change must elaborate its relevant scenarios and decisions
before coding, including failure cases appropriate to its scope.

### R1. Support prospective visitors

The website must support discovering gatherings and events, learning about the
church through editor-managed content, and making contact. It must not depend on
member accounts or internal features to deliver these visitor journeys.

Acceptance example: a prospective visitor can use published pages to find an
opportunity to attend and a way to contact the church.

### R2. Give editors control of page composition and content

Editors must be able to create pages, set their URLs, and add, remove, and reorder
available sections in Sanity. Site copy and page composition must be managed in
the CMS rather than hardcoded into particular frontend pages. New section types
can be added through subsequent development changes as needs arise.

The frontend implements reusable section renderers, routing mechanisms, and
functional behavior. CMS control does not mean editors create arbitrary new
component implementations without development.

Acceptance example: an editor creates a page from available sections, rearranges
them, and publishes it without a frontend code change for that page's composition
or copy.

### R3. Manage navigation and shared content in Sanity

Editors must control navigation, footer content, and site identity through
Sanity. The app must render the CMS configuration instead of defining a fixed set
of menu entries or footer copy.

Acceptance example: an editor updates a navigation label or footer content in
Sanity and the published website reflects the update without a code change.

### R4. Present gatherings and events through page sections

Editors must be able to place gathering and event sections on pages using the
existing content model as the starting point. Recurring gatherings must be
presentable on editor-chosen pages, without requiring dedicated detail pages or
hardcoding their placement on an About page.

Acceptance example: an editor adds a recurring-gathering section to a chosen
page; visitors can access gathering information there. Selection, ordering, and
visibility rules must be specified in the relevant implementation change.

### R5. Provide flexible one-off event landing pages

One-off events must have individually addressable landing pages. Editors must be
able to compose their landing-page content from available sections while
maintaining structured event details such as date and location.

Adding event page-building support is a separate change to the existing model,
which currently offers a rich-text description. This requirement does not specify
registration behavior.

Acceptance example: editors compose two different one-off event landing pages
from available sections, and visitors can open each event at its own URL.

### R6. Provide an editor-placeable contact form

A contact form must be available as a reusable page-builder section that editors
can place on pages. Its purpose is to let prospective visitors contact the church
easily, including email-based enquiries. Its visitor-facing copy must be managed
in the CMS, consistently with the rest of the site.

Acceptance example: an editor places the contact-form section on a chosen page
and a visitor can submit an enquiry through it. Fields, delivery, confirmation and
failure behavior, validation, and abuse prevention must be decided in the
contact-form change; no specific provider or field list is selected here.

### R7. Make Sanity Visual Editing work for editors

Sanity Visual Editing is a first-release requirement, not an optional enhancement.
Editors must have a live preview of unpublished content through Sanity
Presentation and be able to select preview content to edit its corresponding
fields in Studio.

Editors can manage section structure and ordering in Studio alongside the live
preview. Adding, removing, or rearranging sections directly on the preview is
outside the initial scope.

Acceptance examples:

- An editor previews an unpublished page or event landing page and sees draft
  changes while editing in Studio.
- Selecting editable content in the preview opens the corresponding Studio
  fields.
- Changes to section ordering in Studio are reflected in the preview.

Relevant page and section changes must include draft-preview and Visual Editing
acceptance criteria. Merely configuring the Presentation plugin is insufficient.

### R8. Support Swedish and English with flexible publishing

The first release must support Swedish and English. Swedish is the default, with
a visible language switch. Editors manage translated website content in Sanity.
Pages and event landing pages must support independently published language
versions; incomplete translations must not block publication of a ready version.

Acceptance examples:

- A visitor entering through the default website entry point receives Swedish
  content and can choose English.
- An editor can publish a Swedish page or event landing page before its English
  translation is ready, and vice versa.

Localized URLs, switching when a translation is missing, localization of shared
content and gathering records, and any migration of existing Sanity content must
be settled in the localization change. Stricter translation rules are deferred.

### R9. Start with a fresh URL structure

The new website may establish its own URL structure. Preserving old-site URLs,
adding legacy redirects, and migrating the old website's content are outside the
initial scope. This does not exclude planning basic SEO for the new site.

Acceptance example: new pages and event landing pages follow the agreed new route
conventions without depending on the old website's sitemap. Exact conventions and
detailed SEO behavior must be decided in their relevant changes.

## Deferred and unresolved decisions

These are not implementation commitments or defaults:

- Internal/member functionality.
- Event registration: revisit internal and external options later; neither is
  required by this initial specification.
- Stricter translation-completeness or coordinated-publishing rules.
- Contact-form fields, delivery provider, message handling, and operational rules.
- Locale URL conventions, missing-translation behavior, and detailed localization
  model choices beyond independent page/event translation publishing.
- Detailed event-list selection, ordering, and visibility rules.
- Detailed SEO behavior, visual design, hosting, and deployment URL choices.

The repository directories `/studio` and `/web` do not prescribe deployed URL
paths. No particular Figma design or Linear issue has been supplied as a source
for this specification.

## Delivery through focused changes

The foundation delivers this master document. Candidate follow-up boundaries are:

| Follow-up | Outcome to specify and verify |
| --- | --- |
| Studio baseline | A verified account of existing authoring behavior, without claiming public rendering exists. |
| Localization | Bilingual content, independent translation publishing, URLs, and language switching. |
| CMS page rendering and navigation | Public pages and shared content driven by Sanity, including usable draft preview and Visual Editing. |
| Event pages and sections | Flexible one-off event landing pages and editor-placed gathering/event sections. |
| Contact forms | A reusable form section and the agreed submission behavior. |

Split further when useful. These are not stacked PRs or a fixed implementation
order: merge prerequisites before dependent implementation and merge each
independently verifiable part individually into `main`.

## How to use and maintain this specification

Use this document as the project-wide product agreement. It describes the intended
website, not its release status. Detailed OpenSpec changes refine individual
capabilities, and `openspec/specs/` records verified current behavior as those
changes are completed and archived.

Before implementation, relate the change to these requirements, settle its
relevant open decisions, and agree its detailed acceptance criteria and tasks.
Update this master document when project-wide intent changes; do not silently
override it. Link relevant capability specs and change records as they become
available rather than duplicating their detailed implementation plans here.

Follow **Explore, Propose, Apply, Archive**, with explicit verification within
Apply. The owning developer reviews the plan with their agent; peer review is
selective. See the [working agreement](../README.md#working-with-a-change) for
collaboration, verification, and recommended integrations.
