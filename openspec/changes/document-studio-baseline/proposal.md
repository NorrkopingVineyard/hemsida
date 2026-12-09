# Proposal

## Why

The accepted website-foundation proposal calls for documenting the existing Studio before extending it. The application already supports content authoring, but no main OpenSpec specs describe that behavior, making future changes harder to compare with the current implementation.

## What Changes

- Record the existing Studio's page composition, settings/navigation/footer authoring, reusable links, and gathering/event authoring as a baseline specification.
- Distinguish implemented editing behavior from descriptive promises in field help text, old frontend examples, and Presentation route configuration.
- Add a concise baseline reference and limitations to the Studio README during Apply, with verification evidence recorded alongside the tasks.
- Verify the baseline against current source and local checks before archiving it into the main specs. This is the first specification of existing behavior, not a feature addition.
- Exclude application code changes, new schema fields, content writes or migrations, deployments, dependency upgrades, and frontend work. Localization, flexible event landing pages, contact forms, and working Visual Editing remain separate future changes.

## Capabilities

### New Capabilities

- `studio-content-authoring`: The existing editor-facing contract for composing pages, managing site settings, linking content, and editing recurring gatherings and one-off events. New to the specification inventory; already present in Studio code.

This capability owns Studio authoring behavior. The website-foundation proposal's future page-rendering, event-discovery, navigation, and Visual Editing capabilities will reference it without claiming those frontend behaviors exist now.

### Modified Capabilities

None. No main specs currently exist.

## Impact

Planning artifacts, Studio documentation, and eventually a main authoring specification through Archive. No public API, stored document shape, application behavior, production content, or external service changes. The accepted `establish-website-foundation` proposal remains the overall direction and is not archived by this change.
