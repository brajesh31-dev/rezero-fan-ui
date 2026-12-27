# Integrating Library Catalog

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-library-catalog@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](library-catalog.css) and deferred [classic script](library-catalog.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#query` | `HTMLInputElement` | type=search |
| `#genre` | `HTMLSelectElement` |  |
| `#era` | `HTMLSelectElement` |  |

Five fixed invented title/genre/era tuples. Query lowercase untrimmed matches title only; genre and era combine AND. All clears selected dimension only, query stays. Zero result valid, order original. No external book lookup, real loan or travel.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
