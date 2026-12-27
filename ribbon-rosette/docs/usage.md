# Ribbon Rosette: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default8 loops and one center. Set count10 →10 LOOPS. Toggle alternate off, second fill violet and count unchanged. Set length80, first ellipse ry40; unchanged loop count. No physical ribbon or art output.

## Exact native interaction walkthrough

1. Fill `#loops` to `10`. Expect `#summary` text = `10 LOOPS`; `#rosette ellipse` count = `10`.
2. Click `#alternate`. Expect `#rosette ellipse:nth-child(2)` attribute = `#a38bc8`; `#summary` text = `10 LOOPS`.
3. Fill `#length` to `80`. Expect `#rosette ellipse:first-child` attribute = `40`; `#summary` text = `10 LOOPS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Center circle not counted, size knob abstract local coordinate only. Alternate affects fills not geometry. No material instructions, cutting, folding, or export. Native bounds expected.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
