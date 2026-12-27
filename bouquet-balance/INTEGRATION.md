# Integrating Bouquet Balance

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-bouquet-balance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](bouquet-balance.css) and deferred [classic script](bouquet-balance.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=8 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=8 |
| `#c` | `HTMLInputElement` | type=range, min=0, max=8 |

Three native ranges 0–8 produce decorative repeated flower glyphs by category and sum total. Summary preserves category counts in source order. Zero yields no glyphs but valid zero text. No botanical identification, horticulture, production or export.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
