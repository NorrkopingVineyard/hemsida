# Project guidance

This repository will contain a church website: Sanity CMS in `/studio` and a
SvelteKit frontend in `/web`. These names refer to repository directories.
Application scaffolding and deployment choices are future work.

## Spec-driven development

- Use the root `openspec/` project for both applications and their integration.
- Before implementing a feature, create or identify its OpenSpec change and agree
  its proposal, requirements, and implementation tasks with the user. An explicit
  request to apply an existing agreed change authorizes its implementation.
- Keep scope focused. Revise the change artifacts when requirements or material
  technical decisions change, and resolve material scope changes with the user.
- Track implementation progress in the change's `tasks.md`. Run appropriate checks
  and compare the result with its requirements before marking it complete.
- Archive completed changes through OpenSpec so main specs reflect what shipped.
  Do not record unimplemented features as current capabilities.
- Keep OpenSpec's generated skills unmodified. Put project-specific planning rules
  in `openspec/config.yaml` and shared working guidance in this file.

## Tooling

Use the pinned local CLI through `pnpm exec openspec` or `pnpm openspec`.
Use `pnpm spec:validate` to validate changes and specs. Development documentation
and artifacts are written in English. See `README.md` for setup and workflow.
