# Bookplate Design: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Native title mirrored literal text, symbol select sets emblem text, frame select inline borderStyle only. No automatic validation, empty allowed. Decorative bookplate, not credential/seal or actual official mark; no export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=45 |
| `#symbol` | `HTMLSelectElement` |  |
| `#frame` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#label` | `HTMLElement` |  |
| `#emblem` | `HTMLSpanElement` |  |
| `#plate` | `HTMLDivElement` |  |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](bookplate-design.js)
