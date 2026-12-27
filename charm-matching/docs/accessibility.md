# Charm Matching: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native buttons accessible Charm N plus revealed symbol, shown/matched disabled, mismatch disables all. Hide/Reset persistent, redraw replaces cards without explicit focus recovery. Count independent of glyph colors. Standard keyboard Tab/Enter works on currently enabled choices, inspect next focus.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Raw callback assumes enabled guard; do not bypass. Single reveal can be hidden via Hide. Correct pairs remain shown and disabled until Reset. No randomization, track, real memory result or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
