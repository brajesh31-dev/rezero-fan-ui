# Place Cards: visual system and customization

[Stylesheet](../place-cards.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Decorative grid with numbered place text and occupancy state; preserve exact neutral label and pressed state in authorized host. Source HTML named presets not included in strict artifact; no actual event service.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Five private initially empty toy place cards. Click occupied clears it; click empty reads selected host-owned guest value, rejects if same value already stored elsewhere, otherwise assign. Summary occupied count. Source HTML named presets excluded; generic runtime only reads host select; independent same-origin host supplies unique nonempty neutral fictional values. No actual people, event invites, reservation or seating assignment.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
