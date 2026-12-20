# USER.md - User Model

Store stable user preferences and profile facts as directives that can guide future sessions.

Use one directive per entry:

```md
- Always prefer paper/sandbox over real-money trading without verified credentials.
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
```

- Begin each directive with an imperative such as `Always`, `Never`, or `Prefer`.
- Keep only current directives; no date or status metadata is required.
- When a preference changes, replace the old directive in place. If history matters, record it with its observation date in `memory/YYYY-MM-DD.md`, not here.
- Keep stable communication style, relationships, and active-project context here. Put durable non-profile facts and decisions in `MEMORY.md`.
- Save this file at the workspace root as `USER.md`. It loads every session with a separate 4,000-character budget. All text counts, including comments and history; the loader does not filter them.

## Directives

- Always prefer paper/sandbox over real-money trading without verified credentials.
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

## Related

- [Agent workspace](/concepts/agent-workspace)