# studio-content-authoring Specification

## Purpose

Describe the existing Studio behavior editors use to compose pages, manage shared site content, and maintain gatherings and events. Public rendering and future features are outside this baseline.

## Requirements

### Requirement: Access content authoring areas

The Studio SHALL provide separate authoring entries for pages, recurring gatherings, and one-off events, and a dedicated site-settings entry opening the shared settings document.

#### Scenario: Open shared settings
- **WHEN** an editor opens the site-settings entry
- **THEN** the Studio opens the document identified as `siteSettings`

#### Scenario: Browse content by kind
- **WHEN** an editor selects pages, recurring gatherings, or one-off events
- **THEN** the Studio provides the corresponding document list

### Requirement: Edit page identity and metadata

The Studio SHALL allow editors to set a page title and slug, and optional summary, search title, search description, and sharing image. Title and slug SHALL be required by Studio validation.

#### Scenario: Edit page metadata
- **WHEN** an editor edits a page
- **THEN** content and search/sharing metadata are available in their respective groups

#### Scenario: Missing page identity
- **WHEN** a page has no title or no slug
- **THEN** Studio validation reports the missing required value

### Requirement: Compose pages from ordered sections

The Studio SHALL let editors add, remove, and reorder hero, text, image-and-text, card-grid, FAQ, selected-event, recurring-gathering, and upcoming-event sections on a page.

#### Scenario: Compose and reorder a page
- **WHEN** an editor adds available section types and changes their order
- **THEN** the page's section list records the chosen sections in that order

#### Scenario: Check section content
- **WHEN** a hero lacks a heading, a text section lacks a body, an image-and-text section lacks a heading, image or image description, or an FAQ item lacks a question or answer
- **THEN** Studio validation identifies the missing required fields

#### Scenario: Check card limits
- **WHEN** a card grid has no cards, more than six cards, or a card without a title
- **THEN** Studio validation reports the corresponding count or title error

### Requirement: Author page-based navigation

The Studio SHALL allow editors to order main navigation items and one level of submenu items. Each item SHALL require a label and a reference to an existing page. Legacy external-URL and new-tab fields SHALL remain read-only when present.

#### Scenario: Configure a submenu
- **WHEN** an editor edits a navigation item
- **THEN** the editor can set its label, select a page, and arrange submenu items with their own labels and page references

#### Scenario: Navigation target missing
- **WHEN** a navigation or submenu item has no page reference or no label
- **THEN** Studio validation reports the missing required value

### Requirement: Edit shared identity and footer

The Studio SHALL expose site name and logo settings and a structured footer with introduction, ordered link columns, address, email, phone, Instagram/Facebook URLs, and copyright. Footer email and social URLs SHALL be validated when supplied.

#### Scenario: Edit footer content
- **WHEN** an editor opens the footer group in site settings
- **THEN** the editor can edit the structured footer fields and arrange its link columns and links

#### Scenario: Invalid footer contact value
- **WHEN** a supplied footer email is invalid or a social URL uses a scheme other than HTTP or HTTPS
- **THEN** Studio validation reports an error for that value

#### Scenario: Inspect legacy footer values
- **WHEN** legacy footer fields have values and the structured footer is absent
- **THEN** those fields are visible as read-only and become hidden when the structured footer is present

### Requirement: Choose one reusable link target

A reusable content or footer link SHALL require a label and exactly one target, either an existing page or an external URL. The external new-tab option SHALL be shown when an external URL is supplied. With no external URL the option SHALL be hidden.

#### Scenario: Select a link target
- **WHEN** an editor supplies a label and either a page reference or an external URL
- **THEN** the reusable link satisfies its required-label and exclusive-target validation

#### Scenario: Ambiguous or absent link target
- **WHEN** a reusable link object contains both target choices or neither
- **THEN** Studio validation reports that exactly one target must be selected

### Requirement: Edit inline rich-text links

The Studio SHALL provide a required URL and an optional new-tab choice for an inline rich-text link.

#### Scenario: Inline link without a URL
- **WHEN** an editor adds a link annotation to rich text and leaves its URL empty
- **THEN** Studio validation flags the missing URL without requesting a label or page reference

### Requirement: Maintain recurring gatherings

The Studio SHALL let editors maintain a gathering's name, active/paused status, frequency, weekday, time strings, schedule note, location, summary, image, image description, and information URL. Name, status, and frequency SHALL be required. New gatherings SHALL default to active and weekly.

#### Scenario: Create a recurring gathering
- **WHEN** an editor creates a recurring gathering
- **THEN** status initially shows active, frequency initially shows weekly, and the editor can choose weekly, fortnightly, monthly, or other frequency

#### Scenario: Use a custom schedule
- **WHEN** an editor selects the other frequency
- **THEN** the weekday field is hidden and the schedule-note field remains available

#### Scenario: Missing gathering identity
- **WHEN** a gathering has no name, status, or frequency
- **THEN** Studio validation reports the missing required value

### Requirement: Maintain one-off events

The Studio SHALL let editors maintain an event's name, slug, summary, start/end timestamps, location, image, image description, rich-text description, and registration URL. Name, slug, and start timestamp SHALL be required. End timestamp SHALL be optional and SHALL NOT precede the start timestamp.

#### Scenario: Record event information
- **WHEN** an editor edits a one-off event
- **THEN** the editor can enter structured event details, a rich-text description, and an external registration URL

#### Scenario: Missing required event details
- **WHEN** an event has no name, slug, or start timestamp
- **THEN** Studio validation reports the missing required value

#### Scenario: End precedes start
- **WHEN** an event's end timestamp is earlier than its start timestamp
- **THEN** Studio validation reports an end-time error

#### Scenario: Optional or equal end timestamp
- **WHEN** an otherwise valid event has no end timestamp or its end equals its start
- **THEN** the end-time validation reports no ordering error

### Requirement: Configure event sections

The Studio SHALL offer a selected-event section accepting an ordered list of references to recurring gatherings and one-off events, with at least one entry and no duplicate references. Recurring-gathering and upcoming-event sections SHALL expose editable headings and introductions.

#### Scenario: Curate mixed event references
- **WHEN** an editor configures a selected-event section
- **THEN** the editor can choose existing gatherings and one-off events, arrange their order, and edit the heading and introduction

#### Scenario: Invalid selected-event list
- **WHEN** a selected-event section has no references or repeats the same reference
- **THEN** Studio validation reports the missing, minimum-length, or uniqueness error as applicable

#### Scenario: Configure automatic-list section content
- **WHEN** an editor adds a recurring-gathering or upcoming-event section
- **THEN** the editor can customize its heading and introduction
