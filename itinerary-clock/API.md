# Itinerary Clock: native DOM API

[Source](index.html) · [Runtime](itinerary-clock.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#departure` | input; type=time; value=09:00 | input: fictional departure field |
| `#travel` | input; type=range; min=15; max=240; value=90 | input: toy duration minutes |
| `#stop` | input; type=range; min=0; max=90; value=30 | input: additional toy minutes |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#arrival` (p)
- `#duration` (p)
- `#status` (p) role=status

Native fictional departure time, travel and stop minute sliders. Sum duration, add to departure numeric minute count, display modulo-day HH:MM and next day suffix if sum crosses day. Empty/invalid time returns early with Choose departure and prior duration remains stale. Summary not updated. This is invented arithmetic only, no actual itinerary, travel time estimate, timezone/calendar, transport or planning advice.

Model relative same-day time only plus one possible rollover with existing bounds; no date or local timezone/DST. Invalid time does not recompute duration; after valid date/time selection, both update. No actual transportation, navigation, route or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
