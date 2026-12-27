# Testing Hour Cards

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From root with the existing pinned browser setup:

```sh
node --test hour-cards/tests/contract.test.cjs
TEST_ONLY=hour-cards node tools/test-components.cjs
```

New static contract verifies original runtime/art hash, native IDs/types and fixture structure without browser.

1. click `#add` → `#summary` text `1 HOURS BOOKED`.
2. click `#add` → `#status` text `Time overlaps or extends past the day`.
3. select `#start` with `10` → `#summary` text `1 HOURS BOOKED`.
4. click `#add` → `#summary` text `2 HOURS BOOKED`.
5. click `#entries .card:first-child button` → `#summary` text `1 HOURS BOOKED`.

Native labels and named Remove buttons; duplicate names require row context. Text hours booked plus hour labels, redraw can lose focus.

New fixture source-derived, actual hosted/browser pending. No download, scheduling, external actions or audio executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
