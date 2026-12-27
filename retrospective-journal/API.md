# Retrospective Journal: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Four immutable task IDs in local order. Move adjacent swaps, saves current order/active version in undo history, disables boundaries. Save trimmed nonempty synthetic snapshot creates monotonically numbered version with parent active and copied order; Restore copies selected version, records previous state. Undo restores order/active only, never removes saved branches. Branch select tracks active on draw; choosing alone does not restore. Existing invariant tests unchanged. Named runtime and CSS portrait WebP held source-only. No real people, scheduling or records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#save` | `HTMLButtonElement` |  |
| `#branch` | `HTMLSelectElement` |  |
| `#restore` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#history` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](retrospective-journal.js)
