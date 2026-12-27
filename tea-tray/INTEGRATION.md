# Integrating Tea Tray

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-tea-tray@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](tea-tray.css) and deferred [classic script](tea-tray.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pattern` | `HTMLSelectElement` |  |
| `#tray` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Eight decorative cup slots empty. Click empty sets selected porcelain, occupied clears rather than replace; change type clear then fill. Duplicate patterns valid, Reset clears all. Summary number empty, not occupied. No real beverage preparation, serving, purchase or order.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
