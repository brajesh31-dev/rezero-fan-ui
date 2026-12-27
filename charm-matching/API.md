# Charm Matching: native DOM API

[Source](index.html) · [Runtime](charm-matching.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary revealed indices |
| `#reset` | button; no declared attributes | click: clear shown/done fixed deck |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#charms` (div)
- `#status` (p) role=status

Eight fixed decorative symbols, four pairs. Click native hidden enabled card reveals; first hidden choice stored. Matching second moves pair into done and resets shown; mismatch leaves two shown, all disabled until Hide unmatched. Hide also enabled after single reveal. Summary completed pair count. Reset same deck and clears indices, no shuffle or time.

Raw callback assumes enabled guard; do not bypass. Single reveal can be hidden via Hide. Correct pairs remain shown and disabled until Reset. No randomization, track, real memory result or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
