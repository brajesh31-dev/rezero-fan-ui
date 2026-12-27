# Guest Table: actual DOM state and data contract

[Implementation](../guest-table.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#guests` | input; type=range; min=1; max=40; value=17 | input: fictional count |
| `#tables-count` | input; type=range; min=1; max=6; value=4 | input: fictional group count |

No native select options.

## Declared outputs

- `#summary` (span)
- `#tables` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native toy guests1–40 and tables1–6. Integer quotient floor(g/t) and remainder, first r groups receive one extra. Exactly t cards with numbered table and repeated diamond per abstract guest. Summary selected counts. No actual person, seating arrangement, restaurant/facility capacity, reservation, invitation or event planning.

## Edge behavior

First remainder tables receive extra by fixed ordinal only; no identity or preference. Tables may have zero count if more tables than model guests. Totals conserve count; no actual placement, spacing, food or event service. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
