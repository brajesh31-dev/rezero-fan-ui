# Place Cards: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Selecting a new guest does not alter existing occupied place. Occupied click clears regardless selected value; second click can insert. Duplicate rejection writes status but subsequent success does not clear; inspect actual count rather than old error. Clear retains selected host option. No actual roster, invitation, export or identity data.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

With default source selection, click first empty →1/5 ASSIGNED. Click second empty using same selection rejected; count unchanged. Click first occupied clears, then second can assign. Clear empties all. Fixture uses only positions and empty names, no named guest output.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check place-cards/place-cards.js
node --test place-cards/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
