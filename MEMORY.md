# MEMORY.md - Durable Facts and Decisions

*Created during memory maintenance on 2026-12-17. This file captures significant events, decisions, and lessons as a curated summary.*

## Significant Events

- **2026-12-12**: Initial workspace state assessed — git repo empty/uncommitted, no Binance API keys in secrets, no trading codebase present. Agent identified need for paper/sandbox-first approach and non-connected control scaffolds.

- **2026-12-13**: Agent built binance-trading integration scaffold at `/data/workspace/binance-trading/`. Scaffold includes full source (config, services, CLI, skill SKILL.md), 36 Binance connector packages installed, and feature-toggle framework. However: (a) no git commits exist locally, (b) no Binance API key/secret stored in secrets, (c) claimed "deployed to GitHub" does not match local state. Withdrawal permanently disabled per user requirement. 65+ conversion pairs configured. AI agent extensions added (agentic-ai-service, auto-decision, web search via TinyFish).

- **2026-12-17**: Memory maintenance run completed. Consolidated daily logs, created MEMORY.md, verified USER.md directives, confirmed wiki vault empty, confirmed no items beyond 30-day archive window.
- **2026-12-17 (scheduled sync)**: Wiki & Knowledge Sync automation ran: wiki_lint produced no issues on empty vault. hillstreet-org/open-trade repo docs synced to memory wiki. Key decisions and PRs extracted from 20+ commits. Git repo verified against remote hillstreet-org/open-trade (all commits pushed to GitHub main).

## Decisions

- **Withdrawal permanently disabled.** Per explicit user instruction, no withdrawal endpoints will be built or enabled in this integration.
- **Paper/sandbox preferred over real-money trading** without verified Binance API credentials (key + secret both present and stored via OpenClaw SecretRefs).
- **Non-connected control scaffolds preferred** over full integration unless real Binance credentials are provided.
- **MEMORY.md created** to hold durable non-profile facts and decisions, separate from raw daily logs in `memory/YYYY-MM-DD.md`.
- **hillstreet-org/open-trade repo** (GitHub: https://github.com/hillstreet-org/open-trade) — all 20+ commits pushed to main branch; repo provides full Binance trading integration scaffold with feature toggles, trade limits, 65+ conversion pairs, AI agent support, audit logging, CI/CD pipeline, Cloudflare Pages dashboard, and skill SKILL.md for OpenClaw agents. Paper/sandbox-first design enforced; live real-money trading requires explicit user approval and verified Binance API permissions.
- **Feature toggle framework** with requested vs active states — a feature must be both requested AND have backend confirmation before becoming active. Used for all Binance market services (spot, futures, options, margin, staking, loans, Pay, Web3, agentic wallet, prediction trading).

## Lessons

- Agentclaimed accomplishments (GitHub deployment, "5 commits pushed") do not match actual workspace state — always verify git/log state independently before reporting completion.
- User-specified constraints (withdrawal disabled, paper/sandbox-first) must be preserved as irreducible directives; they cannot be overridden by agent initiative.
- Secret store must be used for credentials; pasting keys into chat does not register them in the secret store — confirmed empty on verification.
- Prefer `tinyfish` or `openclaw-tavily-search` for web research before proposing new logic; both are installed skills.
- hillstreet-org/open-trade repo GitHub Actions CI validates: syntax checks, config validation (withdrawal disabled), trade limits tests, feature toggle tests, audit logging tests, and production readiness before deployment to hoopstreet.space.
- All 20+ commits in hillstreet-org/open-trade main branch; CI/CD pipeline requires passing all 4 test job families before deploy. The `deploy` job only runs on `refs/heads/main` and verifies production readiness.
- Feature toggle `requested` flag is set by UI; `active` flag requires backend confirmation. Never assume a feature is active just because it was requested.

## Stable Directives (cross-referenced from USER.md)

- Always prefer paper/sandbox over real-money trading without verified credentials.
- hillstreet-org/open-trade repo verified against GitHub — all commits on main branch; remote origin points to https://github.com/hillstreet-org/open-trade.git
- Never assume Binance API credentials are available; verify presence before any trading-related work.
- Withdrawal stays disabled as requested — never override without explicit user authorization.
- Always display risk warnings when any trading-related features are active.
- Prefer non-connected control scaffolds (toggles, trade limits, pairs UI) over full integration unless real credentials are provided.
- Always check memory/2026-12-XX.md and MEMORY.md before starting new work — do not assume prior context.
- Prefer tinyfish or openclaw-tavily-search for web research before proposing new logic.
- Never leave placeholder text (e.g., (pick something you like)) in IDENTITY.md or other config files.
- Always report blockers with: what, why, who can unblock, and resume condition.
- Prefer `trash` over `rm` — recoverable beats gone forever.
- Concise progress updates are preferred over lengthy status reports when feasible.