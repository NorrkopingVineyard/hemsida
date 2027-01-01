# Church website

This repository contains a Sanity CMS in `/studio` and a SvelteKit frontend
skeleton in `/web`. These are repository directories; deployment URLs are
undecided. We use OpenSpec for spec-driven development across both applications.

## Project specification

Start with the [master project specification](docs/project-specification.md) for
the agreed audience, existing baseline, first-release requirements, and deferred
decisions. It describes the intended website, not a list of shipped features.
Detailed OpenSpec changes refine individual capabilities; `openspec/specs/`
records verified current behavior as implementation changes are completed.

## Setup

Use Node.js 22.20.0 or newer and pnpm 10.28.0, then run:

```sh
pnpm install --frozen-lockfile
pnpm exec openspec --version
```

OpenSpec is pinned to 2.3.0 in the root package and lockfile. No global OpenSpec
installation is needed. Its generated skills are committed in `.agents/skills/`
for Codex, with relative links in `.claude/skills/` for Claude Code. Restart your
assistant after checkout if the skills are not discovered.

Before running Studio, create `studio/.env.local` from
[`studio/.env.example`](studio/.env.example). See the
[Studio environment configuration](studio/README.md#environment-configuration)
for the required project/dataset values and deployment settings.

## Recommended MCPs and connectors

Our recommended integrations are **Figma, Linear, and GitHub**. Each developer
sets up and authenticates the integrations in their own assistant client. This
agreement documents what to use; it does not install servers or grant access.
Use the integrations relevant to the task, rather than calling every service
for every change.

| Integration | Purpose | When to use it |
| --- | --- | --- |
| Figma | Design references, components, and visual intent | Read linked designs during Explore/Propose, use them during Apply, and compare the implemented UI during verification. |
| Linear | Priorities, ownership, and issue context | Read the linked issue before planning; link the issue, OpenSpec change, and PR so the work is traceable. |
| GitHub | Remote code collaboration | Read PR discussions and CI results, and manage PRs when requested. Use local Git for branches, commits, and pushes; local Git does not require an MCP server. |

Keep responsibilities clear: Linear tracks the work, OpenSpec records the agreed
behavior and implementation plan, Figma supplies design references, and GitHub
holds the code and integration history. Link these sources rather than copying
the full plan into each service. Surface conflicts between an issue, design,
and spec before implementing the affected behavior.

**Developer setup checklist**

- Configure the recommended integrations using the official
  [Figma MCP guide](https://developers.figma.com/docs/figma-mcp-server/),
  [Linear MCP guide](https://linear.app/docs/mcp), and
  [GitHub MCP guide](https://github.com/github/github-mcp-server), or use an
  equivalent connector available in your assistant.
- Follow your client's setup instructions:
  [Codex MCP configuration](https://developers.openai.com/codex/mcp/) or
  [Claude Code MCP configuration](https://code.claude.com/docs/en/mcp).
  Configuration is client-specific; configuring one client does not configure
  the other.
- Authenticate with your own account and confirm access to the intended Figma
  files, Linear team/project, and `NorrkopingVineyard/hemsida` repository.
  Keep tokens and credentials out of version control.
- Confirm the integrations work in the assistant session by asking it to read a
  known design, issue, and repository or PR. A configured server alone does not
  prove that authentication and resource access work.
- Include relevant issue and design links when starting a change. If a necessary
  integration is unavailable, the agent should explain the missing context,
  continue independent work, and request access or the specific information
  needed before proceeding with dependent decisions.

Connecting a service does not authorize edits to it. Agents may consult relevant
sources for the task; creating or updating issues, comments, designs, or PRs
requires instructions covering that action. Verification remains required even
when integrations are unavailable.

## Repository layout

```text
studio/             Sanity Studio and content schemas
web/                SvelteKit frontend
openspec/
  config.yaml       Project context and planning rules
  specs/            Current capabilities, initially empty
  changes/          Proposed and active changes
    archive/        Completed changes
```

One OpenSpec project covers both applications. Main specs describe
implemented behavior; proposed requirements live inside their change folders.
The shared agent instructions are in `AGENTS.md`; `CLAUDE.md` imports them.

## Working with a change

Use four phases: **Explore → Propose → Apply → Archive**. Review the plan before
Apply and the implementation during Apply; involve the other developer when
needed. Verification is required in Apply before Archive. These activities do
not require separate skill invocations.

1. **Explore:** discuss the goal, inspect the existing code, challenge assumptions,
   and resolve important questions. This serves the same purpose as “grill” in
   other workflows. Exploration does not implement code or save decisions unless
   requested. Skip it when the change is already clear.
2. **Propose:** create a focused change under `openspec/changes/<name>/` with a
   proposal, testable requirements, a technical design when needed, and tasks.
   Review and agree the scope and acceptance scenarios before asking to apply it.
   Propose stops at the plan; it does not start implementation.
3. **Apply:** implement the agreed tasks and track progress in `tasks.md`, ending
   with an explicit verification task. If requirements or material decisions
   change, revise the artifacts and agree material scope changes before continuing.
   Apply always includes the verification step described below, without a separate
   user request.
4. **Archive:** after verification, sync the implemented requirements into the
   main specs and move the completed change into `openspec/changes/archive/`.
   Archive preserves the planning history; it does not commit, merge, or deploy.

**Required final step of Apply: verification**

Before reporting the change complete, the assistant must:

- Compare the implementation against the agreed requirements and acceptance
  scenarios, including relevant failure cases.
- Run checks appropriate to the change, such as type checks, builds, tests, or
  browser inspection, and run `pnpm spec:validate` from the repository root.
- Report what passed, what was not checked, and any remaining gaps. Keep the final
  verification task incomplete while required checks or acceptance criteria remain
  unresolved.

Verification depth follows the change's scope and risk. It is part of Apply,
not an additional phase or skill you need to invoke.

Invoke the installed skills in your assistant's chat:

| Action | Codex CLI / IDE | Claude Code |
| --- | --- | --- |
| Explore | `$openspec-explore` | `/openspec-explore` |
| Propose | `$openspec-propose` | `/openspec-propose` |
| Apply | `$openspec-apply-change` | `/openspec-apply-change` |
| Archive | `$openspec-archive-change` | `/openspec-archive-change` |

In the Codex desktop app, select the corresponding skill from **Skills** in the
sidebar. Plain-language requests also work. For example:

```text
Explore how the homepage should load content from Sanity. Grill me on any gaps.
Propose the change we discussed.
Apply <change-name> and verify it against the requirements.
Archive <change-name> and sync its specs.
```

The `$openspec` / `/openspec` router helps when you are unsure what to do next.
Use `openspec-update-change` when an existing plan needs revision; it is a
supporting skill, not another required phase. A separate sync skill is available,
but normally syncing happens during Archive. The installed core profile has no
dedicated verification skill; the project guidance makes verification a required
part of every Apply invocation.

The initial SvelteKit scaffold was exempt from SDD. Future frontend work follows
this workflow, as recorded in `web/AGENTS.md`.

## Branches and pull requests

Use **a separate branch and PR for each SDD step that changes files**:

| Step | PR contents | Before the next step |
| --- | --- | --- |
| Explore | Captured discovery, if requested; conversation-only exploration needs no PR | Merge any captured work needed by Propose. |
| Propose | Proposal, requirement deltas, design when needed, and implementation/verification tasks | Agree the plan and merge the proposal PR. |
| Apply | Implementation, documentation, completed tasks, and verification evidence | Verify the result and merge the Apply PR. |
| Archive | Sync implemented requirements to current specs and move the completed change into the archive | Merge the Archive PR to close the change. |

Start each step's branch from the latest `main` after its prerequisite PR has
merged. Do not reuse the previous PR or combine Apply and Archive. The active
change folder and task progress remain available on `main` between steps.

The agent must commit, push, and open the step's PR before handing work back,
without waiting for a separate commit/PR request. It must not leave completed work
uncommitted. Preserve interrupted planning in a draft PR with an explicit account
of what is unfinished. If publication is blocked, explain the blocker and the local
state. Opening a PR does not authorize the agent to merge it.

The owning developer reviews the plan with their agent and the implementation
during Apply, seeking peer input when needed. Commit throughout the work rather
than waiting until Archive. Changes in scope during a step must remain explicit
in its artifacts and PR description.

We do not use stacked PRs or a shared feature integration branch. Split larger
work into small, independently verifiable parts and merge each part individually
into `main`. If a part depends on unfinished work, merge the prerequisite first;
do not base its implementation branch on an unmerged PR.

Developers own their changes and may self-merge routine work within agreed
patterns after verification and required automated checks pass. Peer approval
is selective: seek it for shared contracts, significant architectural decisions,
risky migrations, or unresolved uncertainty. Coordinate overlapping work before
both developers start implementing. Verification is required regardless of
whether peer review is needed.

Plan approval agrees what to build; implementation review assesses the result.
Neither automatically requires approval from the other developer. OpenSpec does
not automatically create branches, commits, or PRs. Deployment is a separate step
after merging.

## Checking progress

Terminal commands are separate from assistant skill invocations:

```sh
pnpm openspec list
pnpm openspec list --specs
pnpm spec:validate
```

Validation initially has no specs or changes to inspect; this is expected.
Validation checks artifact structure, while behavioral verification checks that
the implementation meets the requirements.

## Maintaining the setup

Keep project-specific instructions in `openspec/config.yaml` and `AGENTS.md`;
leave generated skills unchanged. To deliberately upgrade OpenSpec, update its
exact dependency version and lockfile, then refresh and review the generated files:

```sh
pnpm add -D -E @fission-ai/openspec@<version>
pnpm exec openspec update
```

To regenerate the configured integrations with the core workflow set:

```sh
pnpm exec openspec init --scope project --tools codex,claude --profile core
```

See the [OpenSpec documentation](https://openspec.dev/docs/setup) for the workflow
and CLI reference.
