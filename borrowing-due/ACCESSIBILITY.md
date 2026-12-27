# Accessibility: Borrowing Due

Native date/range labels, text due validity separate from old span.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#date` | `HTMLInputElement` | type=date |
| `#duration` | `HTMLInputElement` | type=range, min=1, max=30 |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](borrowing-due.css) · [Testing](TESTING.md)
