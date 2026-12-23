---
name: mcp
description: Use when adding or changing a page or feature of the site that someone might ask an AI about, or anything under src/app/api/mcp or src/lib/mcp.
---

# MCP server

The site's MCP server lets an AI (Bar's own Claude, or a recruiter's agent) ask
questions about the site's content.

## Where things live

- Route: `src/app/api/mcp/route.ts`, with `mcp-handler` v2 (`createMcpHandler`,
  `registerTool`). It only registers tools; no logic here.
- Tool logic: plain functions in `src/lib/mcp/`, tested in `src/__tests__/mcp/`.
- Data: `src/content/` only, the same files the page and the chatbot use.
- Read the current Vercel `mcp-handler` and MCP docs, and the Next.js docs in
  `node_modules/next/dist/docs/`, before writing code.

## Rules

- New site feature, new tool, in the same PR, when someone would ask an AI about it.
- One tool, one job. A clear snake_case name. The description says what it does
  and when to use it: the model reads it.
- Validate every input with zod, including lengths and counts. Errors say what
  to fix, e.g. "No projects use 'nextjs'. Try 'Next.js' or 'React'."
- Spelling: compare through `normalize()` and the alias list in
  `src/lib/mcp/match.ts`. No fuzzy matching.
- Read-only and public data only without sign-in. Anything that writes or reads
  a user's data needs Clerk auth first.
- Never return secrets, keys, environment variables or another user's data,
  and nothing that isn't already on the page.
- No AI calls or paid APIs inside a tool without a rate limit.

## Testing

- Test first: unit tests for the tool logic, with good input, bad input and errors.
- MCP Inspector: list the tools, call each one with good and bad input.
- Claude Code: `claude mcp add --transport http portfolio http://localhost:3000/api/mcp`,
  then `/mcp` to check it's connected, then ask a question only the site can answer.
- Production: Claude, Connectors, Add custom connector, with the production URL.
