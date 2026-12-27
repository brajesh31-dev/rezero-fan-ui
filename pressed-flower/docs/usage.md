# Pressed Flower: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default6 PETALS, two leaves. Toggle leaves off, zero leaf ellipses and6 petals unchanged. Set count8 →8. Choose Rose fill changes all petals. Reload defaults. No new art or export.

## Exact native interaction walkthrough

1. Click `#leaves`. Expect `#flower-art .leaf` count = `0`; `#summary` text = `6 PETALS`.
2. Fill `#petals` to `8`. Expect `#summary` text = `8 PETALS`; `#flower-art .petal` count = `8`.
3. Select `#color` to `#d19cae`. Expect `#flower-art .petal:first-of-type` attribute = `#d19cae`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Leaves checkbox affects separate two ellipse nodes, not quantity of petals. Color sets petals only; stem/center fixed. No real plant measurements, craft technique, image processing or download. Native constraints expected.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
