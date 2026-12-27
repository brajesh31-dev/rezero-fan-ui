# Pressed Flower: actual DOM state and data contract

[Implementation](../pressed-flower.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#petals` | input; type=range; min=4; max=12; value=6 | input: decorative petal count |
| `#color` | select; no declared attributes | input: selected petal fill |
| `#leaves` | input; type=checkbox; checked=None | input: toggle fixed two leaves |

- `#color`: Violet (`#9c80c9`), Rose (`#d19cae`), Gold (`#d8c79d`)

## Declared outputs

- `#summary` (span)
- `#flower-art` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native count4–12, color fixed palette and leaves checkbox. Rebuild original decorative SVG with one stem line, optional two leaf ellipses, n petal ellipses (class petal) and one center circle. Summary only petal count, not all ellipses/leaves. This is digital ornament, not botanical model, actual flower preparation or material advice.

## Edge behavior

Leaves checkbox affects separate two ellipse nodes, not quantity of petals. Color sets petals only; stem/center fixed. No real plant measurements, craft technique, image processing or download. Native constraints expected.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
