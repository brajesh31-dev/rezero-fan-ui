# Integrating Hour Cards

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-hour-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](hour-cards.css) and deferred [classic script](hour-cards.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#activity` | `HTMLInputElement` | maxlength=35 |
| `#start` | `HTMLSelectElement` |  |
| `#duration` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#entries` | `HTMLDivElement` |  |

Eight invented hours 9–16, new activity trimmed nonempty and start/duration selected, end<=17; strict overlap rejects intersecting ranges, touching endpoints allowed. Add appends and Remove splices exact row; duplicates allowed if nonoverlap. Invalid status may persist after accepted change. No real booking/scheduling or services.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
