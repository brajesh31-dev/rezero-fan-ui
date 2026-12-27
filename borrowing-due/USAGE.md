# Use Borrowing Due

Open [source demo](index.html) from fresh state with harmless invented inputs.

1. fill `#date` with `` → `#due` text `Choose date`.
2. fill `#duration` with `7` → `#due` text `Choose date`.
3. fill `#date` with `2026-12-23` → `#due` text `2026-12-30`.

Native date parsed UTC midnight and range duration added in fixed days. Blank date sets Choose date before updating span, previous span can stay stale. Valid date restores due and span. Fictional date arithmetic, no actual borrowing, reminder, calendar or personal record.

No real book loans, schedules, personal memories, records or external actions. [Testing](TESTING.md)
