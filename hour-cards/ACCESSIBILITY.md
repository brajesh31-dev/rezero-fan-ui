# Accessibility: Hour Cards

Native labels and named Remove buttons; duplicate names require row context. Text hours booked plus hour labels, redraw can lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#activity` | `HTMLInputElement` | maxlength=35 |
| `#start` | `HTMLSelectElement` |  |
| `#duration` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#entries` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](hour-cards.css) · [Testing](TESTING.md)
