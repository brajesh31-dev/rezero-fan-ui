# Archive Diff: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Two native version selectors compare three fixed invented lists: added in later but absent earlier, removed vice versa, shared intersection in earlier order. Changes is sum added+removed, not count shared. Same version yields zero changes. No actual archive revisions, official records or travel.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#old` | `HTMLSelectElement` |  |
| `#new` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#diff` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](archive-diff.js)
