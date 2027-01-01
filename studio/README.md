# Church website content studio

Use the [Studio menu](structure.ts) to edit pages, shared settings, recurring
gatherings and one-off events. The [web app](../web/src/routes) still displays
the SvelteKit welcome page. Publishing content in Studio does not yet update
that page.

Studio displays Swedish labels. The English section names below include
their schema identifiers, such as `eventsSection`, for reference.

## Build a page

Open the page list and select a page. Enter the required title and slug in
the content tab. In the search and sharing tab, you can add a summary,
search title, search description and sharing image.

The [page model](schemaTypes/page.ts) lets you add, remove and drag sections
into order. The section list is optional.

| Section | What to enter |
| --- | --- |
| Hero (`hero`) | A heading is required. Image, introduction and link are optional. |
| Text (`textSection`) | Enter a rich-text body. The heading is optional. |
| Image and text (`imageAndText`) | Supply a heading, image and image description. Choose left or right placement. |
| Cards (`cardGrid`) | Add one to six cards. Each needs a title. |
| FAQ (`faqList`) | Each item needs a question and a rich-text answer. |
| Selected events (`eventsSection`) | Choose at least one existing gathering or event. Mix both types and drag to reorder. Duplicate references fail validation. |
| Recurring gatherings (`recurringEventsSection`) | Edit the heading and introduction for a gathering list. |
| Upcoming events (`upcomingEventsSection`) | Edit the heading and introduction for an upcoming event list. |

All three [event sections](schemaTypes/blocks/eventSections.ts) offer a heading
and introduction on any page. Only the selected list stores references. Create
the records first. The other two lists rely on a future website query to choose
their entries.

## Edit shared content and links

Open site settings to edit the shared [siteSettings document](schemaTypes/siteSettings.ts).
Use the general tab for the site name, logo and logo description. In the main
menu tab, order the menu and one level of submenu items. In the footer tab, edit the
[footer](schemaTypes/objects/footerSettings.ts) introduction, ordered columns
and links, address, email, phone and copyright. Supply a valid email if used.
Instagram and Facebook require full HTTP or HTTPS URLs when present.

| Where | Link rules |
| --- | --- |
| Main menu and submenu | Enter a label and select an existing page. Legacy URL and new-tab values appear read-only when present. An old URL cannot satisfy the page requirement. |
| [Section, card and footer links](schemaTypes/objects/link.ts) | Enter a label and choose exactly one target, either an existing page or an external URL. The new-tab option appears only with a URL. |
| [Inline rich text](schemaTypes/objects/richText.ts) | Select text and supply a URL. Opening in a new tab is optional. |

Create pages before selecting them in these pickers. Legacy footer values
are read-only and visible only while the structured footer is absent. Even a
partially filled footer hides them. Check for older values before cleanup.

## Maintain gatherings and events

- A **[recurring gathering](schemaTypes/recurringEvent.ts)** requires a name,
  status (active or paused) and frequency. New records start active and weekly.
  Weekly, fortnightly and monthly schedules offer a weekday. The custom
  frequency (`other`) hides it. Use the schedule note for exceptions or custom timing. Start and
  end times are strings. The 24-hour examples are guidance with no format or
  ordering check. Add location, summary, image, image description and an
  information URL as needed.
- A **[one-off event](schemaTypes/oneOffEvent.ts)** requires a name, slug and
  start timestamp. The end may be absent, equal to the start or later. An
  earlier end fails, even though the Swedish error wording suggests equality
  would also fail. Add location, summary, image, image description, rich-text
  details and an optional registration URL.

## Website work still open

