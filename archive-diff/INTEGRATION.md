# Integrating Archive Diff

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-archive-diff@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](archive-diff.css) and deferred [classic script](archive-diff.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#old` | `HTMLSelectElement` |  |
| `#new` | `HTMLSelectElement` |  |

Two native version selectors compare three fixed invented lists: added in later but absent earlier, removed vice versa, shared intersection in earlier order. Changes is sum added+removed, not count shared. Same version yields zero changes. No actual archive revisions, official records or travel.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
