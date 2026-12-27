# State and data: Calendar Compare

Native selected dates parsed UTC midnight; absolute day difference and earlier/apart, week quotient/remainder. Renders only distinct endpoint months in input order, not intervening months; same date selected marker both. Invalid blank clears days/weeks/month cards, no stale calendar. Fictional arithmetic, not actual scheduling/timezone.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#days` | `HTMLParagraphElement` |  |
| `#weeks` | `HTMLParagraphElement` |  |
| `#months` | `HTMLDivElement` | aria-label=Date comparison calendars |

State is ephemeral source closure/input/DOM. No real memories, identity, accounts, actual library records or calendar service. Shared helper presence not proof of wired export; only explicit Download does. Reload restores initial local state. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
