# Borrowing Due: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Native date parsed UTC midnight and range duration added in fixed days. Blank date sets Choose date before updating span, previous span can stay stale. Valid date restores due and span. Fictional date arithmetic, no actual borrowing, reminder, calendar or personal record.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#date` | `HTMLInputElement` | type=date |
| `#duration` | `HTMLInputElement` | type=range, min=1, max=30 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#due` | `HTMLParagraphElement` |  |
| `#span` | `HTMLParagraphElement` |  |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](borrowing-due.js)
