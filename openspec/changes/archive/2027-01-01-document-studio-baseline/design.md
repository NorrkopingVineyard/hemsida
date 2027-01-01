# Design

## Context

This source audit compares the [project specification](../../../../docs/project-specification.md) with main at `d6761a9`. [Studio configuration](../../../../studio/sanity.config.ts) loads the [schema registry](../../../../studio/schemaTypes/index.ts) and [content structure](../../../../studio/structure.ts). The [web routes](../../../../web/src/routes) contain a layout and [welcome page](../../../../web/src/routes/+page.svelte). No published content, deployed site or authenticated editor session was inspected.

## Goals / Non-Goals

Give editors and developers a way to tell what Studio accepts, what the website consumes and where a new decision is needed. Keep this inventory separate from the durable authoring requirements so that future changes can close gaps without preserving today's limitations. No migration, live content inspection, schema edits or frontend delivery is part of this proposal.

## Decisions

Use registered TypeScript definitions for authoring evidence. Use actual route and integration code for visitor behavior. Treat the [README queries](../../../../studio/README.md) and field help as examples of intent. This avoids inferring delivery from an available field or a sample projection.

| Release area | Evidence in the repository | Gap and recommended next change |
| --- | --- | --- |
| R2 · Pages | [Page](../../../../studio/schemaTypes/page.ts) requires title and slug, groups metadata separately and offers eight ordered [section types](../../../../studio/schemaTypes/blocks). Sections are optional. | No CMS page loader or section renderers. Define home and slug resolution, unknown or empty sections and published rendering. Test preview after reordering. |
| R3 · Shared content | [Settings](../../../../studio/schemaTypes/siteSettings.ts) expose identity, page-only menus and a [structured footer](../../../../studio/schemaTypes/objects/footerSettings.ts). Structure opens a fixed settings ID. | The layout reads none of these. Specify missing targets, logo fallback and footer consumption. Check duplicate settings creation and legacy data before considering cleanup. |
| R4 · Gatherings and events | [Event sections](../../../../studio/schemaTypes/blocks/eventSections.ts) offer ordered mixed references or heading and intro for two automatic lists. [Gatherings](../../../../studio/schemaTypes/recurringEvent.ts) carry status and schedule fields. | Help text promises filtering. No visitor query enforces it. Decide paused, past, ongoing and undated-end cases, time zone and ordering in event discovery. Keep placement page-driven. |
| R5 · Event pages | [One-off events](../../../../studio/schemaTypes/oneOffEvent.ts) have slug, timestamps, location, rich text and an optional registration URL. | No section array or public detail route. Plan composable event pages, preservation of existing descriptions, routing and preview together. |
| R6 · Contact | Neither the registry nor the page insertion list exposes a form. No submission handler exists in web routes. | Define reusable editable copy, fields, delivery, validation, abuse controls and success and failure states in a form change. |
| R7 · Visual Editing | [Presentation](../../../../studio/presentation.ts) maps pages, events, gatherings and settings to locations. [Environment](../../../../studio/environment.ts) supplies the preview origin. | Web lacks the configured preview enable and disable routes, draft rendering, live updates and field selection. Verify unpublished pages and events, selection and reordering end to end. A gathering mapping alone does not require a detail page. |
| R8 · Languages | The registered documents lack translation links and language fields. Swedish editor labels describe the UI only. | Specify independent Swedish and English publication, Swedish default, switching, URLs, missing translations and shared content before migrating data or committing to a route model. |

### Editor workflow findings

- **References.** Navigation and submenu items require an existing page even when legacy URL values remain. The inline submenu type is named `link` but has its own fields. [Reusable links](../../../../studio/schemaTypes/objects/link.ts) check the presence of exactly one target. [Rich-text annotations](../../../../studio/schemaTypes/objects/richText.ts) require a URL. Document these separately. Test unresolved targets in the eventual renderer. A selected reference alone cannot establish public availability.
- **Validation.** Gathering times have 24-hour examples but no format or ordering rule. The event end validator rejects earlier times while the Swedish message suggests a strictly later end. Decide whether equality is intentional before aligning copy and checks. Confirm the [card grid](../../../../studio/schemaTypes/blocks/cardGrid.ts) limit of one to six cards when designing its renderer.
- **Legacy content.** A structured footer hides legacy fields even if only partially populated. The [migration source](../../../../studio/migrations/footer-settings/index.ts) cannot establish dataset state. Check coverage separately before removing compatibility fields. A fixed settings entry alone does not demonstrate global uniqueness.

## Risks / Trade-offs

Source review is reproducible and leaves content untouched. It cannot prove runtime picker behavior or data quality. During Apply, distinguish source inspection, isolated validation and UI observations per scenario. If a check conflicts with a draft requirement, correct the baseline before Archive and raise any desired behavior change separately.
