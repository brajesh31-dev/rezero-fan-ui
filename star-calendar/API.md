# Star Calendar: native DOM API

[Source](index.html) · [Runtime](star-calendar.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore prior binary array |
| `#reset` | button; no declared attributes | click: restore fixed cross/history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#calendar` (div)
- `#status` (p) role=status

Fixed 3×3 binary star puzzle begins five lit center-cross indices. Click snapshots prior array and toggles selected cell plus orthogonal adjacent neighbors within bounds. Summary SOLVED if no lit, else lit count. Undo restores latest array; Reset fixed start and empty history. This is local symbolic puzzle, not calendar, actual stars, navigation or astronomy.

Neighbors orthogonal within local board only, no wrap diagonals. Undo restores full snapshot even after solved. Reset discards history. Every click valid; no completion lock, timing, randomization or real-world celestial record. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
