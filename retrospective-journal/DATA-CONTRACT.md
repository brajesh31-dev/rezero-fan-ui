# State and data: Retrospective Journal

Four immutable task IDs in local order. Move adjacent swaps, saves current order/active version in undo history, disables boundaries. Save trimmed nonempty synthetic snapshot creates monotonically numbered version with parent active and copied order; Restore copies selected version, records previous state. Undo restores order/active only, never removes saved branches. Branch select tracks active on draw; choosing alone does not restore. Existing invariant tests unchanged. Named runtime and CSS portrait WebP held source-only. No real people, scheduling or records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#history` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State is ephemeral source closure/input/DOM. No real memories, identity, accounts, actual library records or calendar service. Shared helper presence not proof of wired export; only explicit Download does. Reload restores initial local state. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
