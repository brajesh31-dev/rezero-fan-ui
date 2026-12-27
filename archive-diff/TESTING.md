# Testing Archive Diff

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test archive-diff/tests/contract.test.cjs
TEST_ONLY=archive-diff node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. select `#new` with `Morning` → `#summary` text `0 CHANGES`.
2. select `#new` with `Evening` → `#summary` text `4 CHANGES`.
3. select `#old` with `Evening` → `#summary` text `0 CHANGES`.

Native selectors and per-category headings/text; read counts and change summary rather than decorative cards.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
