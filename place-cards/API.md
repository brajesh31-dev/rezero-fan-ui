# Place Cards: native DOM API

[Source](index.html) · [Runtime](place-cards.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#guest` | select; no declared attributes | read current host-owned neutral option on empty place click |
| `#clear` | button; no declared attributes | click: empty all |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#places` (div)
- `#status` (p) role=status

Five private initially empty toy place cards. Click occupied clears it; click empty reads selected host-owned guest value, rejects if same value already stored elsewhere, otherwise assign. Summary occupied count. Source HTML named presets excluded; generic runtime only reads host select; independent same-origin host supplies unique nonempty neutral fictional values. No actual people, event invites, reservation or seating assignment.

Selecting a new guest does not alter existing occupied place. Occupied click clears regardless selected value; second click can insert. Duplicate rejection writes status but subsequent success does not clear; inspect actual count rather than old error. Clear retains selected host option. No actual roster, invitation, export or identity data.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
