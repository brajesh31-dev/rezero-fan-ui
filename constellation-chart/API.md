# Constellation Chart: native DOM API

[Source](index.html) · [Runtime](constellation-chart.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#from` | select; no declared attributes | read numbered toy endpoint on Connect |
| `#to` | select; no declared attributes | read numbered toy endpoint on Connect |
| `#connect` | button; no declared attributes | click: append unique distinct pair |
| `#undo` | button; no declared attributes | click: remove latest accepted pair |

- `#from`: 1 (`1`), 2 (`2`), 3 (`3`), 4 (`4`), 5 (`5`)
- `#to`: 2 (`2`), 1 (`1`), 3 (`3`), 4 (`4`), 5 (`5`)

Declared output nodes:

- `#summary` (span)
- `#sky` (svg)
- `#status` (p) role=status

Five fixed decorative numbered dots; selected endpoints form unordered local pair. Reject same endpoints or reversed/duplicate pair silently. Accepted append increases line count; Undo removes latest. SVG rebuilt selected links and all numbered dots. No actual constellation, astronomy, geography, navigation, targeting or route calculations.

Pair sorted from zero-based indices within existing five labels; no arbitrary data import or graph search. Equal endpoints reject. Undo last accepted pair. No real-world coordinates, measurements, sky map or navigation advice, no export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
