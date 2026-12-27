# Integrating Spine Sort

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after actual verified publication, visibility and authentication:

```sh
npm install @brajesh31-dev/rezero-spine-sort@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](spine-sort.css) and deferred [classic script](spine-sort.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sort` | `HTMLSelectElement` |  |
| `#reverse` | `HTMLInputElement` | type=checkbox |

Four fixed decorative titles and mock heights. Sort title locale or ascending height; Reverse flips current sorted result independently. Both input/change behavior direct; original data unchanged. No actual books, inventory or measurement guidance.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
