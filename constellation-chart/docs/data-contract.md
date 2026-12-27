# Constellation Chart: actual DOM state and data contract

[Implementation](../constellation-chart.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#from` | select; no declared attributes | read numbered toy endpoint on Connect |
| `#to` | select; no declared attributes | read numbered toy endpoint on Connect |
| `#connect` | button; no declared attributes | click: append unique distinct pair |
| `#undo` | button; no declared attributes | click: remove latest accepted pair |

- `#from`: 1 (`1`), 2 (`2`), 3 (`3`), 4 (`4`), 5 (`5`)
- `#to`: 2 (`2`), 1 (`1`), 3 (`3`), 4 (`4`), 5 (`5`)

## Declared outputs

- `#summary` (span)
- `#sky` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Five fixed decorative numbered dots; selected endpoints form unordered local pair. Reject same endpoints or reversed/duplicate pair silently. Accepted append increases line count; Undo removes latest. SVG rebuilt selected links and all numbered dots. No actual constellation, astronomy, geography, navigation, targeting or route calculations.

## Edge behavior

Pair sorted from zero-based indices within existing five labels; no arbitrary data import or graph search. Equal endpoints reject. Undo last accepted pair. No real-world coordinates, measurements, sky map or navigation advice, no export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
