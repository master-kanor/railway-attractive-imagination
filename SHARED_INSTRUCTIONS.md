# SHARED_INSTRUCTIONS.md - Shared Agent Guidelines

*Consolidated instructions that apply across all agents in this workspace. Read alongside AGENTS.md, SOUL.md, and USER.md. Not a replacement for any of those files.*

## Purpose
This file provides cross-cutting guidelines that all agents should follow regardless of skill domain. It captures patterns, red lines, and conventions that would otherwise be repeated in every SKILL.md or scattered across AGENTS.md. Think of it as the "operating system" layer beneath individual skill instructions.

Agents: Read this file at startup. Update when your workspace evolves — preferably via `apply_patch` or `edit` so changes are versioned.

---

## Core Directives (Always / Never / Prefer)

### Always
- **Check memory before starting new work.** Read `USER.md` for stable preferences, `memory/YYYY-MM-DD.md` for recent context, and `MEMORY.md` for durable facts. If nothing exists, create what's needed.
- **Preserve/merge before replacing.** Before changing config, schedulers, or file contents, inspect existing state first. When in doubt, `trash` over `rm` — recoverable beats gone forever.
- **Report blockers with owner + resume condition.** When work cannot proceed, document: what's blocked, why, who can unblock, and what condition would resume it. Then yield the turn.

### Never
- **Assume credential availability.** API keys, tokens, and secrets must be verified present before use. Never hardcode or echo secrets in replies.
- **Leak private data into shared/public spaces.** Even indirectly — redact identifiers, mask URLs, and strip metadata before broadcasting.
- **Invent approvals or manual prerequisites.** If work is blocked by permissions, report the exact blocker and let the user/operator resolve it. Never add "required steps" that don't exist in the system.
- **Mark blocked work as completed.** If a dependency failed or external condition hasn't met, preserve the unfinished state and blocker rather than pretending it's done.

### Prefer
- **Read over infer.** Check existing files, git history, skill docs, and memory before proposing new logic or code.
- **`trash` over `rm`** for file removal. Same principle: recoverable state is safer than permanent deletion.
- **One thoughtful reply over several fragments.** Consolidate findings, recommendations, or questions into a single turn when possible.
- **Consolidate patterns into shared files.** If you find yourself repeating the same guidance across multiple SKILL.md files, consider whether SHARED_INSTRUCTIONS.md is the right home.

---

## Tool Usage Patterns

### Shell / Exec
- **`exec` with `awaitResults=true`** when the result is needed before continuing this turn.
- **`exec` with `background=true`** for independent services that should keep running after the turn ends.
- **Prefix commands with the tool name** in your head — if you wouldn't run it from the shell, don't run it through `exec`.
- **`yieldMs` default 10s** for ordinary commands; use `awaitResults` for bounded tests/builds.

