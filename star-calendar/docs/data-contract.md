# Star Calendar: actual DOM state and data contract

[Implementation](../star-calendar.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore prior binary array |
| `#reset` | button; no declared attributes | click: restore fixed cross/history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#calendar` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed 3×3 binary star puzzle begins five lit center-cross indices. Click snapshots prior array and toggles selected cell plus orthogonal adjacent neighbors within bounds. Summary SOLVED if no lit, else lit count. Undo restores latest array; Reset fixed start and empty history. This is local symbolic puzzle, not calendar, actual stars, navigation or astronomy.

## Edge behavior

Neighbors orthogonal within local board only, no wrap diagonals. Undo restores full snapshot even after solved. Reset discards history. Every click valid; no completion lock, timing, randomization or real-world celestial record. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
