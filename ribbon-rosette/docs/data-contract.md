# Ribbon Rosette: actual DOM state and data contract

[Implementation](../ribbon-rosette.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#loops` | input; type=range; min=3; max=16; value=8 | input: decorative loop count |
| `#length` | input; type=range; min=25; max=95; value=60 | input: abstract size |
| `#alternate` | input; type=checkbox; checked=None | input: alternate palette |

No native select options.

## Declared outputs

- `#summary` (span)
- `#rosette` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native loops3–16, length25–95 and alternate checkbox generate n existing decorative SVG ellipses with abstract size-dependent radii and evenly spaced rotations, then one central circle. Summary loops count not center. Alternate sets every odd ellipse silver versus violet; disabled all violet. Digital cosmetic geometry only, not real textile, craft manufacture, physical dimensions or measurement.

## Edge behavior

Center circle not counted, size knob abstract local coordinate only. Alternate affects fills not geometry. No material instructions, cutting, folding, or export. Native bounds expected.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
