# Testing Retrospective Journal

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test retrospective-journal/tests/contract.test.cjs
TEST_ONLY=retrospective-journal node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. click `#schedule .schedule-card:first-child button:last-of-type` → `#summary` text `V0 · 1 SAVED`.
2. fill `#name` with `Sample branch` → `#summary` text `V0 · 1 SAVED`.
3. click `#save` → `#summary` text `V1 · 2 SAVED`.
4. click `#undo` → `#summary` text `V0 · 2 SAVED`.
5. select `#branch` with `1` → `#summary` text `V0 · 2 SAVED`.
6. click `#restore` → `#summary` text `V1 · 2 SAVED`.
7. click `#undo` → `#summary` text `V0 · 2 SAVED`.

Generated movement buttons focus restores by identity; if moved to boundary chooses enabled opposite direction. Version select/text and active marker distinct; fixture uses positions and synthetic snapshot name.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