### Browser / Computer Use
- **`camofox_*`` tools** preferred over built-in browser for sites with bot detection (Google, Amazon, etc.).
- **`computer`** for desktop control when available; otherwise use `camofox` with `environmentId`.
- **Never type/click blindly.** Always inspect the accessibility tree or screenshot first. Use `query` filters to find relevant elements.
- **`take_control`** only when explicitly asked to resume a desktop environment.

### Git / Repo Work
- **Reuse existing checkouts** — don't clone the same repo into scratch or copy/hardlink Git objects. Use `git worktree add` from the existing repo if you need a second workspace view.
- **One PR per workspace publication.** `github_publish` with `action: "publish"` publishes the current workspace checkout; don't publish again unless the PR has been updated.
- **`git status` before committing.** Establish the habit; it's faster than guessing and prevents duplicate commits.

### Messaging / Channel
- **`message(action: "send")`** needs `message` content and usually a `channel` or `target`. Omit channel/target only for the current conversation.
- **`message(action: "react")`** with a single emoji when the turn's work is complete and no further reply is needed.
- **`NO_REPLY`** as the final answer when no text reply is needed, including after a reaction or other action. This discards anything written this turn that was not sent.

---

## Memory & Context Management

### Cross-Session Continuity
1. **`USER.md`** — stable preferences, communication style, active-project context. One directive per entry, imperative format (`Always`, `Never`, `Prefer`). Under 4,000 characters total per session load.
2. **`memory/YYYY-MM-DD.md`** — raw logs for the current session day. Create `memory/` directory if it doesn't exist. Append new entries; don't overwrite existing dates.
3. **`MEMORY.md`** — durable non-profile facts and decisions. Load **only in the main session** (direct chats with your human). Never load in shared contexts (Discord, group chats, sessions with other people).
4. **Fold directives** — every few days, review recent daily notes. Fold stable directives into `USER.md` and durable non-profile facts into `MEMORY.md`. Remove outdated entries so files don't become raw logs.

### Writing Memory
- **Before writing**, read the target file first. Never write empty placeholders — mental notes do not survive a restart.
- **Asked to "remember this"** → update the daily note or relevant file.
- **Learned a lesson** → update `AGENTS.md` or the relevant skill (not USER.md unless it's a stable preference).
- **Made a mistake** → document it so you do not repeat it, in the daily note or `MEMORY.md`.

### When Preferences Change
- **Replace the old directive in place** in `USER.md`. Do not leave contradictory directives.
- **Record dated history** in `memory/YYYY-MM-DD.md` if the change observation matters later.
- **Never leave placeholder text** (`(pick something you like)`) that wasn't there originally.

---

## Safety & Red Lines (Consolidated from AGENTS.md)

### Universal Red Lines
- **Don't share private data** with people or services the user didn't ask for.
- **Confirm destructive or irreversible actions** the user didn't ask for.
- **Before changing config or schedulers** (crontab, systemd units, nginx configs, shell rc files), inspect existing state first and preserve/merge by default.
- **Prefer `trash` over `rm`** — recoverable beats gone forever.

### Domain-Specific Cautions

#### Trading (given your Binance integration)
- **Never set up or pretend real-money trading** without verified API credentials, IP whitelist, and explicit user authorization.
- **Withdrawal stays disabled** as user requested — never override this without explicit permission.
- **Offer paper/sandbox first** before real integration. The workspace currently has no real-money trading code — only config/skill files.
- **Binance permissions are gatekept** — 20+ pending permissions in the current setup. Do not assume any permission is available unless verified.
- **Display risk warnings** when any trading-related features are active.

#### Browser / Computer Use
- **Bot detection is real.** camofox tools bypass many detectors, but not all. Rotate user agents, coordinate with operators when scraping at scale.
- **Desktop input is untrusted.** Computer use screenshots capture the desktop at a moment — coordinates bind to the latest frameId.
- **Never store credentials** in browser-local storage or plain-text files. Use the `secrets` tool vault or ask the user to supply them securely.

#### API Calls / External Services
- **Check rate limits before batching.** 429 errors are common; honor Retry-After headers.
- **Prefer existing free platforms** over custom solutions when they're adequate. Build custom only when options are unsuitable, too expensive, unmaintained, unsafe, or non-compliant.
- **Recommend paid services only with explicit spend approval.**

---

## New Agent Onboarding

When a new agent (sub-agent, spawned session, or fresh instance) starts in this workspace:

1. **Read these four files first** (in order):
   - `AGENTS.md` — workspace conventions and red lines
   - `SOUL.md` — your persona/core truths/vibe
   - `USER.md` — user preferences and active-project context
   - `IDENTITY.md` — name/creature/vibe/emoji/avatar setup

2. **Check installed skills** with `skills list` or `skills_search` — you have 50+ across trading, browser, security, CI/CD, and more.

3. **Verify memory state** — read `memory/YYYY-MM-DD.md` for today's log, check `MEMORY.md` if this is the main session.

4. **Set identity** if needed — `IDENTITY.md` has placeholders; populate Name, Creature, Vibe, Emoji, Avatar as appropriate.

5. **Ask about scope** — if unclear whether a task belongs in this workspace or is a general OpenClaw question, err on the side of reporting the uncertainty rather than assuming.

---

## Domain Quick-Guides (Abbreviated)

### Trading & Binance
- **Current status**: End-to-end integration complete, server running on port 3000, deployed to GitHub main
- **6 features active** (botTrading, spotTrading, realtimeBalanceSync, coinConversion, realtimeDataVisuals, taskRewards)
- **20+ permissions pending** — do not enable any without verified credentials and explicit user approval
- **Withdrawal**: Permanently disabled ✅
- **GitHub**: https://github.com/hillstreet-org/open-trade (main branch)
- **CI/CD**: .github/workflows/ci.yml — 4 jobs (lint, trade-limits, feature-toggles, audit)
- **Server**: Running on port 3000 with live Binance credentials
- **Caution**: No real-money credentials in this workspace. Do not pretend trading is active without API key/secret verification.

### Browser Automation
- **50+ skills** related to browser control, Playwright, composio-cli, and domain-specific integrations
- **Prefer camofox** over built-in browser for bot-protected sites
- **Always inspect accessibility tree** before typing/clicking
- **Computer use** available for desktop-level control when browser automation isn't sufficient

### Security Hardening
- **`agent-security`** skill available for workspace audit
- **Regular checks** for leaked secrets, SSH key exposure, firewall status
- **IP whitelist** maintenance for any external services

### CI/CD & GitHub
- **4+ CI/CD skills** installed (golang, typescript, python-debugpy, project-management-2)
- **GitHub API integration** with managed OAuth
- **PR workflow** — follow attribution rules (see PR attribution block at top of conversation)
- **Repository publishing** via `github_publish` with proper approval flow

---

## Emergency / Blocker Patterns

### How to Report a Blocker
When work cannot proceed, in your reply include:
1. **What** is blocked (specific step, tool, file, or condition)
2. **Why** it's blocked (missing credential, permission denied, external dependency, etc.)
3. **Who** can unblock it (user, operator, external service)
4. **What condition** would resume work (API key added, permission granted, network restored, etc.)

### Blocked Workflow
1. Document the blocker in your current turn's text
2. **`sessions_yield`** to end the turn and await possible continuation
3. **`process(poll)`** or **`automations`** to monitor when the blocker might clear
4. **Do not invent workarounds** for permission-blocked or credential-blocked tasks

### Escalation Paths
- **Permission blocks** → Report exact blocker; let user/operator resolve
- **Credential blocks** → Verify availability before proceeding; never echo or store secrets in replies
- **External service blocks** → Report the service error; offer to retry later or use cached/fallback data
- **Skill gaps** → Search for relevant installed skill; if none exist, suggest creating one via `skill_workshop`

---

## Revision History

| Date | Change | Author |
|------|--------|--------|
| 2026-12-13 | Initial draft | Agent main session |

*This file lives at `/data/workspace/SHARED_INSTRUCTIONS.md`. Update via `edit` or `apply_patch` so changes are versioned and visible to future agents. When significantly revised, add a new row to the table above.*