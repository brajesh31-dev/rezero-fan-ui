# Spine Sort: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Four fixed decorative titles and mock heights. Sort title locale or ascending height; Reverse flips current sorted result independently. Both input/change behavior direct; original data unchanged. No actual books, inventory or measurement guidance.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sort` | `HTMLSelectElement` |  |
| `#reverse` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shelf` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](spine-sort.js)
