# Archive Diff

![Existing authorized source illustration](assets/archive-diff.webp)

Compare two fictional archive snapshots and display added, removed and shared items.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two native version selectors compare three fixed invented lists: added in later but absent earlier, removed vice versa, shared intersection in earlier order. Changes is sum added+removed, not count shared. Same version yields zero changes. No actual archive revisions, official records or travel.

Three added/removed/shared cards.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](archive-diff.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#old` | `HTMLSelectElement` |  |
| `#new` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#diff` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-archive-diff@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign journal, paper and decorative models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/archive-diff-v0.1.0/brajesh31-dev-rezero-archive-diff-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
