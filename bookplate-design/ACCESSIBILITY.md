# Accessibility: Bookplate Design

Native title and selects; title/emblem read independently from CSS frame.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=45 |
| `#symbol` | `HTMLSelectElement` |  |
| `#frame` | `HTMLSelectElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](bookplate-design.css) · [Testing](TESTING.md)
