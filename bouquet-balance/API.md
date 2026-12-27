# Bouquet Balance: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Three native ranges 0–8 produce decorative repeated flower glyphs by category and sum total. Summary preserves category counts in source order. Zero yields no glyphs but valid zero text. No botanical identification, horticulture, production or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=8 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=8 |
| `#c` | `HTMLInputElement` | type=range, min=0, max=8 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#bouquet` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](bouquet-balance.js)
