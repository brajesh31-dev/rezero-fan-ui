# Testing Bouquet Balance

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test bouquet-balance/tests/contract.test.cjs
TEST_ONLY=bouquet-balance node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. fill `#a` with `0` → `#total` text `6 flowers`.
2. fill `#b` with `0` → `#total` text `2 flowers`.
3. fill `#c` with `0` → `#total` text `0 flowers`.
4. fill `#a` with `4` → `#summary` text `4 / 0 / 0`.

Native labelled ranges, text category counts and total independent from glyph colors.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
