# Contributing

The collection welcomes independently useful improvements to controls, accessibility, documentation, visual consistency and testing.

1. Confirm a real problem in the current main-branch version, and use fictional test data.
2. Describe the interaction or documentation change. Preserve the unofficial fan-project attribution and original-code-only license.
3. Work in a local checkout (or contributor fork), keeping the upstream repository's single `main` branch. Each commit must change exactly one genuine path. Avoid generated padding, mechanical duplicates or rewriting history.
4. Run the component-specific browser scenario and applicable gallery, local archive-install and Pages verification. Document actual output, not just completion of a command.
5. Provide exact reproduction and verification results in the pull request. Independent review is required where applicable; do not self-approve or bypass protections.

Work from [design](DESIGN.md), the component's current standalone README and the actual source in its own folder. Run `node tools/verify-all.cjs` with the approved browser runtime available and `bash tools/verify-pack.sh` for clean offline local archives. If a dependency or browser download fails, report the blocker; never silently skip a meaningful gate. Preserve existing native interaction and accessible names, explicit disabled states and keyboard behavior. Do not combine independent page scripts into a single document with conflicting IDs. The original illustrations remain outside MIT terms and illustrated archives must not be published to a registry. For security findings, follow [private reporting](SECURITY.md).


For the Journal retain full invariant suite: boundary focus, blank name no-op, append-only snapshots with correct parent, restore/Undo distinct, literal name text and second-document isolation. No new artwork/runtime modification to force eligibility. Garden Routes purely symbolic preset paths, Place Cards host neutral values, no real records/travel/booking. Verify source and strict installed/archive checks independently, actual path/byte evidence, not source fallback. 24 eligible generic JS/CSS plus umbrella, hold Retrospective Journal. No HTML/art/neutral replacements/new types/examples/media in strict payload and no npm staging now. See [Packages](docs/PACKAGES.md), [Accessibility](docs/ACCESSIBILITY.md).
