# Library Catalog: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Five fixed invented title/genre/era tuples. Query lowercase untrimmed matches title only; genre and era combine AND. All clears selected dimension only, query stays. Zero result valid, order original. No external book lookup, real loan or travel.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#query` | `HTMLInputElement` | type=search |
| `#genre` | `HTMLSelectElement` |  |
| `#era` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#catalog` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](library-catalog.js)
