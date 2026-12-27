# Testing Library Catalog

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test library-catalog/tests/contract.test.cjs
TEST_ONLY=library-catalog node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. select `#genre` with `Stars` → `#summary` text `2 TITLES`.
2. select `#era` with `Ancient` → `#summary` text `1 TITLES`.
3. fill `#query` with `maps` → `#summary` text `0 TITLES`.
4. select `#era` with `All` → `#summary` text `1 TITLES`.

Native search and category/era selects, read text card count; cards not links.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
