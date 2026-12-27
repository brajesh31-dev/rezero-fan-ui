# Charm Matching

![Original fan-inspired decorative folio illustration](assets/charm-matching.webp)

Reveal decorative charm cards in pairs, match four symbols and reset or hide unmatched cards.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Eight fixed decorative symbols, four pairs. Click native hidden enabled card reveals; first hidden choice stored. Matching second moves pair into done and resets shown; mismatch leaves two shown, all disabled until Hide unmatched. Hide also enabled after single reveal. Summary completed pair count. Reset same deck and clears indices, no shuffle or time.

## Worked interaction

Reveal first and sixth matches, count1/4 PAIRS. Choose second and third mismatch: all8 disabled. Hide unmatched restores other six enabled, matched retained. Reset zero and all hidden. No personal scoring or service.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](charm-matching.js), [stylesheet](charm-matching.css) and its source illustration path. This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/rezero-charm-matching@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/charm-matching-v0.1.0/brajesh31-dev-rezero-charm-matching-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
