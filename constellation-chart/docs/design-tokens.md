# Constellation Chart: visual system and customization

[Stylesheet](../constellation-chart.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing decorative SVG viewBox280×200 and static stars/labels, lines indicate local chosen pairs. Preserve numbered native choices and text summary; no actual observation, signal or route.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Five fixed decorative numbered dots; selected endpoints form unordered local pair. Reject same endpoints or reversed/duplicate pair silently. Accepted append increases line count; Undo removes latest. SVG rebuilt selected links and all numbered dots. No actual constellation, astronomy, geography, navigation, targeting or route calculations.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
