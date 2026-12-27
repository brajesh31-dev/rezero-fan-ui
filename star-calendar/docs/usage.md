# Star Calendar: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default5 LIT. Click center toggles five cross positions off: SOLVED. Click center again toggles back5 LIT, since solved state editable. Undo restores SOLVED; Reset restores5 and disabled Undo. No actual calendar or sky.

## Exact native interaction walkthrough

1. Click `#calendar button:nth-child(5)`. Expect `#summary` text = `SOLVED`; `#calendar button[aria-pressed="true"]` count = `0`.
2. Click `#calendar button:nth-child(5)`. Expect `#summary` text = `5 LIT`.
3. Click `#undo`. Expect `#summary` text = `SOLVED`.
4. Click `#reset`. Expect `#summary` text = `5 LIT`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Neighbors orthogonal within local board only, no wrap diagonals. Undo restores full snapshot even after solved. Reset discards history. Every click valid; no completion lock, timing, randomization or real-world celestial record. No export.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
