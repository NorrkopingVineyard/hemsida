# Proposal

## Why

[NV-2](https://linear.app/oskars-projects/issue/NV-2/audit-the-current-sanity-structure) asks which parts of [R2–R8](../../../../docs/project-specification.md#first-release-requirements) editors can use today. The foundation is archived, but field descriptions and example queries still make it easy to mistake planned website behavior for implemented features.

## What Changes

- Record the editor workflows already defined by Studio, including validation failures and the different rules for navigation, reusable links and rich text.
- Compare each release requirement with source evidence in the [design](design.md). Identify gaps and focused follow-ups without settling future product decisions.
- During a separate Apply, verify these scenarios and update the Studio README to distinguish current authoring from illustrative queries, preview mappings and future rendering.

## Capabilities

### New Capabilities

- `studio-content-authoring` documents existing page, shared settings, gathering and event editing behavior for the first time in OpenSpec.

### Modified Capabilities

None.

## Impact

[PR #3](https://github.com/NorrkopingVineyard/hemsida/pull/3) covers planning only. Apply is limited to documentation and verification. Archive can promote verified requirements into the main specs. No changes to schemas, dependencies, applications, CMS data, deployments or public routes are proposed.
