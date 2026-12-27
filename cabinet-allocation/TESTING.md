# Testing Cabinet Allocation

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test cabinet-allocation/tests/contract.test.cjs
TEST_ONLY=cabinet-allocation node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. named `Drawer 1: Empty` → `#summary` text `1/6 USED`.
2. named `Drawer 2: Empty` → `#status` text `Scroll already stored`.
3. select `#scroll` with `Garden` → `#summary` text `1/6 USED`.
4. named `Drawer 2: Empty` → `#summary` text `2/6 USED`.
5. named `Drawer 1: Atlas` → `#summary` text `1/6 USED`.
6. click `#clear` → `#summary` text `0/6 USED`.

Generated Drawer buttons name index and current value, aria-pressed occupied; redraw no focus restore. Text count and status.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
