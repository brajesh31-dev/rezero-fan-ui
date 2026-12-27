# Testing Borrowing Due

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test borrowing-due/tests/contract.test.cjs
TEST_ONLY=borrowing-due node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. fill `#date` with `` → `#due` text `Choose date`.
2. fill `#duration` with `7` → `#due` text `Choose date`.
3. fill `#date` with `2026-12-23` → `#due` text `2026-12-30`.

Native date/range labels, text due validity separate from old span.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
