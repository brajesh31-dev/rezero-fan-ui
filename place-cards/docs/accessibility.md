# Place Cards: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native select and generated button accessible Place N: state/label, aria-pressed occupied. Accepted operations rebuild all buttons with no explicit focus restoration; rejection does not rebuild. Persistent Clear. Read summary and pressed state, status may remain stale after success/Clear.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Selecting a new guest does not alter existing occupied place. Occupied click clears regardless selected value; second click can insert. Duplicate rejection writes status but subsequent success does not clear; inspect actual count rather than old error. Clear retains selected host option. No actual roster, invitation, export or identity data.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
