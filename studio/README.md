# Church website content studio

This Sanity Studio is the content source for the church website. Editors build pages from sections and update the site navigation and footer in one place.

## Content model

- **Pages** have a title, URL slug, search metadata, and an ordered section list. Editors can add a hero, text, image and text, cards, FAQs, recurring gatherings, or upcoming events.
- **Site settings** holds the main navigation and a nested `footer` object containing footer text, link columns, contact details, and copyright. General settings, navigation, and footer have separate tabs. It is a singleton in the Studio.
- **Recurring gatherings** are ongoing services and meetups, with a frequency, day, time, and location.
- **One-off events** are conferences and special events, with start and end dates, event details, and an optional registration link.

Main navigation and submenu links must point to a page on the website. Footer and content links can point to a page or an external URL. The Svelte site should resolve page references to their slugs and render each `sections[]` item based on `_type`. Keep `_key` in array projections so section keys are stable.

Legacy external navigation fields are retained as read-only fields for existing content. Replace any external menu entry with a page reference before publishing. The frontend must resolve navigation solely from `pageSlug` and ignore legacy `url` and `openInNewTab` values.

## Example Svelte site queries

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

## Events page sections

For a combined event section on the start page or another page, add **Utvalda evenemang** (`eventsSection`). Its reference list accepts both recurring gatherings and one-off events. Editors choose the cards, drag them into order, and customize the heading and introduction. Paused gatherings, past one-off events, and missing references are excluded automatically. Selecting a document does not copy its content; updates to that event are reflected wherever it is selected.

On the existing page with slug `events`, add **Återkommande samlingar** and **Kommande evenemang** to the section list. Both sections can also be used on other pages. Editors can change their headings, introductions, and placement; event content stays in the event documents.

Recurring sections load published gatherings with status `active`, sorted by name; paused gatherings are excluded. Upcoming sections load published one-off events whose end time has not passed, sorted by start time. When no end time is set, the event stops appearing at its start time. Set an end time to keep an event visible while it is ongoing.

The website renders both using a shared event card with an image (or a blank image area), schedule or date, location, summary, and optional information or registration link. One-off dates use Swedish formatting in the `Europe/Stockholm` timezone. Empty sections show a short message. CMS headings retain their stored casing; card titles are uppercased using CSS.

## Footer data migration

The footer uses a structured Sanity object, with normal editor fields rather than a raw JSON text input. Website consumers should read `settings.footer.intro`, `settings.footer.columns`, and the other footer fields using the query above. It falls back to legacy fields during rollout.

Under **Sidfot → Sociala medier**, editors can enter full Instagram and Facebook URLs. The website displays each configured platform as a clickable icon below the contact details; empty URLs do not display an icon.

Preview the migration, then apply it to copy existing footer content into the nested object:

```sh
pnpm exec sanity migrations run footer-settings
pnpm exec sanity migrations run footer-settings --no-dry-run
```

The migration preserves existing nested values, legacy fields, and array keys. It can run repeatedly and includes drafts as well as published documents. Update the Svelte site's query and rendering to use the nested object before editors change footer values. The old fields are deprecated and read-only in Studio; remove them only after the frontend rollout and data cleanup are complete.

## Local development

The **Visuell redigering** tool embeds the SvelteKit website at
`http://127.0.0.1:5173` and enables authenticated draft previews through
`/preview/enable`. Run both local servers and use `http://127.0.0.1:3333` for
the Studio. Document locations link pages and events to their website routes.
For a deployed preview, set `SANITY_STUDIO_PREVIEW_ORIGIN` to the website's
HTTPS origin before building the Studio and configure the website's private
Viewer token and public Studio URL as described in `../hemsida/README.md`.

```sh
pnpm install
pnpm dev
```

The Studio is configured for project `bk7trcx2`, dataset `production`. Change those values in `sanity.config.ts` and `sanity.cli.ts` if this should connect to another Sanity project or dataset.
