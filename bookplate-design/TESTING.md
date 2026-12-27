# Testing Bookplate Design

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test bookplate-design/tests/contract.test.cjs
TEST_ONLY=bookplate-design node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. fill `#title` with `Sample archive` → `#label` text `Sample archive`.
2. select `#symbol` with `❀` → `#emblem` text `❀`.
3. select `#frame` with `dashed` → `#label` text `Sample archive`.
4. fill `#title` with `` → `#label` text ``.

Native title and selects; title/emblem read independently from CSS frame.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
