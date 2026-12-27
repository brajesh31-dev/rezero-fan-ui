# Garden Routes: actual DOM state and data contract

[Implementation](../garden-routes.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#route` | select; no declared attributes | change: choose fixed decorative sequence |

- `#route`: Direct terrace (`direct`), Via fountain (`fountain`), Via orchard (`orchard`)

## Declared outputs

- `#summary` (span)
- `#paths` (g)
- `#places` (g)
- `#distance` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three fixed preset sequences through four invented decorative place labels, chosen by native select. Draw replaces local SVG line list and decorative nodes, highlighting labels in the selected sample only. Display rounded accumulated local model length in fictional paces. No actual geography, route optimization, navigation, targeting, travel time, map service or real distances.

## Edge behavior

Only three fixed sample options; choice is preconfigured sequence, not search or shortest path. Numeric toy paces are rounded local illustration values, no physical unit. No external routes, distance guidance, mapping, geolocation or download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
