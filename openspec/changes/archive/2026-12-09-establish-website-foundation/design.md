# Design

## Context

See proposal.md for the agreed first-release direction. The initial PR captured that direction but omitted the master specification the user expected. Studio schemas already exist, whereas `/web` is still the starter. The foundation must deliver a usable product specification without confusing future requirements with implemented behavior.

## Goals / Non-Goals

**Goals:** Deliver a single, discoverable project specification, preserve the agreed decisions, expose deferred choices, and close the documentation milestone after verification.

**Non-Goals:** Implement website capabilities, change schemas or CMS documents, settle deferred product decisions, or populate current capability specs with future behavior.

## Decisions

- Put the master specification in `docs/project-specification.md` and link it from the root README. An archived proposal alone is harder to discover and maintain as the current project direction.
- Separate the observed repository baseline from numbered first-release requirements. State explicitly that those requirements describe the target website, not a feature-completion report. Include concise acceptance examples to guide later detailed changes.
- Use `skip_specs: true` for this documentation-only foundation. No application behavior changes here, so inventing a capability delta would misrepresent the deliverable. Current capability specs remain reserved for verified behavior, while individual implementation changes elaborate and eventually sync their own deltas.
- Document unresolved decisions without selecting defaults. In particular, do not choose form fields/delivery, registration flow, localized URL conventions, missing-translation behavior, hosting, or a visual design.
- Keep the separate, uncommitted Studio baseline draft untouched. It is follow-up work and is not part of this foundation's completion or archive.

## Risks / Trade-offs

- Target requirements could be mistaken for shipped functionality: label the document's status and distinguish baseline from target requirements.
- The master document and detailed specs could drift: identify their separate purposes and require future changes to reconcile material changes in project direction.
- Existing source comments and README examples describe frontend features not implemented here: use schema/configuration inspection only to establish the authoring baseline, and do not claim end-to-end rendering or Visual Editing is working.

## Verification and completion

Compare every numbered requirement with the accepted proposal and subsequent user clarifications. Inspect current source to support baseline statements, check local Markdown links and whitespace, and validate this OpenSpec change strictly. Run the repository validation command and report any failure caused by the separate incomplete baseline draft without claiming it passed. No application tests or builds are needed for documentation-only changes. Archive this foundation without syncing specs only after its documentation tasks and final verification are complete; committing, pushing, merging, and deployment remain separate actions.
