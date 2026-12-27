# Constellation Chart

![Original fan-inspired decorative folio illustration](assets/constellation-chart.webp)

Connect decorative fictional stars without duplicating a connection, and undo the most recent line.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Five fixed decorative numbered dots; selected endpoints form unordered local pair. Reject same endpoints or reversed/duplicate pair silently. Accepted append increases line count; Undo removes latest. SVG rebuilt selected links and all numbered dots. No actual constellation, astronomy, geography, navigation, targeting or route calculations.

## Worked interaction

Default1/2 Connect →1 LINES. Reverse endpoint choices 2/1 and Connect no increase. Choose second endpoint3 and Connect →2 LINES. Undo returns1. No real sky or travel model.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](constellation-chart.js), [stylesheet](constellation-chart.css) and its source illustration path. This is a fictional independent estate stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/rezero-constellation-chart@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/constellation-chart-v0.1.0/brajesh31-dev-rezero-constellation-chart-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
