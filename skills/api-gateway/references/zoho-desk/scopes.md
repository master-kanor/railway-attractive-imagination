# Zoho Desk scopes

The OAuth scopes Zoho Desk connections can ask for. Pass the ones the task needs with `--scopes` (repeatable or comma-separated) when creating the connection, or to `maton connection reauthorize` to change them later. *Always* scopes are added whatever you pass, *By default* ones are requested when you pass none, and *Optional* ones only when you pass them. Change them only when the user asks; see the Connections section of SKILL.md. Also at https://docs.maton.ai/zoho-desk#permissions.

```bash
maton connection create zoho-desk --scopes Desk.tickets.READ
```

| Scope | Requested |
| --- | --- |
| `Desk.tickets.READ` | By default |
| `Desk.tickets.CREATE` | By default |
| `Desk.tickets.UPDATE` | By default |
| `Desk.tickets.DELETE` | By default |
| `Desk.contacts.READ` | By default |
| `Desk.contacts.CREATE` | By default |
| `Desk.contacts.UPDATE` | By default |
| `Desk.contacts.DELETE` | By default |
| `Desk.tasks.READ` | By default |
| `Desk.tasks.CREATE` | By default |
| `Desk.tasks.UPDATE` | By default |
| `Desk.tasks.DELETE` | By default |
| `Desk.activities.READ` | By default |
| `Desk.activities.CREATE` | By default |
| `Desk.activities.UPDATE` | By default |
| `Desk.activities.DELETE` | By default |
| `Desk.products.READ` | By default |
| `Desk.products.CREATE` | By default |
| `Desk.products.UPDATE` | By default |
| `Desk.products.DELETE` | By default |
| `Desk.contracts.READ` | By default |
| `Desk.articles.READ` | By default |
| `Desk.articles.CREATE` | By default |
| `Desk.articles.UPDATE` | By default |
| `Desk.articles.DELETE` | By default |
| `Desk.search.READ` | By default |
| `Desk.basic.READ` | Always |
