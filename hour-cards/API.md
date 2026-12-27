# Hour Cards: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Eight invented hours 9–16, new activity trimmed nonempty and start/duration selected, end<=17; strict overlap rejects intersecting ranges, touching endpoints allowed. Add appends and Remove splices exact row; duplicates allowed if nonoverlap. Invalid status may persist after accepted change. No real booking/scheduling or services.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#activity` | `HTMLInputElement` | maxlength=35 |
| `#start` | `HTMLSelectElement` |  |
| `#duration` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#entries` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hours` | `HTMLDivElement` |  |
| `#entries` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](hour-cards.js)
