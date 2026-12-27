# Integrating Terrace Planter

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-terrace-planter@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](terrace-planter.css) and deferred [classic script](terrace-planter.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flower` | `HTMLSelectElement` |  |
| `#planters` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Six decorative slots. Click empty writes chosen invented flower; occupied clears irrespective of current selection. To change flower clear then fill. Duplicate colors allowed, reset empties all. No real horticulture, plant identification, physical advice or actual terrace.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
