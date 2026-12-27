# Pressed Flower: native DOM API

[Source](index.html) · [Runtime](pressed-flower.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#petals` | input; type=range; min=4; max=12; value=6 | input: decorative petal count |
| `#color` | select; no declared attributes | input: selected petal fill |
| `#leaves` | input; type=checkbox; checked=None | input: toggle fixed two leaves |

- `#color`: Violet (`#9c80c9`), Rose (`#d19cae`), Gold (`#d8c79d`)

Declared output nodes:

- `#summary` (span)
- `#flower-art` (svg)
- `#status` (p) role=status

Native count4–12, color fixed palette and leaves checkbox. Rebuild original decorative SVG with one stem line, optional two leaf ellipses, n petal ellipses (class petal) and one center circle. Summary only petal count, not all ellipses/leaves. This is digital ornament, not botanical model, actual flower preparation or material advice.

Leaves checkbox affects separate two ellipse nodes, not quantity of petals. Color sets petals only; stem/center fixed. No real plant measurements, craft technique, image processing or download. Native constraints expected.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
