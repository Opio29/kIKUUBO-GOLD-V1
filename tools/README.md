# Tools — Layer 3: Execution Engines

This directory contains Layer 3 of the A.N.T. architecture.

Each file is an **atomic, deterministic Python script** — a single-purpose engine that:
- Does exactly ONE thing
- Has no side effects outside its defined scope
- Reads credentials from `../.env` (never hardcoded)
- Writes intermediate files to `../.tmp/`
- Is independently testable

## 🚫 EXECUTION HALT — No Scripts Allowed Yet

Scripts may only be created once:
1. Discovery Questions are answered
2. Data Schema is confirmed in `../gemini.md`
3. Blueprint in `../task_plan.md` is approved by the user

## Files (To be created during Phase 3 — Architect)
> None yet. Awaiting Blueprint approval.
