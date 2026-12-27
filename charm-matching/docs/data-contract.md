# Charm Matching: actual DOM state and data contract

[Implementation](../charm-matching.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary revealed indices |
| `#reset` | button; no declared attributes | click: clear shown/done fixed deck |

No native select options.

## Declared outputs

- `#summary` (span)
- `#charms` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Eight fixed decorative symbols, four pairs. Click native hidden enabled card reveals; first hidden choice stored. Matching second moves pair into done and resets shown; mismatch leaves two shown, all disabled until Hide unmatched. Hide also enabled after single reveal. Summary completed pair count. Reset same deck and clears indices, no shuffle or time.

## Edge behavior

Raw callback assumes enabled guard; do not bypass. Single reveal can be hidden via Hide. Correct pairs remain shown and disabled until Reset. No randomization, track, real memory result or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
