# Testing Tea Tray

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test tea-tray/tests/contract.test.cjs
TEST_ONLY=tea-tray node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. named `Cup 1: empty` → `#summary` text `7 EMPTY`.
2. select `#pattern` with `Gold` → `#summary` text `7 EMPTY`.
3. named `Cup 1: Silver` → `#summary` text `8 EMPTY`.
4. named `Cup 1: empty` → `#summary` text `7 EMPTY`.
5. click `#reset` → `#summary` text `8 EMPTY`.

Generated Cup buttons name index and current pattern/empty. Text empty count supplements backgrounds; redraw may lose focus.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
