# Integrating Calendar Compare

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/rezero-calendar-compare@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract, load [CSS](calendar-compare.css) and deferred [classic script](calendar-compare.js) once after nodes exist. Isolate in dedicated document/iframe; duplicate same-page IDs unsupported. No runtime imports or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#start` | `HTMLInputElement` | type=date |
| `#end` | `HTMLInputElement` | type=date |

Native selected dates parsed UTC midnight; absolute day difference and earlier/apart, week quotient/remainder. Renders only distinct endpoint months in input order, not intervening months; same date selected marker both. Invalid blank clears days/weeks/month cards, no stale calendar. Fictional arithmetic, not actual scheduling/timezone.

Host persistence and external actions outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
