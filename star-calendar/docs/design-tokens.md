# Star Calendar: visual system and customization

[Stylesheet](../star-calendar.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three-column decorative star grid with pressed state and count. Keep readable glyph state, accessible names and focus indication. No actual astronomical model or temporal event.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed 3×3 binary star puzzle begins five lit center-cross indices. Click snapshots prior array and toggles selected cell plus orthogonal adjacent neighbors within bounds. Summary SOLVED if no lit, else lit count. Undo restores latest array; Reset fixed start and empty history. This is local symbolic puzzle, not calendar, actual stars, navigation or astronomy.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
