# Travel Packing: native DOM API

[Source](index.html) · [Runtime](travel-packing.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#item` | select; no declared attributes | read fictional selected label/points on Pack |
| `#add` | button; no declared attributes | click: append if within12 toy points |
| `#reset` | button; no declared attributes | click: empty list |

- `#item`: Books · 3 (`3`), Blanket · 2 (`2`), Notebook · 1 (`1`)

Declared output nodes:

- `#summary` (span)
- `#pack` (div)
- `#meter` (progress)
- `#status` (p) role=status

Private list of selected fictional item labels/points from native option text and numeric value. Each Pack appends even duplicate item, unless aggregate would exceed fixed12 mock points; no actual weight, baggage capacity, travel planning or safety. Remove deletes indexed row; Unpack clears all. Meter and summary total points /12. No booking or purchase.

Repeated labels allowed, each contributes own fixed toy weight-like points. Numeric capacity guard rejects before append. Remove from current list by index, no undo, Unpack clears. Summary counts points not number of items. No real load, dimensions, baggage or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
