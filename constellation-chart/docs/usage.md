# Constellation Chart: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default1/2 Connect →1 LINES. Reverse endpoint choices 2/1 and Connect no increase. Choose second endpoint3 and Connect →2 LINES. Undo returns1. No real sky or travel model.

## Exact native interaction walkthrough

1. Click `#connect`. Expect `#summary` text = `1 LINES`; `#sky line` count = `1`.
2. Select `#from` to `2`. Expect `#summary` text = `1 LINES`.
3. Select `#to` to `1`. Expect `#summary` text = `1 LINES`.
4. Click `#connect`. Expect `#summary` text = `1 LINES`.
5. Select `#to` to `3`. Expect `#summary` text = `1 LINES`.
6. Click `#connect`. Expect `#summary` text = `2 LINES`.
7. Click `#undo`. Expect `#summary` text = `1 LINES`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Pair sorted from zero-based indices within existing five labels; no arbitrary data import or graph search. Equal endpoints reject. Undo last accepted pair. No real-world coordinates, measurements, sky map or navigation advice, no export.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
