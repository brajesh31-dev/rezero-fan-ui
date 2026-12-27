# Use Calendar Compare

Open [source demo](index.html) from fresh state with harmless invented inputs.

1. fill `#end` with `2026-12-23` → `#days` text `0 days apart`.
2. fill `#end` with `2026-12-22` → `#days` text `1 days earlier`.
3. fill `#end` with `` → `#days` text `Choose dates`.

Native selected dates parsed UTC midnight; absolute day difference and earlier/apart, week quotient/remainder. Renders only distinct endpoint months in input order, not intervening months; same date selected marker both. Invalid blank clears days/weeks/month cards, no stale calendar. Fictional arithmetic, not actual scheduling/timezone.

No real book loans, schedules, personal memories, records or external actions. [Testing](TESTING.md)
