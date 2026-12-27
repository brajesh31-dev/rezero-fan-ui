# Testing Calendar Compare

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test calendar-compare/tests/contract.test.cjs
TEST_ONLY=calendar-compare node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. fill `#end` with `2026-12-23` → `#days` text `0 days apart`.
2. fill `#end` with `2026-12-22` → `#days` text `1 days earlier`.
3. fill `#end` with `` → `#days` text `Choose dates`.

Labelled dates and numeric readouts; selected date marker not only cue. Calendar cards decorative, no clickable days.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
