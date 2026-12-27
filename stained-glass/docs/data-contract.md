# Stained Glass: actual DOM state and data contract

[Implementation](../stained-glass.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#color` | select; no declared attributes | read palette on click |
| `#mirror` | input; type=checkbox; checked=None | read checked flag on click |
| `#undo` | button; no declared attributes | click: previous array snapshot |
| `#reset` | button; no declared attributes | click: snapshot and restore cream |

- `#color`: Violet (`#9c83c8`), Blue (`#7597c5`), Gold (`#c8a868`)

## Declared outputs

- `#summary` (span)
- `#glass` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private 16-cell array initial cream CSS value. Click saves snapshot and assigns selected color; mirror checked paints horizontally reflected column same row. Summary counts noncream values. Undo restores array; Clear records snapshot then restores cream. Changing mirror affects future clicks only. No physical glass manufacture, pigment, material instructions or export.

## Edge behavior

Mirror not retroactive. Repaint same color/no-op still snapshot; Clear empty also snapshot. Undo restores colors only, not current mirror or palette selection. Native disabled prevents empty Undo. No real craft, glass handling or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
