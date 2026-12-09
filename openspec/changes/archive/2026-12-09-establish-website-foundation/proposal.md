# Proposal

## Why

Norrköping Vineyard needs a website that helps prospective visitors discover current gatherings and events, get a sense of belonging to the church, and make contact easily. Establish a shared first-release direction before implementing focused changes across Sanity Studio and the SvelteKit frontend.

## What Changes

Deliver `docs/project-specification.md` as the initial master specification of the agreed website, with a clear distinction between existing capabilities, planned first-release requirements, and deferred decisions. Link it from the root README so future changes have a shared starting point.

This foundation is a documentation-only change. Apply writes and verifies the master specification; Archive records delivery of that document, not delivery of the website. `skip_specs: true` prevents proposed website behavior from being synced into the current capability specs. Detailed capability requirements, designs, and implementation tasks will be developed in focused follow-up changes before application implementation.

### Existing baseline

- `/studio` contains Sanity schemas for pages with ordered sections, navigation, footer settings, recurring gatherings, and one-off events. Treat these schemas as the starting point and extend them as needed.
- Pages currently support hero, text, image-and-text, card, FAQ, and event sections. One-off events have structured details and a rich-text description, but no section builder.
- Studio has Presentation configuration and document-location mappings. `/web` is a SvelteKit starter; working draft preview, visual editing, page rendering, and event routes have not been implemented there.
- The existing recurring-gathering detail-route mapping is not a requirement to build such pages. Main OpenSpec specs are currently empty.

### Agreed first-release direction

- Serve prospective visitors. Inform them about gatherings and events, convey the experience of participating in the church, and provide simple contact options. Internal/member features are deferred.
- Let editors create pages, set their URLs, choose and order available sections, and manage navigation, footer, and all visitor-facing copy in Sanity. Do not hardcode page composition or content in the app. The frontend implements reusable renderers and functional behavior; new section types can be added through future changes.
- Give one-off events individual landing pages with editor-controlled sections alongside structured event information. Adding this event page-building capability requires its own change.
- Show recurring gatherings in CMS-configured sections on editor-chosen pages. No dedicated gathering detail pages or fixed About-page placement are required initially.
- Add a reusable contact-form section that editors can place on pages. Form fields, submission delivery, and operational details remain to be decided in that change.
- Make Sanity Visual Editing a first-release requirement, including draft previews and selecting preview content to edit the corresponding fields in Studio. Editors manage fields and section ordering in Studio alongside the live preview; direct section insertion and rearrangement on the preview are outside initial scope. Relevant page and section changes must include preview/editing acceptance criteria.
- Support Swedish and English, with Swedish as the default and a visible language switch. Pages and event landing pages can be published independently per language; an unfinished translation does not block publication. Stricter translation rules can be added later.
- Use a fresh URL structure. Legacy URL preservation, redirects, and old-site content migration are outside initial scope. Exact route conventions remain to be designed.

### Follow-up changes

Use small, independently verifiable changes, each merged individually into `main`:

1. Document verified existing Studio behavior as the baseline, without claiming frontend behavior exists.
2. Introduce bilingual content and independent page/event translation publishing. Decide localized URLs, language switching, and missing-translation behavior in that change.
3. Implement CMS-driven page rendering and shared navigation/footer, with usable Sanity draft preview and Visual Editing.
4. Add flexible one-off event landing pages and their frontend rendering; support editor-placed recurring-gathering and event sections.
5. Add the contact-form section and submission behavior.

These are planning boundaries, not a dependency stack or a fixed implementation order. Resolve prerequisites before starting dependent implementation, and split further when needed to keep verification and review manageable. Preserve the existing four-phase workflow and mandatory verification within Apply.

### Deferred decisions

- Event registration: revisit internal and external options later; neither is an initial implementation commitment.
- Internal/member functionality and stricter translation-completeness policies.
- Form delivery service and fields, exact URL conventions, detailed SEO behavior, visual design, and hosting. Decide these in the relevant changes rather than assuming them here.

## Capabilities

### New Capabilities

None delivered by this documentation change. The following are candidate specification boundaries for follow-up implementation, not delta specs for this change or claims about current implementation:

- `page-publishing`: Editor-composed CMS pages and their public rendering.
- `site-navigation`: CMS-controlled navigation and footer content.
- `event-discovery`: Visitor-facing listings of recurring gatherings and one-off events.
- `event-landing-pages`: Individually addressable, editor-composed one-off event pages.
- `contact-forms`: Editor-placed forms for visitor enquiries.
- `visual-editing`: Draft previews and content editing through Sanity Presentation.
- `localization`: Swedish and English content, language switching, and independent translation publishing.

### Modified Capabilities

None: no main capability specs exist yet. Existing Studio code will inform the baseline; planned behavior must not be recorded as current behavior before implementation and verification.

## Impact

Adds the master project specification and its README entry point, completes this change's documentation plan and verification record, and archives the completed documentation change. Follow-up implementation will affect Studio schemas and Presentation configuration, SvelteKit routes and rendering, and the contact-submission integration. Localization must account for existing content; its migration approach belongs in that change. No application code, CMS content, current capability specs, project-wide workflow configuration, or external services change as part of this foundation.
