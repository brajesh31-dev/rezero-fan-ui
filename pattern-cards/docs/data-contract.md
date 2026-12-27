# Pattern Cards: actual DOM state and data contract

[Implementation](../pattern-cards.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#next` | button; no declared attributes | click: cycle fixed pattern index |

No native select options.

## Declared outputs

- `#summary` (span)
- `#pattern` (div)
- `#result` (p)
- `#choices` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three fixed local puzzle sequences. Render first five symbols and question mark for sixth, four answer buttons. Each click compares chosen symbol to hidden last and writes Correct/Try again; no auto advance or score. Next cycles modulo3 and resets result Choose symbol; fixed sequence, no real educational assessment.

## Edge behavior

Correct answer remains available for repeat, no disabled/lock or automatic advancement. Result changes on each selected symbol, Next always resets. No randomization, grading, export or real learning records.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
