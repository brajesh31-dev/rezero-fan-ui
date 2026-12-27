# Testing Terrace Planter

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test terrace-planter/tests/contract.test.cjs
TEST_ONLY=terrace-planter node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. named `Planter 1: empty` → `#summary` text `1/6 PLANTED`.
2. select `#flower` with `rose` → `#summary` text `1/6 PLANTED`.
3. named `Planter 1: violet` → `#summary` text `0/6 PLANTED`.
4. named `Planter 1: empty` → `#summary` text `1/6 PLANTED`.
5. click `#reset` → `#summary` text `0/6 PLANTED`.

Generated named Planter buttons expose current color state, text total; redraw lacks explicit focus restoration.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
