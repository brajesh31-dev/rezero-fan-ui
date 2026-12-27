# Bouquet Balance

![Existing authorized source illustration](assets/bouquet-balance.webp)

Adjust a fictional flower arrangement by three flower counts and view live proportions and total.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Three native ranges 0–8 produce decorative repeated flower glyphs by category and sum total. Summary preserves category counts in source order. Zero yields no glyphs but valid zero text. No botanical identification, horticulture, production or export.

Decorative repeated floral symbols and numerical total.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](bouquet-balance.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=8 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=8 |
| `#c` | `HTMLInputElement` | type=range, min=0, max=8 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#bouquet` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-bouquet-balance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign journal, paper and decorative models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/bouquet-balance-v0.1.0/brajesh31-dev-rezero-bouquet-balance-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
