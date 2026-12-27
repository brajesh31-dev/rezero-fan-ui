# Accessibility: Terrace Planter

Generated named Planter buttons expose current color state, text total; redraw lacks explicit focus restoration.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flower` | `HTMLSelectElement` |  |
| `#planters` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](terrace-planter.css) · [Testing](TESTING.md)
