# Place Cards

![Original fan-inspired decorative folio illustration](assets/place-cards.webp)

Assign fictional estate guests to numbered place cards, reject duplicate names and release places.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Five private initially empty toy place cards. Click occupied clears it; click empty reads selected host-owned guest value, rejects if same value already stored elsewhere, otherwise assign. Summary occupied count. Source HTML named presets excluded; generic runtime only reads host select; independent same-origin host supplies unique nonempty neutral fictional values. No actual people, event invites, reservation or seating assignment.

## Worked interaction

With default source selection, click first empty →1/5 ASSIGNED. Click second empty using same selection rejected; count unchanged. Click first occupied clears, then second can assign. Clear empties all. Fixture uses only positions and empty names, no named guest output.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](place-cards.js), [stylesheet](place-cards.css) and its source illustration path. This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/rezero-place-cards@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/place-cards-v0.1.0/brajesh31-dev-rezero-place-cards-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
