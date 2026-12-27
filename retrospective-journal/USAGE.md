# Use Retrospective Journal

Open [source demo](index.html) from fresh state with harmless invented inputs.

1. click `#schedule .schedule-card:first-child button:last-of-type` → `#summary` text `V0 · 1 SAVED`.
2. fill `#name` with `Sample branch` → `#summary` text `V0 · 1 SAVED`.
3. click `#save` → `#summary` text `V1 · 2 SAVED`.
4. click `#undo` → `#summary` text `V0 · 2 SAVED`.
5. select `#branch` with `1` → `#summary` text `V0 · 2 SAVED`.
6. click `#restore` → `#summary` text `V1 · 2 SAVED`.
7. click `#undo` → `#summary` text `V0 · 2 SAVED`.

Four immutable task IDs in local order. Move adjacent swaps, saves current order/active version in undo history, disables boundaries. Save trimmed nonempty synthetic snapshot creates monotonically numbered version with parent active and copied order; Restore copies selected version, records previous state. Undo restores order/active only, never removes saved branches. Branch select tracks active on draw; choosing alone does not restore. Existing invariant tests unchanged. Named runtime and CSS portrait WebP held source-only. No real people, scheduling or records.

No real book loans, schedules, personal memories, records or external actions. [Testing](TESTING.md)
