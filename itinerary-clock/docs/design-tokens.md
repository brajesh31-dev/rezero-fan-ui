# Itinerary Clock: visual system and customization

[Stylesheet](../itinerary-clock.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Large text arrival and duration beneath, no live clock, actual travel map or timer. Keep explicit fictional scope and readable next day suffix. Native focus preserved.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native fictional departure time, travel and stop minute sliders. Sum duration, add to departure numeric minute count, display modulo-day HH:MM and next day suffix if sum crosses day. Empty/invalid time returns early with Choose departure and prior duration remains stale. Summary not updated. This is invented arithmetic only, no actual itinerary, travel time estimate, timezone/calendar, transport or planning advice.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
