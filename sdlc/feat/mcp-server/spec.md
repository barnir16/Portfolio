# Spec: Portfolio MCP server

Status: Approved (2026-12-23)

## Objective

Give the site a small, read-only MCP server at `/api/mcp`, so an AI (Bar's own
Claude while job hunting, or a recruiter's agent) can ask factual questions
about Bar's projects, skills and experience, with answers taken straight from
the site's content. It is also the class MCP exercise, built with the teacher's
mcp skill, so Bar learns the full MCP workflow before using it on bigger projects.

## Scope

In scope:

- `src/app/api/mcp/route.ts` using `mcp-handler` v2 (`registerTool`, zod v4), GET and POST
- Five read-only tools over the existing content files in `src/content/` (no new data source):
  1. `list_projects` - all projects, or only those using one technology
  2. `get_project` - one project in full, by title
  3. `match_skills` - a list of required skills checked against Bar's skills and projects
  4. `get_experience` - education and roles (the Journey section)
  5. `get_about` - name, title, bio, contact links and CV link
- Tool logic in plain functions (`src/lib/mcp/`), so it is unit-tested without a server
- A repo skill at `.claude/skills/mcp/SKILL.md` (the teacher's template, adapted to this repo's paths)
- Manual checks in MCP Inspector, Claude Code (local) and Claude (production)
- Optional last PR: one "Connect your AI" line on the site and in the README

Out of scope:

- Auth (Clerk) and any tool that writes or reads private data - later
- Sending email from the chatbot (no-reply address, Google/Microsoft sign-in) - later, separate feature
- Any tool that calls the AI chatbot or another paid API (each call would cost money)
- Anything not already public on the page (no phone, no address, no hidden notes)
- Rate limiting (not needed: every call reads static content and costs nothing)
- Public MCP registries, and MCP on PawfectPal or other projects - later

## Success criteria

1. Given a client connected to `/api/mcp`, when it lists tools, then exactly the five tools above appear, each with a description that says what it does and when to use it.
2. Given `list_projects` with no input, then it returns every project in site order with title, summary, tech and links.
3. Given `list_projects` with a technology Bar used (any casing or spacing, e.g. "nextjs" for "Next.js"), then it returns only the projects using it.
4. Given `list_projects` with a technology no project uses, then it returns an error that names the technologies that do exist, so the model can retry.
5. Given `get_project` with a known title (any casing), then it returns that project in full (summary, highlights, tech, links).
6. Given `get_project` with an unknown title, then it returns an error listing the valid titles.
7. Given `match_skills` with a list of skills, then each skill is reported as either matched (with the projects that use it, and the skill group it belongs to) or not found.
8. Given `match_skills` with an alias (e.g. "JS", "Postgres"), then it matches the full name ("JavaScript", "PostgreSQL").
9. Given `match_skills` with "React Native", then it is not counted as "React" (no fuzzy matching).
10. Given `match_skills` with a skill that is not found but is spelled close to one of Bar's skills, then the result suggests that skill.
11. Given `match_skills`, then the result contains facts only: no score, percentage or verdict.
12. Given invalid input to any tool (wrong type, empty list, over the limits below), then the tool returns an error that says what to fix, and never crashes.
13. Given `get_experience`, then it returns the Journey entries newest first, matching the page.
14. Given `get_about`, then it returns name, title, bio, email, GitHub, LinkedIn and the CV link, and nothing that is not on the page.
15. Given the site content changes (e.g. a new project), then the tools return the new content with no tool code changes.
16. Given MCP Inspector against the local server, then every tool can be listed and called with good and bad input.
17. Given Claude Code connected locally, when asked a question only the site can answer, then it answers from the tools. Given Claude connected to the production URL, the same works.

## Edge cases and decisions

| Case                                                  | Decision                                                                                          | Why                                                                     |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Spelling differences ("nextjs", "Next.js", "next js") | Ignore case, spaces, dots and dashes when comparing                                               | Recruiters and AIs write skills differently                             |
| Common short forms (JS, TS, Postgres, k8s)            | Small fixed alias list in code                                                                    | Predictable and testable; no guessing                                   |
| "React Native" vs "React"                             | No fuzzy matching: not a match                                                                    | A false "yes" claims experience Bar doesn't have                        |
| Skill not found                                       | Listed under "not found", with a close-spelling suggestion if one exists                          | Errors say what to fix, so the model can retry                          |
| Duplicate skills in one `match_skills` call           | Counted once                                                                                      | Cleaner result, no double reporting                                     |
| Empty skill list or empty strings                     | Validation error                                                                                  | Nothing meaningful to match                                             |
| Size limits                                           | `match_skills`: at most 30 skills, each at most 50 characters; text inputs at most 100 characters | Keeps responses small; anything longer is a mistake, not a job ad       |
| Match result wording                                  | Facts only (matched/not found, projects, group); no score or verdict                              | A tool claiming "great fit" would hurt credibility                      |
| Where skills come from                                | The Skills section plus each project's tech list                                                  | A skill used in a project counts even if it's not in a skill group      |
| Data source                                           | The existing `src/content/` files (not a new `lib/projects.ts`)                                   | One source of truth for the page, the chatbot and the MCP               |
| Output format                                         | JSON as text content                                                                              | Works in every MCP client, easy to read in Inspector                    |
| Auth                                                  | None; all tools are public and read-only                                                          | Teacher's rule: "public is fine" for read-only data already on the site |
| Cost                                                  | No AI calls and no paid APIs in tools                                                             | Every call is free, so no rate limit is needed                          |
| PR size                                               | One feature or fix per commit and PR, test first                                                  | Bar's workflow and the course's                                         |

## Open questions

- None blocking. To check during planning: whether `mcp-handler` needs any extra setting for browser-based clients (CORS), and how the route fits with `cacheComponents`.

## Decisions

- No ADR needed: no option here has a real trade-off beyond what the table records.
