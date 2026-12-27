# Place Cards: actual DOM state and data contract

[Implementation](../place-cards.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#guest` | select; no declared attributes | read current host-owned neutral option on empty place click |
| `#clear` | button; no declared attributes | click: empty all |

No native select options.

## Declared outputs

- `#summary` (span)
- `#places` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Five private initially empty toy place cards. Click occupied clears it; click empty reads selected host-owned guest value, rejects if same value already stored elsewhere, otherwise assign. Summary occupied count. Source HTML named presets excluded; generic runtime only reads host select; independent same-origin host supplies unique nonempty neutral fictional values. No actual people, event invites, reservation or seating assignment.

## Edge behavior

Selecting a new guest does not alter existing occupied place. Occupied click clears regardless selected value; second click can insert. Duplicate rejection writes status but subsequent success does not clear; inspect actual count rather than old error. Clear retains selected host option. No actual roster, invitation, export or identity data.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
