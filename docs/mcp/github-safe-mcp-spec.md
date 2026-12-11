# MCP Server Specification: `github-safe-pm`

| Attribute | Value |
| :--- | :--- |
| **Server ID** | `github-safe-pm` |
| **Owner / Maintainer** | Personal PMO / Repository Owner |
| **Transport Protocol** | Streamable HTTP (`https://api.githubcopilot.com/mcp/`) |
| **Enabled Toolsets** | `projects,issues,repos` (`X-MCP-Toolsets` header) |
| **Auth Mechanism** | VS Code Built-in GitHub OAuth (inherits user's exact RBAC permissions) |
| **Lockdown Mode** | Enabled (`X-MCP-Lockdown: true` — filters untrusted public repo authors) |

## 1. Registered Tool Inventory & Risk Classification

| Tool Name | Tier | Purpose | Guardrails |
| :--- | :--- | :--- | :--- |
| `projects_list` / `projects_get` | `SAFE_READ` | Inspect Project v2 boards, custom fields (`WSJF`, `ROAM Status`), and item states. | Read-only. |
| `list_issues` / `search_issues` | `SAFE_READ` | Query Epics, Features, Stories, and Risks by label or PI Milestone. | Read-only; scope queries with `repo:<owner>/<repo>`. |
| `issue_read` | `SAFE_READ` | Read issue body, labels, comments, and linked sub-issues. | Read-only. |
| `issue_write` | `GATED_WRITE` | Create or update Epics, Features, Stories, and Risks. | Requires `"APPROVE"`; must apply `type:*` label and PI Milestone. |
| `sub_issue_write` | `GATED_WRITE` | Link Features beneath Epics and Stories beneath Features. | Requires `"APPROVE"`; prevents orphaned backlog items. |
| `projects_write` | `GATED_WRITE` | Add issues to the Project v2 board and update `WSJF` or `ROAM Status` fields. | Requires `"APPROVE"`; append `[AI-MCP]` note via `add_issue_comment` on score changes. |

## 2. Emergency Read-Only Fallback
If running unattended analysis or sharing the workspace, append `/readonly` to the endpoint URL (`https://api.githubcopilot.com/mcp/readonly`) to strip all write tools at the transport level.