# Borrowing Due

![Existing authorized source illustration](assets/borrowing-due.webp)

Calculate a fictional due date from the borrowing date and loan duration in days.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native date parsed UTC midnight and range duration added in fixed days. Blank date sets Choose date before updating span, previous span can stay stale. Valid date restores due and span. Fictional date arithmetic, no actual borrowing, reminder, calendar or personal record.

Two textual date arithmetic outputs.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](borrowing-due.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#date` | `HTMLInputElement` | type=date |
| `#duration` | `HTMLInputElement` | type=range, min=1, max=30 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#due` | `HTMLParagraphElement` |  |
| `#span` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-borrowing-due@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign journal, paper and decorative models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/borrowing-due-v0.1.0/brajesh31-dev-rezero-borrowing-due-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
