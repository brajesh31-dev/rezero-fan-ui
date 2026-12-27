# Charm Matching: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Reveal first and sixth matches, count1/4 PAIRS. Choose second and third mismatch: all8 disabled. Hide unmatched restores other six enabled, matched retained. Reset zero and all hidden. No personal scoring or service.

## Exact native interaction walkthrough

1. Click `#charms button:first-child`. Expect `#hide` disabled = `False`; `#charms button:first-child` disabled = `True`.
2. Click `#charms button:nth-child(6)`. Expect `#summary` text = `1/4 PAIRS`; `#hide` disabled = `True`.
3. Click `#charms button:nth-child(2)`. Expect `#hide` disabled = `False`.
4. Click `#charms button:nth-child(3)`. Expect `#charms button:disabled` count = `8`.
5. Click `#hide`. Expect `#summary` text = `1/4 PAIRS`; `#charms button:disabled` count = `2`.
6. Click `#reset`. Expect `#summary` text = `0/4 PAIRS`; `#charms button:disabled` count = `0`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Raw callback assumes enabled guard; do not bypass. Single reveal can be hidden via Hide. Correct pairs remain shown and disabled until Reset. No randomization, track, real memory result or export.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
