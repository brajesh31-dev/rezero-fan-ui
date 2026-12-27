# Stained Glass: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default mirror enabled; click pane1 →2 COLORED; uncheck Mirror, click pane2 →3. Clear →0. Undo restores3, Undo prior paint →2. No physical glass.

## Exact native interaction walkthrough

1. Click `#glass button:first-child`. Expect `#summary` text = `2 COLORED`.
2. Click `#mirror`. Expect `#summary` text = `2 COLORED`.
3. Click `#glass button:nth-child(2)`. Expect `#summary` text = `3 COLORED`.
4. Click `#reset`. Expect `#summary` text = `0 COLORED`.
5. Click `#undo`. Expect `#summary` text = `3 COLORED`.
6. Click `#undo`. Expect `#summary` text = `2 COLORED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Mirror not retroactive. Repaint same color/no-op still snapshot; Clear empty also snapshot. Undo restores colors only, not current mirror or palette selection. Native disabled prevents empty Undo. No real craft, glass handling or export.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
