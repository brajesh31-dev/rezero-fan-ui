# Travel Packing: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default item3, Pack four times →12/12 PACKED. Fifth rejected, summary remains12 and conflict text. Remove one →9, old error may remain. Unpack all →0. No actual luggage or capacity guidance.

## Exact native interaction walkthrough

1. Click `#add`. Expect `#summary` text = `3/12 PACKED`.
2. Click `#add`. Expect `#summary` text = `6/12 PACKED`.
3. Click `#add`. Expect `#summary` text = `9/12 PACKED`.
4. Click `#add`. Expect `#summary` text = `12/12 PACKED`; `#pack .card` count = `4`.
5. Click `#add`. Expect `#summary` text = `12/12 PACKED`; `#status` text = `Fictional capacity exceeded`.
6. Click `#pack .card:first-child button`. Expect `#summary` text = `9/12 PACKED`; `#status` text = `Fictional capacity exceeded`.
7. Click `#reset`. Expect `#summary` text = `0/12 PACKED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Repeated labels allowed, each contributes own fixed toy weight-like points. Numeric capacity guard rejects before append. Remove from current list by index, no undo, Unpack clears. Summary counts points not number of items. No real load, dimensions, baggage or export.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
