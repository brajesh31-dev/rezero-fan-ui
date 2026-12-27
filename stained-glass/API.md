# Stained Glass: native DOM API

[Source](index.html) · [Runtime](stained-glass.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#color` | select; no declared attributes | read palette on click |
| `#mirror` | input; type=checkbox; checked=None | read checked flag on click |
| `#undo` | button; no declared attributes | click: previous array snapshot |
| `#reset` | button; no declared attributes | click: snapshot and restore cream |

- `#color`: Violet (`#9c83c8`), Blue (`#7597c5`), Gold (`#c8a868`)

Declared output nodes:

- `#summary` (span)
- `#glass` (div)
- `#status` (p) role=status

Private 16-cell array initial cream CSS value. Click saves snapshot and assigns selected color; mirror checked paints horizontally reflected column same row. Summary counts noncream values. Undo restores array; Clear records snapshot then restores cream. Changing mirror affects future clicks only. No physical glass manufacture, pigment, material instructions or export.

Mirror not retroactive. Repaint same color/no-op still snapshot; Clear empty also snapshot. Undo restores colors only, not current mirror or palette selection. Native disabled prevents empty Undo. No real craft, glass handling or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
