# Integrating Borrowing Due

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-borrowing-due@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](borrowing-due.css) and deferred [classic script](borrowing-due.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#date` | `HTMLInputElement` | type=date |
| `#duration` | `HTMLInputElement` | type=range, min=1, max=30 |

Native date parsed UTC midnight and range duration added in fixed days. Blank date sets Choose date before updating span, previous span can stay stale. Valid date restores due and span. Fictional date arithmetic, no actual borrowing, reminder, calendar or personal record.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
