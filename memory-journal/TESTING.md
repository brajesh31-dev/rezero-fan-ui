# Testing Memory Journal

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test memory-journal/tests/contract.test.cjs
TEST_ONLY=memory-journal node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. fill `#title` with `Sample note` → `#summary` text `0 NOTES`.
2. fill `#body` with `Invented paper note.` → `#summary` text `0 NOTES`.
3. click `#add` → `#summary` text `1 NOTES`.
4. named `Remove Sample note` → `#summary` text `0 NOTES`.

Native labelled fields and generated Remove title buttons; duplicate titles require row context, redraw may lose focus. Text count and disabled export separate.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
