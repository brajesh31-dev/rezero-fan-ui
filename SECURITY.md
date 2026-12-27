# Security policy

## Supported versions

The source manifests currently identify 0.1.0. The default branch is `main`; assess fixes against its current source and tests. At this baseline, no public release or registry distribution is verified; the local illustrated packages are not public code-only packages.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/rezero-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. Use the actual [source browser runner](tools/verify-all.cjs), [component tests](tools/test-components.cjs), [gallery tests](tools/test-gallery.cjs) and [offline package check](tools/verify-pack.sh). A successful CodeQL analysis is not a count of unresolved alerts. Keep available alerting and private-reporting protections enabled; do not suppress or dismiss findings to obtain a clean status.


## Strict candidate provenance and local models

Proposed v0.1.0 24 eligible generic original JS/CSS plus umbrella, approved code docs/license/metadata; no HTML, original or neutral replacement art, source examples, named source values, new source declarations/media. Retrospective Journal held fixed WebP CSS and named runtime; Place Cards generic host-owned values, named source HTML excluded. Exact original source/manifests and artwork retained with private guard planned.

Keep literal text rendering and independent journal snapshots; no arbitrary markup, unreviewed persistence or network actions. The journal invariant test asserts no image/script injection in saved labels, append-only history and isolated pages; do not weaken these checks. This is fictional local state, not actual record integrity, privacy vault, clinical guidance, bookings or navigation. Garden Routes and Constellation Chart abstract drawing only.

Verify actual strict tar allowlist, identity/version/exports, source byte matches, digest, clean offline install scripts disabled; browser uses actual installed response paths not source fallback. No actual file output or action executed in governance audit. Source, installed/archive, security/advisory, Pages and external publication proof distinct. Public npm staging deferred; normal owner authorization, scope, quota and visibility before separate publication, no bypass or surprise charges. See [Privacy](PRIVACY.md), [Packages](docs/PACKAGES.md), [Testing](docs/TESTING.md).
