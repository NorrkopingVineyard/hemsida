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
- Every Apply invocation includes verification without a separate user request.
  Before reporting the change complete, compare the implementation against the
  agreed requirements and acceptance scenarios, run checks appropriate to the
  change, and run `pnpm spec:validate` from the repository root. Report what passed,
  what was not checked, and any remaining gaps. Keep the final verification task
  incomplete while required checks or acceptance criteria remain unresolved.
- Archive completed changes through OpenSpec so main specs reflect what shipped.
  Do not record unimplemented features as current capabilities.
- Keep OpenSpec's generated skills unmodified. Put project-specific planning rules
  in `openspec/config.yaml` and shared working guidance in this file.

## Collaboration

- Give each SDD step that produces file changes its own branch from the latest
  `main` and its own PR: Propose, Apply (including verification), and Archive.
  Captured Explore output also gets its own PR; conversation-only exploration
  needs none. Do not combine Apply and Archive in a single PR.
- Before handing work back, commit and push that step's changes and open its PR
  without waiting for a separate request. Do not leave completed work uncommitted.
  Preserve interrupted planning work in a draft PR, clearly identifying what is
  unfinished. If publication is blocked, report the reason and local state.
- Wait for a step's PR to merge before starting the next step from updated `main`.
  Merge each independently verifiable part individually. Do not stack PRs or use
  a shared feature integration branch; merge prerequisites first.
- The owning developer agrees the plan with their agent. Peer review is selective,
  not required for every change. Seek peer input for shared contracts, significant
  architectural decisions, risky migrations, or unresolved uncertainty, and
  coordinate overlapping work early. Verification remains required for every Apply.
- Developers may self-merge routine work after verification and required automated
  checks pass. This does not authorize an agent to merge without user instructions.

## Recommended MCPs and connectors

- Use Figma for referenced design context, Linear for issue context and ownership,
  and GitHub for PR discussions and CI results when relevant to the task. Use local
  Git for repository operations; it does not require an MCP server.
- Read linked issues and designs before planning affected behavior. Link the
  Linear issue, Figma reference, OpenSpec change, and PR where applicable. Keep
  agreed requirements and implementation tasks in OpenSpec rather than duplicating
  the full plan across services.
- Surface conflicts between issues, designs, and specs before implementing the
  affected behavior. Do not invent missing external context.
- Each developer configures and authenticates their own integrations. Check actual
  tool and resource access before claiming a service is connected or was consulted.
  If required context is unavailable, explain what is missing, continue independent
  work, and request access or specific information for dependent decisions.
- Connection does not authorize external writes. Create or update issues,
  comments, designs, or PRs only when the user's instructions cover that action.
- See the README for setup documentation. Keep credentials out of version control.

## Tooling

Use the pinned local CLI through `pnpm exec openspec` or `pnpm openspec`.
Use `pnpm spec:validate` to validate changes and specs. Development documentation
and artifacts are written in English. See `README.md` for setup and workflow.
