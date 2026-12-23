# Plan: Portfolio MCP server

Spec: [spec.md](spec.md)

## Approach

- **Route:** `src/app/api/mcp/route.ts` with `mcp-handler` v2 (`createMcpHandler`, `registerTool`), exported as GET and POST. New dependencies: `mcp-handler@^2`, `@modelcontextprotocol/server@^2`, `zod@^4` (zod becomes a direct dependency; today it only comes in through the `ai` package).
- **Logic apart from the route:** each tool's logic is a plain function in `src/lib/mcp/` (for example `listProjects(input)` returns data or an error message). The route only registers tools and turns results into MCP responses. Same pattern as the chat: `route.ts` stays thin, `src/lib/chat/handler.ts` holds the logic and is unit-tested.
- **One source of truth:** tools read the existing `src/content/` files, like the page and the chatbot. No new data files.
- **Shared matching:** one `normalize()` (case, spaces, dots, dashes) and one alias list in `src/lib/mcp/match.ts`, used by `list_projects`, `get_project` and `match_skills`, so every tool treats spelling the same way.
- **Tests:** unit tests for the `src/lib/mcp/` functions (Vitest, test first). Manual checks in MCP Inspector and Claude per the mcp skill. No tests for fixed content.
- **Delivery:** one commit and one PR per task, all from this branch. After each merge: `git switch main`, `git pull`, `git switch feat/mcp-server`, `git merge main`, then the next task. The SDLC gates are checked in full on the last PR.

## Tasks

### Task 1: Add the mcp skill (XS)

- Acceptance criteria: `.claude/skills/mcp/SKILL.md` exists with the teacher's rules, adapted to this repo's paths (`src/app/api/mcp/route.ts`, `src/lib/mcp/`, `src/content/`). Supports the spec's scope item for the skill.
- Test that proves it: none (a document). `pnpm check` passes (Prettier formats Markdown).
- Files: `.claude/skills/mcp/SKILL.md`
- PR: `docs: add mcp skill`

### Task 2: MCP route with list_projects (M)

- Acceptance criteria: spec #2, #3, #4, #12 (for this tool), #15; #1 and #16 for this tool.
- Test that proves it: `src/__tests__/mcp/projects.test.ts`: all projects in order; filter by tech with different spellings ("nextjs", "Next.js", "next js"); unknown tech returns an error naming the real technologies; invalid input rejected with a message. `src/__tests__/mcp/match.test.ts`: `normalize()` and aliases.
- Manual: MCP Inspector lists the tool and calls it with good and bad input; Claude Code connected locally answers "Which of Bar's projects use Python?" from the tool. Then run `/code-review` with the mcp skill (teacher's step 3).
- Files: `package.json`, `pnpm-lock.yaml`, `src/app/api/mcp/route.ts`, `src/lib/mcp/match.ts`, `src/lib/mcp/projects.ts`, tests
- PR: `feat: add MCP server with list_projects`

### Checkpoint A (after task 2)

- `pnpm check` and `pnpm build` pass; the class exercise works end to end locally (Inspector and Claude Code). Review with Bar before continuing.

### Task 3: get_project (S)

- Acceptance criteria: spec #5, #6, #12 (for this tool).
- Test that proves it: known title in any casing returns the full project; unknown title returns an error listing valid titles; empty or too-long input rejected.
- Files: `src/lib/mcp/projects.ts`, `src/app/api/mcp/route.ts`, tests
- PR: `feat: add get_project MCP tool`

### Task 4: match_skills (M)

- Acceptance criteria: spec #7, #8, #9, #10, #11, #12 (for this tool).
- Test that proves it: matched skills list their projects and skill group; aliases match ("JS", "Postgres"); "React Native" is not "React"; a close spelling gets a suggestion; duplicates counted once; empty list, more than 30 skills or a skill over 50 characters rejected; the result has no score or verdict.
- Files: `src/lib/mcp/skills.ts`, `src/lib/mcp/match.ts`, `src/app/api/mcp/route.ts`, tests
- PR: `feat: add match_skills MCP tool`

### Task 5: get_experience (XS)

- Acceptance criteria: spec #13.
- Test that proves it: one test that the tool returns the Journey entries in page order (the order is the logic; the content itself isn't tested).
- Files: `src/lib/mcp/profile.ts`, `src/app/api/mcp/route.ts`, test
- PR: `feat: add get_experience MCP tool`

### Task 6: get_about (XS)

- Acceptance criteria: spec #14.
- Test that proves it: returns name, title, bio, email, links and CV link, and no other fields (guards against leaking anything not on the page).
- Files: `src/lib/mcp/profile.ts`, `src/app/api/mcp/route.ts`, test
- PR: `feat: add get_about MCP tool`

### Checkpoint B (after task 6)

- All five tools listed and called in MCP Inspector with good and bad input (#1, #16). `pnpm check` and `pnpm build` pass.

### Task 7: Connect Claude to production (S)

- Acceptance criteria: spec #17 for production. After the merge deploys, Claude (Connectors, Add custom connector, `https://barmullernir.dev/api/mcp`) answers a question only the site can answer.
- Test that proves it: manual check, recorded in Test evidence.
- Optional, in the same PR only if Bar wants it: one "Connect your AI" line on the site and in the README.
- Files: none required; optional `src/content/contact.ts` and `README.md`
- PR: only if the optional line is added: `docs: add Connect your AI note`

## Risks

- **`mcp-handler` v2 with Next.js 16** (`cacheComponents`, Turbopack): the route might not build or might be pre-rendered. We'd notice in task 2's `pnpm build`; fix with the docs in `node_modules/next/dist/docs/` before going further.
- **Route-level testing:** calling the MCP route from Vitest may need a full MCP handshake. The plan relies on unit tests for logic and Inspector for the route, so this doesn't block anything.
- **CORS:** browser-based MCP clients may need CORS headers. Claude, Claude Code and Inspector (via its proxy) connect server-side, so it shouldn't matter; we'd notice if Inspector's direct mode fails.
- **Vercel deployment protection:** preview URLs can require a Vercel login, so connectors may fail on previews. Only the production URL is used for task 7.
- **Content drift:** a future skill or project named differently from its alias would silently not match. Covered by keeping aliases small and tested, and by the mcp skill's rule to add or update tools with new features.

## SDLC command coverage

- [x] /sdlc:spec: approved 2026-12-23 after 6 questions
- [x] /sdlc:plan: 7 tasks, 2 checkpoints, one PR per task
- [x] /sdlc:build: task 1 of 7 done
- [ ] /sdlc:test
- [ ] /sdlc:review
- [ ] /sdlc:code-simplify

## Test evidence

- 2026-12-23 20:45 · task 1 (docs, no test) · `npx prettier --check .claude/skills/mcp/SKILL.md` → All matched files use Prettier code style