The [release requirements](../docs/project-specification.md#first-release-requirements)
describe planned visitor experiences.

- **R2–R3** need page routing, section renderers and shared navigation, identity
  and footer rendering. Decide how missing references and empty sections appear.
- **R4–R5** need event filtering, ordering, time zone rules and public rendering.
  One-off records still need composable landing pages and detail routes.
- **R6** needs a reusable contact section and submission handling, including
  validation, delivery, feedback and abuse prevention.
- **R7** has [Presentation locations](presentation.ts) and [preview configuration](sanity.config.ts).
  The website still needs preview endpoints, live draft updates, section
  reordering reflected in preview and click-to-edit. A gathering location
  mapping alone does not require a public detail page.
- **R8** needs independent Swedish and English publishing, a Swedish default,
  a language switch and decisions about localized routes, shared content and
  missing translations. Swedish Studio labels provide no translation workflow.

## Example Svelte site queries

These examples illustrate possible projections. The web app does not run them.
The first keeps section keys, resolves page references and illustrates one
filtering policy. It selects active gatherings and uses end time (or start if
absent) as the event cutoff. Automatic lists sort by gathering name or event
start. The second illustrates a field-by-field fallback for older footer data.

Fetch a page by its slug:

```groq
*[_type == "page" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  summary,
  "metaTitle": coalesce(seoTitle, title),
  "metaDescription": coalesce(seoDescription, summary),
  shareImage,
  sections[]{
    _key,
    _type,
    ...,
    _type == "hero" => {
      ...,
      link{label, url, openInNewTab, "pageSlug": page->slug.current}
    },
    _type == "imageAndText" => {
      ...,
      link{label, url, openInNewTab, "pageSlug": page->slug.current}
    },
    _type == "cardGrid" => {
      ...,
      cards[]{..., link{label, url, openInNewTab, "pageSlug": page->slug.current}}
    },
    _type == "eventsSection" => {
      "events": (events[]->)[
        (_type == "recurringEvent" && status == "active") ||
        (_type == "event" && dateTime(coalesce(endsAt, startsAt)) >= dateTime(now()))
      ]{
        _id, _type, name, location, summary, imageAlt, image{..., "url": asset->url},
        _type == "recurringEvent" => {
          frequency, dayOfWeek, startTime, endTime, scheduleNote, moreInfoUrl
        },
        _type == "event" => {startsAt, endsAt, registrationUrl}
      }
    },
    _type == "recurringEventsSection" => {
      "events": *[_type == "recurringEvent" && status == "active"] | order(name asc, _id asc){
        _id, _type, name, frequency, dayOfWeek, startTime, endTime, scheduleNote,
        location, summary, imageAlt, moreInfoUrl, image{..., "url": asset->url}
      }
    },
    _type == "upcomingEventsSection" => {
      "events": *[_type == "event" && dateTime(coalesce(endsAt, startsAt)) >= dateTime(now())]
        | order(startsAt asc, _id asc){
          _id, _type, name, startsAt, endsAt, location, summary, imageAlt,
          registrationUrl, image{..., "url": asset->url}
        }
    }
  }
}
```

Fetch global header and footer data:

```groq
*[_id == "siteSettings"][0]{
  siteName,
  navigation[]{
    _key,
    label,
    "pageSlug": page->slug.current,
    children[]{_key, label, "pageSlug": page->slug.current}
  },
  "footer": {
    "intro": coalesce(footer.intro, footerIntro),
    "columns": coalesce(footer.columns, footerColumns)[]{
      _key,
      heading,
      links[]{_key, label, url, openInNewTab, "pageSlug": page->slug.current}
    },
    "address": coalesce(footer.address, address),
    "email": coalesce(footer.email, email),
    "phone": coalesce(footer.phone, phone),
    "socialMedia": footer.socialMedia{instagram, facebook},
    "copyright": coalesce(footer.copyright, copyright)
  }
}
```

## Footer data migration

The [footer migration](migrations/footer-settings/index.ts) is a separate
maintenance operation. Its presence does not establish which records have been
migrated. Confirm the target dataset and review the dry run before making writes.

Preview the migration, then apply it to copy existing footer content into the nested object:

```sh
pnpm exec sanity migrations run footer-settings
pnpm exec sanity migrations run footer-settings --no-dry-run
```

The migration preserves existing nested values, legacy fields, and array keys. It can run repeatedly and includes drafts as well as published documents. Update the Svelte site's query and rendering to use the nested object before editors change footer values. The old fields are deprecated and read-only in Studio; remove them only after the frontend rollout and data cleanup are complete.

## Environment configuration

From `/studio`, copy the empty template to create your ignored local configuration,
then fill in the required values from the team's configuration:

```sh
cp .env.example .env.local
```

Alternatively, after signing in to Vercel, pull the configured Development values
from the `hemsida-web` project into this directory:

```sh
vercel env pull .env.local --project hemsida-web --scope norrkoeping-vineyard
```

The example deliberately leaves every field empty. Keep actual values in
`.env.local` or deployment environment settings; `.env.local` is ignored by Git.

| Variable | Required | Purpose |
| --- | --- | --- |
| `SANITY_STUDIO_PROJECT_ID` | Yes | Sanity project identifier. |
| `SANITY_STUDIO_DATASET` | Yes | Content dataset. |
| `SANITY_STUDIO_APP_ID` | For targeting the existing Sanity Studio deployment | Identifies the deployed Studio application. Optional for local authoring. |
| `SANITY_STUDIO_PREVIEW_ORIGIN` | No | Website origin used by Presentation; defaults to `http://127.0.0.1:5173`. |

Studio and the CLI share the project/dataset configuration in `environment.ts`.
Missing or blank required values produce a configuration error rather than
silently connecting to another project or dataset. Sanity loads `.env.local` for
development and CLI commands, and uses the configured values when building Studio.

For a deployed Studio, supply these variables in the environment that builds
`/studio`, with `SANITY_STUDIO_PREVIEW_ORIGIN=https://hemsida-web.vercel.app`
when targeting the current deployed website. Rebuild Studio after changing them.
The Vercel `hemsida-web` project builds only `/web`, so setting Studio variables
there does not configure a separately hosted Studio.

All `SANITY_STUDIO_*` values are public browser-bundle configuration. Do not put
API tokens, email-service keys, or other secrets in them. Keep local credentials
in ignored files or deployment environment settings. The frontend is still a
skeleton and does not yet consume Sanity environment variables or implement
authenticated previews.

## Local development

Use Node.js 24 and run the Studio at `http://127.0.0.1:3333`. Presentation is
configured to use the website origin above and `/preview/enable` and
`/preview/disable`; those frontend endpoints and Visual Editing remain future
implementation work.

```sh
pnpm install
pnpm dev
```

Change the environment values to target another project, dataset, or Studio
deployment. Configuration changes do not migrate any content.
