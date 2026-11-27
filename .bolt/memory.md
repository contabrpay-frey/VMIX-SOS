# Project memory

## Product intent & audience

- vMix SOS — quick-reference troubleshooting guide for vMix live-streaming/production software users.
- Three main sections: emergency problems with solutions, quick manual of guides, pre-live checklist.
- Audience likely live-stream operators, technical directors, or production staff needing fast on-air problem resolution.
- Single-tenant, no authentication — no sign-in screen exists.

## Brand personality & voice

- Pragmatic, direct, urgency-aware given the "emergency" troubleshooting context.
- Content is instructional and step-by-step oriented.

## Visual design & UX direction

- App organized around three content sections; details not yet inferred beyond this structure.
- Checklist section previously relied on browser local storage for completion persistence.

## Decisions, constraints & rationale

- Supabase database chosen; four tables created: `problems`, `guides`, `checklist_items`, `checklist_state`.
- Existing hardcoded content (20 problems, 11 guides, 4 checklist items) was seeded into the database.
- RLS enabled on all tables with policies appropriate for single-tenant/no-auth; security advisor reports zero findings.
- `checklist_state` replaces browser local storage so progress persists across devices and sessions.
- App code still reads from hardcoded files; database not yet wired into the app layer.

## Open questions & assumptions

- Should the app be wired to read/write from the new Supabase tables (content migration from code to DB)?
- Exact table schemas and RLS policy specifics not captured; may need confirmation if referenced later.
- Whether any admin/editing interface for content management is planned.