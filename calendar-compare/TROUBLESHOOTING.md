# Troubleshooting Calendar Compare

| Symptom | Review |
|---|---|
| Initial model missing | Check [markup](index.html), [script](calendar-compare.js) and load order. |
| Property assignment no effect | Dispatch actual wired native event rather than assignment only. |
| Model state unexpected | Native selected dates parsed UTC midnight; absolute day difference and earlier/apart, week quotient/remainder. Renders only distinct endpoint months in input order, not intervening months; same date selected marker both. Invalid blank clears days/weeks/month cards, no stale calendar. Fictional arithmetic, not actual scheduling/timezone. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration distinct from strict package. |

Report revision, browser, viewport, native actions and expected/observed text using only synthetic benign values. [Testing](TESTING.md)
