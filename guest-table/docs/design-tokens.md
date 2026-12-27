# Guest Table: visual system and customization

[Stylesheet](../guest-table.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Stacked cards with numbered table count and decorative diamonds. Preserve written counts and explicit toy summary, not actual seating plan or physical capacity.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native toy guests1–40 and tables1–6. Integer quotient floor(g/t) and remainder, first r groups receive one extra. Exactly t cards with numbered table and repeated diamond per abstract guest. Summary selected counts. No actual person, seating arrangement, restaurant/facility capacity, reservation, invitation or event planning.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
