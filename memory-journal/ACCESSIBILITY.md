# Accessibility: Memory Journal

Native labelled fields and generated Remove title buttons; duplicate titles require row context, redraw may lose focus. Text count and disabled export separate.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, text, 930/390/320 CSS-pixel widths, zoom and reduced motion. Review criteria are not full formal compliance.

[Markup](index.html) · [Styles](memory-journal.css) · [Testing](TESTING.md)
