# Charm Matching: visual system and customization

[Stylesheet](../charm-matching.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column decorative square card grid and symbol glyphs. Preserve label/disabled state and count, review keyboard path after matching. No actual charm design, material, or audio.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Eight fixed decorative symbols, four pairs. Click native hidden enabled card reveals; first hidden choice stored. Matching second moves pair into done and resets shown; mismatch leaves two shown, all disabled until Hide unmatched. Hide also enabled after single reveal. Summary completed pair count. Reset same deck and clears indices, no shuffle or time.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
