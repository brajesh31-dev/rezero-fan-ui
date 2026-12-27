# Travel Packing: actual DOM state and data contract

[Implementation](../travel-packing.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#item` | select; no declared attributes | read fictional selected label/points on Pack |
| `#add` | button; no declared attributes | click: append if within12 toy points |
| `#reset` | button; no declared attributes | click: empty list |

- `#item`: Books · 3 (`3`), Blanket · 2 (`2`), Notebook · 1 (`1`)

## Declared outputs

- `#summary` (span)
- `#pack` (div)
- `#meter` (progress)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private list of selected fictional item labels/points from native option text and numeric value. Each Pack appends even duplicate item, unless aggregate would exceed fixed12 mock points; no actual weight, baggage capacity, travel planning or safety. Remove deletes indexed row; Unpack clears all. Meter and summary total points /12. No booking or purchase.

## Edge behavior

Repeated labels allowed, each contributes own fixed toy weight-like points. Numeric capacity guard rejects before append. Remove from current list by index, no undo, Unpack clears. Summary counts points not number of items. No real load, dimensions, baggage or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
