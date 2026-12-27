# Tea Tray

![Existing authorized source illustration](assets/tea-tray.webp)

Arrange fictional decorative cups on a tray, choose a porcelain motif, and count empty positions.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Eight decorative cup slots empty. Click empty sets selected porcelain, occupied clears rather than replace; change type clear then fill. Duplicate patterns valid, Reset clears all. Summary number empty, not occupied. No real beverage preparation, serving, purchase or order.

Eight decorative cup/empty glyph buttons.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](tea-tray.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pattern` | `HTMLSelectElement` |  |
| `#tray` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tray` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-tea-tray@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign journal, paper and decorative models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/tea-tray-v0.1.0/brajesh31-dev-rezero-tea-tray-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
