# Itinerary Clock: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native time input and sliders use input events. Outputs textual arrival/duration; browser-specific time field interaction. Empty input message means stale duration should not be treated as valid. Inputs persist. No external schedule or notification.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Model relative same-day time only plus one possible rollover with existing bounds; no date or local timezone/DST. Invalid time does not recompute duration; after valid date/time selection, both update. No actual transportation, navigation, route or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
