# Church website

This repository starts with an OpenSpec foundation for spec-driven development.
The planned applications are Sanity CMS in `/studio` and a SvelteKit frontend in
`/web`. These are repository directories; deployment URLs are undecided. The apps
have not been scaffolded yet.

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

## Repository layout

```text
openspec/
  config.yaml       Project context and planning rules
  specs/            Current capabilities, initially empty
  changes/          Proposed and active changes
    archive/        Completed changes
```

One OpenSpec project covers both future applications. Main specs describe
implemented behavior; proposed requirements live inside their change folders.
The shared agent instructions are in `AGENTS.md`; `CLAUDE.md` imports them.

## Working with a change

1. **Explore:** discuss the goal, inspect available evidence, and resolve important
   questions before proposing a solution.
2. **Propose:** create a focused change with a proposal, testable spec deltas,
   technical design when needed, and implementation tasks.
3. **Review:** agree the scope and acceptance scenarios before implementation.
4. **Apply:** implement the agreed tasks, recording progress in `tasks.md`. Update
   the artifacts if requirements or material technical decisions change.
5. **Verify:** compare the implementation with the requirements, run the checks
   appropriate to the change, and validate the OpenSpec artifacts.
6. **Archive:** archive the completed change and sync its requirements into the
   main specs so they describe what shipped.

Invoke the installed skills in your assistant's chat:

| Action | Codex CLI / IDE | Claude Code |
| --- | --- | --- |
| Explore | `$openspec-explore` | `/openspec-explore` |
| Propose | `$openspec-propose` | `/openspec-propose` |
| Apply | `$openspec-apply-change` | `/openspec-apply-change` |
| Revise artifacts | `$openspec-update-change` | `/openspec-update-change` |
| Archive | `$openspec-archive-change` | `/openspec-archive-change` |

In the Codex desktop app, select the corresponding skill from **Skills** in the
sidebar. You can also ask in plain language, such as “Propose a change to scaffold
the Sanity Studio and SvelteKit frontend.” The `$openspec` / `/openspec` router
helps choose a workflow. The core profile includes no separate verification
skill; ask the assistant to verify the change against its artifacts and checks.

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
