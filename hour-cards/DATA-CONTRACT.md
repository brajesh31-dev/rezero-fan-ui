# State and data: Hour Cards

Eight invented hours 9–16, new activity trimmed nonempty and start/duration selected, end<=17; strict overlap rejects intersecting ranges, touching endpoints allowed. Add appends and Remove splices exact row; duplicates allowed if nonoverlap. Invalid status may persist after accepted change. No real booking/scheduling or services.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hours` | `HTMLDivElement` |  |
| `#entries` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State is ephemeral source closure/input/DOM. No real memories, identity, accounts, actual library records or calendar service. Shared helper presence not proof of wired export; only explicit Download does. Reload restores initial local state. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
