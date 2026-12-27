# Calendar Compare: native DOM surface

Existing selectors, native event handlers and observed output define source contract, not runtime class or SDK.

Native selected dates parsed UTC midnight; absolute day difference and earlier/apart, week quotient/remainder. Renders only distinct endpoint months in input order, not intervening months; same date selected marker both. Invalid blank clears days/weeks/month cards, no stale calendar. Fictional arithmetic, not actual scheduling/timezone.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#start` | `HTMLInputElement` | type=date |
| `#end` | `HTMLInputElement` | type=date |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#days` | `HTMLParagraphElement` |  |
| `#weeks` | `HTMLParagraphElement` |  |
| `#months` | `HTMLDivElement` | aria-label=Date comparison calendars |

Generated children may redraw; query after action rather than caching references. Setting property alone does not dispatch native handler. Use unique compatible markup in independent documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](calendar-compare.js)
