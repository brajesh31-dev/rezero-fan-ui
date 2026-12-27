# Testing Spine Sort

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test spine-sort/tests/contract.test.cjs
TEST_ONLY=spine-sort node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. select `#sort` with `height` → `#summary` text `Garden · Memoir · Atlas · Stars`.
2. press `#reverse` with `Space` → `#summary` text `Stars · Atlas · Memoir · Garden`.
3. select `#sort` with `title` → `#summary` text `Stars · Memoir · Garden · Atlas`.

Labelled native sort and reverse, textual ordered title summary independent of decorative height/color.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
