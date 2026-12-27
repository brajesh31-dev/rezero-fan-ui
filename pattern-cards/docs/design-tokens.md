# Pattern Cards: visual system and customization

[Stylesheet](../pattern-cards.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Static pattern spans and native glyph choices with text verdict. Keep actual visible question marker and result; glyph rendering varies. No audio or protected content.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three fixed local puzzle sequences. Render first five symbols and question mark for sixth, four answer buttons. Each click compares chosen symbol to hidden last and writes Correct/Try again; no auto advance or score. Next cycles modulo3 and resets result Choose symbol; fixed sequence, no real educational assessment.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
