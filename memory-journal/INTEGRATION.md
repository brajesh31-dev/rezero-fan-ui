# Integrating Memory Journal

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-memory-journal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](memory-journal.css) and deferred [classic script](memory-journal.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

Add trims title/body, both required, duplicates allowed, fields retained; Remove splices selected index, numbering recalculates. Export enabled nonempty, actual handler writes current titles and bodies as local estate-journal.txt; fixture never downloads. No personal memories, medical or real records.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
