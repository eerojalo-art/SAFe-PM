# SAFe PM Dashboard

A local React dashboard prototype for SAFe Project **#1011** (`eerojalo-art/SAFe-PM`).

## Current demo

The dashboard shows:

- PI-2026.Q4 health and delivery confidence
- Open and closed Feature counts
- A WSJF-ranked Feature backlog
- A searchable backlog by title, Epic, or owner
- Active ROAM risks and team capacity
- Responsive desktop and mobile layouts

The current data is seeded in the UI. It is not yet connected to live GitHub Issues or Project fields.

## Run locally

```bash
cd app
npm install
npm run dev
```

Open `http://localhost:5173/`.

Stop the server with `Ctrl+C`.

## Validation

```bash
cd app
npm run test
npm run lint
npm run build
```

## WSJF formula

```text
WSJF = (User-Business Value + Time Criticality + Risk Reduction / Opportunity Enablement) / Job Size
```

The implementation is in `src/wsjf.ts`, and Fibonacci-valued examples are covered in `src/wsjf.test.ts`.

## SAFe model

- Portfolio Epic: issue labeled `type:epic`
- Feature: issue labeled `type:feature`, linked beneath an Epic and assigned to a PI milestone
- User Story: issue labeled `type:story`, linked beneath a Feature
- ROAM Risk: issue labeled `type:risk` with an assignee, target PI, and ROAM status

Live GitHub operations should follow the guardrails in `../AGENTS.md` and `../docs/mcp/github-safe-mcp-spec.md`. Gated writes require explicit `APPROVE` before execution.
