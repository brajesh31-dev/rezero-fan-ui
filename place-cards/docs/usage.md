# Place Cards: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

With default source selection, click first empty →1/5 ASSIGNED. Click second empty using same selection rejected; count unchanged. Click first occupied clears, then second can assign. Clear empties all. Fixture uses only positions and empty names, no named guest output.

## Exact native interaction walkthrough

1. Click `#places button:first-child`. Expect `#summary` text = `1/5 ASSIGNED`; `#places button:first-child` attribute = `true`.
2. Click `#places button:nth-child(2)`. Expect `#summary` text = `1/5 ASSIGNED`; `#status` text = `Guest already assigned`.
3. Click `#places button:first-child`. Expect `#summary` text = `0/5 ASSIGNED`; `#places button:first-child` attribute = `Place 1: Empty`.
4. Click `#places button:nth-child(2)`. Expect `#summary` text = `1/5 ASSIGNED`; `#places button:nth-child(2)` attribute = `true`.
5. Click `#clear`. Expect `#summary` text = `0/5 ASSIGNED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selecting a new guest does not alter existing occupied place. Occupied click clears regardless selected value; second click can insert. Duplicate rejection writes status but subsequent success does not clear; inspect actual count rather than old error. Clear retains selected host option. No actual roster, invitation, export or identity data.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
