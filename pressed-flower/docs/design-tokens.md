# Pressed Flower: visual system and customization

[Stylesheet](../pressed-flower.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Original SVG viewBox260×240 with stem, petal groups and optional decorative leaves. Keep CSS and textual count alongside illustration, no physical flower instructions.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native count4–12, color fixed palette and leaves checkbox. Rebuild original decorative SVG with one stem line, optional two leaf ellipses, n petal ellipses (class petal) and one center circle. Summary only petal count, not all ellipses/leaves. This is digital ornament, not botanical model, actual flower preparation or material advice.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
