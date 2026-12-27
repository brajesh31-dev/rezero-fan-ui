# Integrating Bookplate Design

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-bookplate-design@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](bookplate-design.css) and deferred [classic script](bookplate-design.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=45 |
| `#symbol` | `HTMLSelectElement` |  |
| `#frame` | `HTMLSelectElement` |  |

Native title mirrored literal text, symbol select sets emblem text, frame select inline borderStyle only. No automatic validation, empty allowed. Decorative bookplate, not credential/seal or actual official mark; no export.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
