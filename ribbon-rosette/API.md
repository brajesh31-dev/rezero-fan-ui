# Ribbon Rosette: native DOM API

[Source](index.html) · [Runtime](ribbon-rosette.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#loops` | input; type=range; min=3; max=16; value=8 | input: decorative loop count |
| `#length` | input; type=range; min=25; max=95; value=60 | input: abstract size |
| `#alternate` | input; type=checkbox; checked=None | input: alternate palette |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#rosette` (svg)
- `#status` (p) role=status

Native loops3–16, length25–95 and alternate checkbox generate n existing decorative SVG ellipses with abstract size-dependent radii and evenly spaced rotations, then one central circle. Summary loops count not center. Alternate sets every odd ellipse silver versus violet; disabled all violet. Digital cosmetic geometry only, not real textile, craft manufacture, physical dimensions or measurement.

Center circle not counted, size knob abstract local coordinate only. Alternate affects fills not geometry. No material instructions, cutting, folding, or export. Native bounds expected.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
