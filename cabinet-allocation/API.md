# Cabinet Allocation: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Six empty mock drawers. Click empty stores selected scroll only if not elsewhere; duplicate rejected. Click occupied clears regardless selection. Clear resets all. Summary nonempty count; old rejection status may persist after valid redraw. No actual access/storage or archive.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#scroll` | `HTMLSelectElement` |  |
| `#cabinet` | `HTMLDivElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#cabinet` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](cabinet-allocation.js)
