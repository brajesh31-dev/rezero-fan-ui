# Itinerary Clock: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default09:00 plus90 and30 toy minutes →11:00,120 total minutes. Set departure23:30, output01:30 next day. Set travel30,60 total with stop30, output00:30 next day. Clear time →Choose departure, old60 duration retained. No real plan.

## Exact native interaction walkthrough

1. Fill `#departure` to `23:30`. Expect `#arrival` text = `01:30 next day`.
2. Fill `#travel` to `30`. Expect `#arrival` text = `00:30 next day`; `#duration` text = `60 total minutes`.
3. Fill `#departure` to ``. Expect `#arrival` text = `Choose departure`; `#duration` text = `60 total minutes`.
4. Fill `#departure` to `09:00`. Expect `#arrival` text = `10:00`; `#duration` text = `60 total minutes`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Model relative same-day time only plus one possible rollover with existing bounds; no date or local timezone/DST. Invalid time does not recompute duration; after valid date/time selection, both update. No actual transportation, navigation, route or export.

This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
