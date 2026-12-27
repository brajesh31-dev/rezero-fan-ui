# Itinerary Clock: actual DOM state and data contract

[Implementation](../itinerary-clock.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#departure` | input; type=time; value=09:00 | input: fictional departure field |
| `#travel` | input; type=range; min=15; max=240; value=90 | input: toy duration minutes |
| `#stop` | input; type=range; min=0; max=90; value=30 | input: additional toy minutes |

No native select options.

## Declared outputs

- `#summary` (span)
- `#arrival` (p)
- `#duration` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native fictional departure time, travel and stop minute sliders. Sum duration, add to departure numeric minute count, display modulo-day HH:MM and next day suffix if sum crosses day. Empty/invalid time returns early with Choose departure and prior duration remains stale. Summary not updated. This is invented arithmetic only, no actual itinerary, travel time estimate, timezone/calendar, transport or planning advice.

## Edge behavior

Model relative same-day time only plus one possible rollover with existing bounds; no date or local timezone/DST. Invalid time does not recompute duration; after valid date/time selection, both update. No actual transportation, navigation, route or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
