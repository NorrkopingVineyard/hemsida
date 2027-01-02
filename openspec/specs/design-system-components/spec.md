# design-system-components Specification

## Purpose

Give the website a consistent set of reusable visual components and let reviewers
inspect their appearance and behavior at desktop and mobile widths.

## Requirements

### Requirement: Component showcase

The root route SHALL present identifiable examples of individual design system components and their combinations using local sample content.

#### Scenario: Review the library independently of the CMS

- **WHEN** a reviewer opens `/` without Sanity configuration
- **THEN** the page shows labeled examples of typography, links, buttons and rounded images alongside the single-photo hero, lead text and image-and-text compositions
- **AND** each example can be inspected without visiting another page or connecting to Figma

### Requirement: Reusable visual styles

Components SHALL share the Vineyard palette, typography, spacing and corner treatments and render content supplied by their consumer.

#### Scenario: Compare examples with different content

- **WHEN** a reviewer compares standalone examples with the same elements inside compositions
- **THEN** headings and prominent lead text use Gabarito, body text and italic labels use Roboto, and the same visual roles retain consistent styling across examples
- **AND** changing one example's content leaves the other examples intact

### Requirement: Interactive elements

The library SHALL provide an arrow link and primary and light button treatments with accessible names, visible keyboard focus and working actions.

#### Scenario: Review variants and use a keyboard

- **WHEN** a reviewer tabs through the arrow link, blue primary button on cream and light button on olive
- **THEN** each focused control is visibly distinct and has a readable label
- **AND** keyboard activation follows the supplied link or performs the supplied action within the showcase

### Requirement: Single-photo hero

The hero SHALL overlay a readable heading and optional subtitle near the lower left of one rounded photograph and adapt its crop and typography to the available space.

#### Scenario: Compare reference widths

- **WHEN** the hero is viewed at 1512 px and 402 px viewport widths
- **THEN** the wide and tall crops respectively follow the selected Hem references with the heading over the photo at both widths
- **AND** the heading remains readable without clipping or horizontal scrolling

#### Scenario: Omit the subtitle

- **WHEN** only an image and heading are supplied
- **THEN** the hero shows the heading without an empty subtitle gap or placeholder

### Requirement: Text and image compositions

The library SHALL support a lead with optional body and arrow link, and an image-and-text section with a rounded photo, heading, body, optional question and action.

#### Scenario: Responsive composition

- **WHEN** the image-and-text example changes from the desktop to the mobile reference width
- **THEN** the image moves from beside the text to above it and the content remains in reading order
- **AND** longer text wraps without covering the action or overflowing the section

#### Scenario: Optional content is absent

- **WHEN** the lead has no body or link and the olive section has no question or action
- **THEN** both examples retain their supplied content without empty controls, stray arrows or gaps reserved for omitted content

### Requirement: Independent section backgrounds

Text and image-and-text sections SHALL each accept an optional background choice of cream, olive, brown or blue. The showcase SHALL let reviewers change each background independently using the keyboard or pointer.

#### Scenario: Preserve default appearances

- **WHEN** neither section receives a background choice
- **THEN** the text section uses cream with a blue lead and the image-and-text section uses olive with a light action

#### Scenario: Change one background

- **WHEN** a reviewer selects a different background for one section
- **THEN** its text and links remain readable, with light text on brown and dark body text on the other backgrounds
- **AND** any action uses the primary treatment on cream and the light treatment on colored backgrounds
- **AND** the other section, sample content and optional controls retain their state

### Requirement: Static card collections

The library SHALL provide reusable event, social image, text and icon cards
with a static responsive layout. The showcase SHALL demonstrate these using
local examples and independently selectable surface colors.

#### Scenario: Review the desktop collections

- **WHEN** a reviewer views the homepage demo at 1512 px
- **THEN** three event cards show images, optional labels, titles, times and places
- **AND** Follow us shows a heading, body, accessible social links and three portrait images
- **AND** eight always-visible values and two contact cards each use a two-column grid

#### Scenario: Review at mobile width

- **WHEN** the viewport narrows to 402 px
- **THEN** all four collections stack in one column in reading order with no hidden cards, scrolling controls or automatic movement

#### Scenario: Omit optional content

- **WHEN** event labels or the social images are omitted
- **THEN** the remaining content and links stay visible without empty placeholders

### Requirement: Frequently asked questions

The library SHALL expose a separate FAQ with supplied questions, answers and
an optional background choice.

#### Scenario: Read answers independently

- **WHEN** a visitor activates a question by pointer or keyboard
- **THEN** its answer toggles without changing any other answer or the static values
- **AND** each question has a visible keyboard focus indicator
