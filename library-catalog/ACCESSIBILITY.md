# Accessibility: Library Catalog

Native search and category/era selects, read text card count; cards not links.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#query` | `HTMLInputElement` | type=search |
| `#genre` | `HTMLSelectElement` |  |
| `#era` | `HTMLSelectElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](library-catalog.css) · [Testing](TESTING.md)
