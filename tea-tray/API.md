# Tea Tray: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Eight decorative cup slots empty. Click empty sets selected porcelain, occupied clears rather than replace; change type clear then fill. Duplicate patterns valid, Reset clears all. Summary number empty, not occupied. No real beverage preparation, serving, purchase or order.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pattern` | `HTMLSelectElement` |  |
| `#tray` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tray` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](tea-tray.js)
