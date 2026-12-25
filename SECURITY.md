# Security policy

## Supported versions

The source manifests currently identify 0.1.0. The default branch is `main`; assess fixes against its current source and tests. At this baseline, no public release or registry distribution is verified; the local illustrated packages are not public code-only packages.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/rezero-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. Use the actual [source browser runner](tools/verify-all.cjs), [component tests](tools/test-components.cjs), [gallery tests](tools/test-gallery.cjs) and [offline package check](tools/verify-pack.sh). A successful CodeQL analysis is not a count of unresolved alerts. Keep available alerting and private-reporting protections enabled; do not suppress or dismiss findings to obtain a clean status.
