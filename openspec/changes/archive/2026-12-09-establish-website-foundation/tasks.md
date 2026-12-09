# Tasks

## 1. Deliver the master specification

- [x] 1.1 Write `docs/project-specification.md` with the agreed audience, repository baseline, numbered first-release requirements, acceptance examples, follow-up boundaries, and deferred decisions; compare its statements against the accepted proposal, user clarifications, and current Studio/frontend source.
- [x] 1.2 Link the master specification from the root README and explain its relationship to current OpenSpec capability specs; verify relative links resolve and do not imply planned features are implemented.

## 2. Final verification

- [x] 2.1 Verify coverage of every agreed decision and acceptance example, check local Markdown links and whitespace, run strict validation for this change and `pnpm spec:validate`, and record passed checks, unperformed checks, and any remaining gaps. Keep this task incomplete while required foundation checks remain unresolved; distinguish unrelated draft-change failures from foundation failures.

## Verification record

Verified on 2026-12-09:

- Compared R1-R9 and their acceptance examples with the accepted proposal and user clarifications: visitor focus, CMS page composition, shared content, gathering sections, flexible one-off event pages, contact forms, Visual Editing, bilingual independent publishing, and fresh URL structure are covered.
- Confirmed Studio schema registration, page and event models, shared settings, and Presentation configuration against source. Confirmed `/web` still contains the welcome page and the current schemas have no localization model. This is source inspection, not an audit of published CMS data.
- Checked that deferred registration, form delivery/fields, missing translations, URL conventions, SEO details, visual design, and hosting have not been silently decided.
- Verified README and master-specification local Markdown file targets resolve, all nine requirements have acceptance examples, and `git diff --check` passes.
- `pnpm exec openspec validate establish-website-foundation --strict --no-interactive`: passed, accepting the documentation-only `skip_specs` declaration.
- `pnpm spec:validate`: passed, 2 changes and 0 failures, including the separate unfinished Studio baseline draft. Structural validity does not mean that draft is ready to Apply.
- No application builds, browser acceptance tests, deployments, or live CMS writes were performed: application implementation and functional verification are outside this documentation-only change.
- No remaining gaps in the documentation deliverable. Planned website functionality remains unimplemented and must be specified and verified in follow-up changes.

## Workflow follow-up

- Commit, push, and open the Apply PR containing the master specification and verification evidence. Do not merge automatically.
- After the Apply PR merges, archive this completed documentation-only foundation without syncing specs on a new branch from updated `main`. Verify the master document remains discoverable and main capability specs remain unchanged, then commit, push, and open a separate Archive PR.
