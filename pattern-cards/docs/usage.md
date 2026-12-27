# Pattern Cards: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Initial alternating pattern, choose first wrong →Try again, second correct →Correct. Next →PATTERN 2 resets Choose symbol. Next →3, Next cycles1. No score record.

## Exact native interaction walkthrough

1. Click `#choices button:first-child`. Expect `#result` text = `Try again`.
2. Click `#choices button:nth-child(2)`. Expect `#result` text = `Correct`.
3. Click `#next`. Expect `#summary` text = `PATTERN 2`; `#result` text = `Choose symbol`.
4. Click `#next`. Expect `#summary` text = `PATTERN 3`.
5. Click `#next`. Expect `#summary` text = `PATTERN 1`; `#result` text = `Choose symbol`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Correct answer remains available for repeat, no disabled/lock or automatic advancement. Result changes on each selected symbol, Next always resets. No randomization, grading, export or real learning records.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
