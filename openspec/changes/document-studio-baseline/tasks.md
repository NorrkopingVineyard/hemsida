# Tasks

## 1. Document the verified editor workflows

- [ ] 1.1 Recheck the design inventory against the Apply base. Trace each scenario to registered schema fields, structure entries or validators and record the revision and evidence in the change.
- [ ] 1.2 Update the Studio README with the settings entry, page metadata, all eight section choices, ordering, required section fields and card limits.
- [ ] 1.3 Document navigation, submenu, reusable link and inline annotation targets separately. Explain how legacy menu and footer values affect editing and validation.
- [ ] 1.4 Document gathering defaults, custom schedules, time strings, event date boundaries and selected versus automatic lists. Label examples and filtering descriptions as intent.
- [ ] 1.5 Summarize R2–R8 gaps and follow-ups in the README, including the limits of Presentation mappings, localization and form support. Check each claim against the web routes and Studio configuration.

## 2. Verify the baseline without CMS writes

- [ ] 2.1 Exercise valid and invalid link targets, legacy field visibility, required fields, card counts, event reference uniqueness, schedule visibility and missing, equal, earlier and later end times using isolated fixtures or source checks. Record which checks ran.
- [ ] 2.2 Verify every acceptance scenario against the evidence, including section ordering and picker restrictions. Run Studio TypeScript checks, check documentation links and whitespace, confirm no application or schema changes, and run `pnpm spec:validate` at the root. Report passes, untested behavior and gaps in the Apply PR and link it on NV-2. Leave this task open while required checks or scenarios remain unresolved.
