# Guest Table: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default17 divided4 gives first5, others4. Set guests2 and tables4, first two groups1, remaining zero. Set tables1, all2 in one toy group. No actual seating recommendation.

## Exact native interaction walkthrough

1. Fill `#guests` to `2`. Expect `#summary` text = `2 GUESTS / 4 TABLES`; `#tables .card:last-child strong` text = `Table 4 · 0`.
2. Fill `#tables-count` to `1`. Expect `#summary` text = `2 GUESTS / 1 TABLES`; `#tables .card strong` text = `Table 1 · 2`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

First remainder tables receive extra by fixed ordinal only; no identity or preference. Tables may have zero count if more tables than model guests. Totals conserve count; no actual placement, spacing, food or event service. No export.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
