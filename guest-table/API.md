# Guest Table: native DOM API

[Source](index.html) · [Runtime](guest-table.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#guests` | input; type=range; min=1; max=40; value=17 | input: fictional count |
| `#tables-count` | input; type=range; min=1; max=6; value=4 | input: fictional group count |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#tables` (div)
- `#status` (p) role=status

Native toy guests1–40 and tables1–6. Integer quotient floor(g/t) and remainder, first r groups receive one extra. Exactly t cards with numbered table and repeated diamond per abstract guest. Summary selected counts. No actual person, seating arrangement, restaurant/facility capacity, reservation, invitation or event planning.

First remainder tables receive extra by fixed ordinal only; no identity or preference. Tables may have zero count if more tables than model guests. Totals conserve count; no actual placement, spacing, food or event service. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
