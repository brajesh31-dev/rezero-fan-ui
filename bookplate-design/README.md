# Bookplate Design

![Existing authorized source illustration](assets/bookplate-design.webp)

Design a fictional decorative bookplate with a live border, emblem and editable label.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native title mirrored literal text, symbol select sets emblem text, frame select inline borderStyle only. No automatic validation, empty allowed. Decorative bookplate, not credential/seal or actual official mark; no export.

Literal text plate plus decorative symbol and border.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](bookplate-design.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=45 |
| `#symbol` | `HTMLSelectElement` |  |
| `#frame` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#label` | `HTMLElement` |  |
| `#emblem` | `HTMLSpanElement` |  |
| `#plate` | `HTMLDivElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-bookplate-design@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign journal, paper and decorative models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/bookplate-design-v0.1.0/brajesh31-dev-rezero-bookplate-design-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
