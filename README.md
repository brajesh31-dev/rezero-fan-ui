# Re:ZERO -Starting Life in Another World- — Unofficial Twilight Estate Archive

![Original unofficial twilight estate-library illustration](art/diary-cover.webp)

**25 standalone browser controls · 26 existing original fan-inspired illustrations · zero production runtime dependencies**

[Live gallery](https://brajesh31-dev.github.io/rezero-fan-ui/) · [Repository](https://github.com/brajesh31-dev/rezero-fan-ui) · [Baseline source verification](https://github.com/brajesh31-dev/rezero-fan-ui/actions/runs/51341406566)

25 independent functional fictional estate archive, garden, travel, library and decorative puzzle instruments. Inspired by [Re:ZERO -Starting Life in Another World-](https://re-zero-anime.jp/tv/character/) Season 4, winner of [Anime Trending Spring 2026 Anime of the Season](https://www.animetrending.com/ata/seasonal/winners/spring-2026). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

## Contents

- [Explore the estate archive](#explore-the-estate-archive)
- [Run locally](#run-locally)
- [Component catalog](#component-catalog)
- [Local installation commands](#local-installation-commands)
- [Architecture and integration](#architecture-and-integration)
- [Interaction and accessibility](#interaction-and-accessibility)
- [Verification and deployment](#verification-and-deployment)
- [Security, data and rights](#security-data-and-rights)
- [Support and contributing](#support-and-contributing)

## Explore the estate archive

![Retrospective Journal original illustrated scene](retrospective-journal/assets/retrospective-journal.webp)

The twilight blue-purple, silver, ivory and antique-brass palette frames a fictional estate library and peaceful journal. Art is the illustrated context for the actual working controls, not a substitute for interaction. The gallery offers category filters, a search field and a same-origin iframe preview with a link to the full standalone page. Open the full standalone page when inspecting its own native controls without surrounding gallery layout.

Begin with [Retrospective Journal](retrospective-journal/index.html). In the default schedule, activate the named Move Subaru later button with Enter; Terrace flowers becomes the first card and focus remains on the moved action. Save the default plan and the summary reads V1 with two saved records. Restore V0, enter the name Library branch, save again, and inspect the latest history entry's parent V0. Undo moves the active state back to V0 while the three saved snapshots remain. The historical browser fixture explicitly checks these transitions; reload is not a durable storage guarantee. This is a local fictional schedule, not an actual planning service.

Next, try [Archive Diff](archive-diff/index.html). Select Evening as the new snapshot and inspect the four changes, rather than treating a visual highlight as evidence of a result. Try [Calendar Compare](calendar-compare/index.html) with 2028-02-28 and 2028-03-01: these dates are two days apart across the leap day. Changing the second date to 2028-02-27 produces one day earlier. Both scenarios are covered by the existing source fixture, including calendar rendering and selected dates.

## Run locally

Clone the repository and run a local static server; the controls themselves have no runtime npm dependencies.

```sh
git clone https://github.com/brajesh31-dev/rezero-fan-ui.git
cd rezero-fan-ui
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` for the gallery or a component folder such as `http://127.0.0.1:8000/retrospective-journal/` for a standalone page. No sign-in or remote service is required for these demonstrations. Stop the server when finished. Serve only the intended checkout; do not put credentials, unrelated local files or personal records in the served directory. Keep the component's relative stylesheet, JavaScript and assets together.

## Component catalog

- [Retrospective Journal](retrospective-journal/): Reorder illustrated peaceful schedule cards, save named snapshots, restore earlier branches and undo the last change without deleting saved history.
- [Archive Diff](archive-diff/): Compare two fictional archive snapshots and display added, removed and shared items.
- [Calendar Compare](calendar-compare/): Compare two fictional travel dates with the exact elapsed days and overlapping month view.
- [Hour Cards](hour-cards/): Allocate a peaceful fictional day into hour blocks, show overlap and remove bookings.
- [Memory Journal](memory-journal/): Write fictional estate notes, keep them in chronological order and download a local plain text journal.
- [Library Catalog](library-catalog/): Filter fictional estate library titles by genre and publication era, and see the exact match count.
- [Spine Sort](spine-sort/): Sort colorful fictional book spines by height or alphabetical title; change the display direction.
- [Borrowing Due](borrowing-due/): Calculate a fictional due date from the borrowing date and loan duration in days.
- [Cabinet Allocation](cabinet-allocation/): Assign one fictional scroll to any empty cabinet slot, reject duplicate storage, and release slots.
- [Bookplate Design](bookplate-design/): Design a fictional decorative bookplate with a live border, emblem and editable label.
- [Terrace Planter](terrace-planter/): Place fictional decorative flowers in six terrace planters; update color pattern and clear each position.
- [Tea Tray](tea-tray/): Arrange fictional decorative cups on a tray, choose a porcelain motif, and count empty positions.
- [Bouquet Balance](bouquet-balance/): Adjust a fictional flower arrangement by three flower counts and view live proportions and total.
- [Garden Routes](garden-routes/): Compare fictional estate garden routes by preset walking distance, including a user-chosen stop.
- [Pressed Flower](pressed-flower/): Make a decorative pressed-flower page with adjustable petals, leaf placement and color.
- [Travel Packing](travel-packing/): Allocate fictional luggage points across sample travel belongings while preserving a maximum capacity.
- [Itinerary Clock](itinerary-clock/): Calculate a fictional trip arrival from departure, travel duration and selected stop time.
- [Guest Table](guest-table/): Divide fictional guests evenly between tables, with leftover guests assigned one at a time.
- [Place Cards](place-cards/): Assign fictional estate guests to numbered place cards, reject duplicate names and release places.
- [Ribbon Rosette](ribbon-rosette/): Build a decorative ribbon rosette by varying loops, length and alternating color.
- [Constellation Chart](constellation-chart/): Connect decorative fictional stars without duplicating a connection, and undo the most recent line.
- [Stained Glass](stained-glass/): Color individual geometric window cells using a palette, mirror each stroke optionally and undo.
- [Pattern Cards](pattern-cards/): Select the missing symbol in a decorative repeating card sequence and get a deterministic result.
- [Star Calendar](star-calendar/): Toggle decorative stars in a 3×3 calendar cross puzzle; pressing one square flips its orthogonal neighbors.
- [Charm Matching](charm-matching/): Reveal decorative charm cards in pairs, match four symbols and reset or hide unmatched cards.

## Local installation commands

These are the actual package names and local packaging commands from the 25 current manifests. The packages are historical illustrated local archives, **not verified public GitHub Packages or npmjs packages**. Do not publish them to a registry: their artwork is not licensed by the software MIT terms. For individual use, `npm pack` creates an archive in the working directory; install that exact local archive in a separate consumer project using `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. The offline installation is not a registry download.

| Component | Local manifest name and version | Build local archive from checkout root |
| --- | --- | --- |
| [Retrospective Journal](retrospective-journal/index.html) | `@brajesh31-dev/rezero-retrospective-journal@0.1.0` | `npm pack ./retrospective-journal --offline --ignore-scripts` |
| [Archive Diff](archive-diff/index.html) | `@brajesh31-dev/rezero-archive-diff@0.1.0` | `npm pack ./archive-diff --offline --ignore-scripts` |
| [Calendar Compare](calendar-compare/index.html) | `@brajesh31-dev/rezero-calendar-compare@0.1.0` | `npm pack ./calendar-compare --offline --ignore-scripts` |
| [Hour Cards](hour-cards/index.html) | `@brajesh31-dev/rezero-hour-cards@0.1.0` | `npm pack ./hour-cards --offline --ignore-scripts` |
| [Memory Journal](memory-journal/index.html) | `@brajesh31-dev/rezero-memory-journal@0.1.0` | `npm pack ./memory-journal --offline --ignore-scripts` |
| [Library Catalog](library-catalog/index.html) | `@brajesh31-dev/rezero-library-catalog@0.1.0` | `npm pack ./library-catalog --offline --ignore-scripts` |
| [Spine Sort](spine-sort/index.html) | `@brajesh31-dev/rezero-spine-sort@0.1.0` | `npm pack ./spine-sort --offline --ignore-scripts` |
| [Borrowing Due](borrowing-due/index.html) | `@brajesh31-dev/rezero-borrowing-due@0.1.0` | `npm pack ./borrowing-due --offline --ignore-scripts` |
| [Cabinet Allocation](cabinet-allocation/index.html) | `@brajesh31-dev/rezero-cabinet-allocation@0.1.0` | `npm pack ./cabinet-allocation --offline --ignore-scripts` |
| [Bookplate Design](bookplate-design/index.html) | `@brajesh31-dev/rezero-bookplate-design@0.1.0` | `npm pack ./bookplate-design --offline --ignore-scripts` |
| [Terrace Planter](terrace-planter/index.html) | `@brajesh31-dev/rezero-terrace-planter@0.1.0` | `npm pack ./terrace-planter --offline --ignore-scripts` |
| [Tea Tray](tea-tray/index.html) | `@brajesh31-dev/rezero-tea-tray@0.1.0` | `npm pack ./tea-tray --offline --ignore-scripts` |
| [Bouquet Balance](bouquet-balance/index.html) | `@brajesh31-dev/rezero-bouquet-balance@0.1.0` | `npm pack ./bouquet-balance --offline --ignore-scripts` |
| [Garden Routes](garden-routes/index.html) | `@brajesh31-dev/rezero-garden-routes@0.1.0` | `npm pack ./garden-routes --offline --ignore-scripts` |
| [Pressed Flower](pressed-flower/index.html) | `@brajesh31-dev/rezero-pressed-flower@0.1.0` | `npm pack ./pressed-flower --offline --ignore-scripts` |
| [Travel Packing](travel-packing/index.html) | `@brajesh31-dev/rezero-travel-packing@0.1.0` | `npm pack ./travel-packing --offline --ignore-scripts` |
| [Itinerary Clock](itinerary-clock/index.html) | `@brajesh31-dev/rezero-itinerary-clock@0.1.0` | `npm pack ./itinerary-clock --offline --ignore-scripts` |
| [Guest Table](guest-table/index.html) | `@brajesh31-dev/rezero-guest-table@0.1.0` | `npm pack ./guest-table --offline --ignore-scripts` |
| [Place Cards](place-cards/index.html) | `@brajesh31-dev/rezero-place-cards@0.1.0` | `npm pack ./place-cards --offline --ignore-scripts` |
| [Ribbon Rosette](ribbon-rosette/index.html) | `@brajesh31-dev/rezero-ribbon-rosette@0.1.0` | `npm pack ./ribbon-rosette --offline --ignore-scripts` |
| [Constellation Chart](constellation-chart/index.html) | `@brajesh31-dev/rezero-constellation-chart@0.1.0` | `npm pack ./constellation-chart --offline --ignore-scripts` |
| [Stained Glass](stained-glass/index.html) | `@brajesh31-dev/rezero-stained-glass@0.1.0` | `npm pack ./stained-glass --offline --ignore-scripts` |
| [Pattern Cards](pattern-cards/index.html) | `@brajesh31-dev/rezero-pattern-cards@0.1.0` | `npm pack ./pattern-cards --offline --ignore-scripts` |
| [Star Calendar](star-calendar/index.html) | `@brajesh31-dev/rezero-star-calendar@0.1.0` | `npm pack ./star-calendar --offline --ignore-scripts` |
| [Charm Matching](charm-matching/index.html) | `@brajesh31-dev/rezero-charm-matching@0.1.0` | `npm pack ./charm-matching --offline --ignore-scripts` |

The umbrella manifest is `@brajesh31-dev/rezero-fan-ui@0.1.0`; run `npm pack . --offline --ignore-scripts` for its illustrated local archive. Use `bash tools/verify-pack.sh` to validate clean offline installs from temporary directories, including the package manifest, each component's HTML/CSS/JS and original artwork. The historical passing CI run verified these local packages, not registry uploads. Future code-only packages must be staged separately and verified to omit fan artwork before publication; this document does not assert such a publication exists.

## Architecture and integration

The source layout is deliberately simple. Root `index.html` loads [gallery.css](gallery.css) and [gallery.js](gallery.js). Each standalone directory owns its own HTML page, stylesheet, script, README, manifest, license and illustrated asset. The local gallery iframe navigates to the component's own page so its document IDs and state do not collide with those of another component. The original controls are native browser pages, not a promise of custom-element APIs or typed JavaScript exports. Keep the existing standalone document isolation if embedding the current edition.

For a product prototype, link to a standalone page or place a trusted same-origin page in a labeled iframe with sufficient vertical space. Do not expose arbitrary external URL input to the preview. Treat the component's displayed results as local demonstration state; connect your own host-side application logic explicitly rather than assuming persistence, network events or authentication.

Start an independent integration from its component README and actual HTML/JavaScript. Confirm its native control labels, initial data, valid ranges and rendered output before adapting it. Keep data and rendered values separate; prefer text nodes and bounded numerical values. If a future component API is introduced, document actual attributes, setters, events, slots and lifecycle contracts rather than retroactively claiming the current standalone pages implement them.

## Interaction and accessibility

Choose a component by the user outcome, not only its illustration. The archive combines direct editing and version navigation, filtering and sorting, finite arrangement controls, bounded numerical calculations and reversible visual puzzles. For every interaction, check the real state transition and visible feedback. For example, a selected cabinet item must not occupy two slots, and a repeated constellation edge is not a second unique connection.

The existing gallery test runs at 930, 390 and 320 CSS pixels; the narrowest case requests reduced motion. It verifies card count, image loading, no horizontal document overflow, actual search/filter behavior and preview selection. Component tests exercise real native controls with Playwright. Use keyboard navigation and visible focus, inspect the accessible control name, check expected disabled/boundary behavior, and confirm information is conveyed by text as well as decorative color. Test keyboard, pointer or touch as applicable in the intended host layout. Existing browser tests are meaningful evidence, but do not amount to a blanket WCAG compliance claim. Report a reproducible focus, label, contrast, motion, or viewport problem instead of weakening the test.

## Verification and deployment

The existing workflow is [Verify and deploy ReZERO Fan UI](.github/workflows/gallery.yml). The pinned baseline source passed both browser and gallery checks and the clean local archive-install step in [run 51341406566](https://github.com/brajesh31-dev/rezero-fan-ui/actions/runs/51341406566), followed by a successful Pages deployment. [CodeQL Setup run 51499882737](https://github.com/brajesh31-dev/rezero-fan-ui/actions/runs/51499882737) completed successfully on the same baseline. A successful CodeQL run is not a verified count of open security alerts.

Run the source verification with an already available approved Playwright installation:

```sh
node tools/verify-all.cjs
bash tools/verify-pack.sh
```

CI uses a separately installed pinned Playwright 1.56.0 runtime and its official Chromium shell. If the browser cannot be installed or launched, report that limitation instead of claiming an interaction test passed. The combined runner invokes [component tests](tools/test-components.cjs) and [gallery tests](tools/test-gallery.cjs); the existing workflow validates 26 HTML pages and 26 WebP assets in the assembled artifact. Preserve these meaningful checks when editing. Pages deployment runs only from main after verification; a source commit alone is not proof of deployment.

## Security, data and rights

Use fictional input. Journal exports are local downloads triggered by the user, not network uploads. The project is not a secure document vault, a scheduling backend, a clinical or personal-profile assessment, a merchant or a travel service. Do not supply private records. The original local components use no production npm dependencies; the development browser runtime must still be maintained and assessed against current advisories. Do not treat zero runtime dependencies or a successful scanner run as a security certification.

This is an unofficial fan project. The [license](LICENSE) covers original software only; the anime property, character identity, names and marks remain with their holders. Existing illustrations are original generated fan-inspired works according to the project's documented provenance; they are not included under the software license. Do not redistribute the illustrated archives to public package registries or copy official media. Keep attribution and documentation honest.

## Support and contributing

Read [design](DESIGN.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md), [security reporting](SECURITY.md) and [code of conduct](CODE_OF_CONDUCT.md). Use the [issue tracker](https://github.com/brajesh31-dev/rezero-fan-ui/issues/new/choose) for reproducible non-sensitive issues. Include the exact component, source revision, browser and viewport, native action, expected/actual output and whether keyboard operation differs. Security findings belong in a private report, not a public exploit description.

One genuine path per commit, preserve original design and functioning controls, avoid fake change counts or generated padding, and seek independent review where required. Use the current source, not an unverified private draft, to decide what is live.
