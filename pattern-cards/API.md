# Pattern Cards: native DOM API

[Source](index.html) · [Runtime](pattern-cards.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#next` | button; no declared attributes | click: cycle fixed pattern index |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#pattern` (div)
- `#result` (p)
- `#choices` (div)
- `#status` (p) role=status

Three fixed local puzzle sequences. Render first five symbols and question mark for sixth, four answer buttons. Each click compares chosen symbol to hidden last and writes Correct/Try again; no auto advance or score. Next cycles modulo3 and resets result Choose symbol; fixed sequence, no real educational assessment.

Correct answer remains available for repeat, no disabled/lock or automatic advancement. Result changes on each selected symbol, Next always resets. No randomization, grading, export or real learning records.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
