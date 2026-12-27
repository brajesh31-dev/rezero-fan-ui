# Re:ZERO -Starting Life in Another World- — Unofficial Twilight Estate Archive

![Original unofficial twilight estate-library illustration](art/diary-cover.webp)

**25 standalone browser controls · 26 existing original fan-inspired illustrations · zero production runtime dependencies**

[Live gallery](https://brajesh31-dev.github.io/rezero-fan-ui/) · [Repository](https://github.com/brajesh31-dev/rezero-fan-ui) · [Baseline source verification](https://github.com/brajesh31-dev/rezero-fan-ui/actions/runs/51341406566)

25 independent functional fictional estate archive, garden, travel, library and decorative puzzle instruments. Inspired by [Re:ZERO -Starting Life in Another World-](https://re-zero-anime.jp/tv/character/) Season 4, winner of [Anime Trending Spring 2026 Anime of the Season](https://www.animetrending.com/ata/seasonal/winners/spring-2026). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

## Contents

- [Explore the estate archive](#explore-the-estate-archive)
- [Run locally](#run-locally)
- [Component catalog](#component-catalog)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Local installation commands](#local-installation-commands)
- [Strict package inventory](docs/PACKAGES.md)
- [Verified strict code-only edition](#verified-strict-code-only-edition)
- [Architecture and integration](#architecture-and-integration)
- [Interaction and accessibility](#interaction-and-accessibility)
- [Verification and deployment](#verification-and-deployment)
- [Security, data and rights](#security-data-and-rights)
- [Support and contributing](#support-and-contributing)

## Explore the estate archive

![Retrospective Journal original illustrated scene](retrospective-journal/assets/retrospective-journal.webp)

The twilight blue-purple, silver, ivory and antique-brass palette frames a fictional estate library and peaceful journal. Art is the illustrated context for the actual working controls, not a substitute for interaction. The gallery offers category filters, a search field and a same-origin iframe preview with a link to the full standalone page. Open the full standalone page when inspecting its own native controls without surrounding gallery layout.

Begin with [Retrospective Journal](retrospective-journal/index.html). In the default schedule, activate the first schedule card’s Move later button with Enter; Terrace flowers becomes the first card and focus remains on the moved action. Save the default plan and the summary reads V1 with two saved records. Restore V0, enter the name Library branch, save again, and inspect the latest history entry's parent V0. Undo moves the active state back to V0 while the three saved snapshots remain. The historical browser fixture explicitly checks these transitions; reload is not a durable storage guarantee. This is a local fictional schedule, not an actual planning service.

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

All original standalone source and 26 existing illustration references remain. The original local manifests are illustrated packages, not public availability. Verified GitHub strict v0.1.0 holds Retrospective Journal intact because its named runtime and fixed CSS artwork depend on original source. Place Cards runtime is generic but host must supply neutral options rather than reproducing named source HTML values.

| Chapter | Source and existing illustration | Local model | Verified GitHub code-only |
|---|---|---|---|
| Archive | ![Existing Retrospective Journal illustration](retrospective-journal/assets/retrospective-journal.webp) [Retrospective Journal](retrospective-journal/) | Reorder illustrated peaceful schedule cards, save named snapshots, restore earlier branches and undo the last change without deleting saved history. | Source-only (fixed artwork and names) |
| Archive | ![Existing Archive Diff illustration](archive-diff/assets/archive-diff.webp) [Archive Diff](archive-diff/) | Compare two fictional archive snapshots and display added, removed and shared items. | @brajesh31-dev/rezero-archive-diff@0.1.0 (GitHub verified) |
| Archive | ![Existing Calendar Compare illustration](calendar-compare/assets/calendar-compare.webp) [Calendar Compare](calendar-compare/) | Compare two fictional travel dates with the exact elapsed days and overlapping month view. | @brajesh31-dev/rezero-calendar-compare@0.1.0 (GitHub verified) |
| Archive | ![Existing Hour Cards illustration](hour-cards/assets/hour-cards.webp) [Hour Cards](hour-cards/) | Allocate a peaceful fictional day into hour blocks, show overlap and remove bookings. | @brajesh31-dev/rezero-hour-cards@0.1.0 (GitHub verified) |
| Archive | ![Existing Memory Journal illustration](memory-journal/assets/memory-journal.webp) [Memory Journal](memory-journal/) | Write fictional estate notes, keep them in insertion order and download a local plain text journal. | @brajesh31-dev/rezero-memory-journal@0.1.0 (GitHub verified) |
| Library | ![Existing Library Catalog illustration](library-catalog/assets/library-catalog.webp) [Library Catalog](library-catalog/) | Filter fictional estate library titles by genre and publication era, and see the exact match count. | @brajesh31-dev/rezero-library-catalog@0.1.0 (GitHub verified) |
| Library | ![Existing Spine Sort illustration](spine-sort/assets/spine-sort.webp) [Spine Sort](spine-sort/) | Sort colorful fictional book spines by height or alphabetical title; change the display direction. | @brajesh31-dev/rezero-spine-sort@0.1.0 (GitHub verified) |
| Library | ![Existing Borrowing Due illustration](borrowing-due/assets/borrowing-due.webp) [Borrowing Due](borrowing-due/) | Calculate a fictional due date from the borrowing date and loan duration in days. | @brajesh31-dev/rezero-borrowing-due@0.1.0 (GitHub verified) |
| Library | ![Existing Cabinet Allocation illustration](cabinet-allocation/assets/cabinet-allocation.webp) [Cabinet Allocation](cabinet-allocation/) | Assign one fictional scroll to any empty cabinet slot, reject duplicate storage, and release slots. | @brajesh31-dev/rezero-cabinet-allocation@0.1.0 (GitHub verified) |
| Library | ![Existing Bookplate Design illustration](bookplate-design/assets/bookplate-design.webp) [Bookplate Design](bookplate-design/) | Design a fictional decorative bookplate with a live border, emblem and editable label. | @brajesh31-dev/rezero-bookplate-design@0.1.0 (GitHub verified) |
| Garden | ![Existing Terrace Planter illustration](terrace-planter/assets/terrace-planter.webp) [Terrace Planter](terrace-planter/) | Place fictional decorative flowers in six terrace planters; update color pattern and clear each position. | @brajesh31-dev/rezero-terrace-planter@0.1.0 (GitHub verified) |
| Garden | ![Existing Tea Tray illustration](tea-tray/assets/tea-tray.webp) [Tea Tray](tea-tray/) | Arrange fictional decorative cups on a tray, choose a porcelain motif, and count empty positions. | @brajesh31-dev/rezero-tea-tray@0.1.0 (GitHub verified) |
| Garden | ![Existing Bouquet Balance illustration](bouquet-balance/assets/bouquet-balance.webp) [Bouquet Balance](bouquet-balance/) | Adjust a fictional flower arrangement by three flower counts and view live proportions and total. | @brajesh31-dev/rezero-bouquet-balance@0.1.0 (GitHub verified) |
| Garden | ![Existing Garden Routes illustration](garden-routes/assets/garden-routes.webp) [Garden Routes](garden-routes/) | Compare preset paths in a four-node toy drawing; geometric sum is labeled fictional paces, not real route or distance. | @brajesh31-dev/rezero-garden-routes@0.1.0 (GitHub verified) |
| Garden | ![Existing Pressed Flower illustration](pressed-flower/assets/pressed-flower.webp) [Pressed Flower](pressed-flower/) | Make a decorative pressed-flower page with adjustable petals, leaf placement and color. | @brajesh31-dev/rezero-pressed-flower@0.1.0 (GitHub verified) |
| Travel | ![Existing Travel Packing illustration](travel-packing/assets/travel-packing.webp) [Travel Packing](travel-packing/) | Allocate fictional luggage points across sample travel belongings while preserving a maximum capacity. | @brajesh31-dev/rezero-travel-packing@0.1.0 (GitHub verified) |
| Travel | ![Existing Itinerary Clock illustration](itinerary-clock/assets/itinerary-clock.webp) [Itinerary Clock](itinerary-clock/) | Calculate a fictional trip arrival from departure, travel duration and selected stop time. | @brajesh31-dev/rezero-itinerary-clock@0.1.0 (GitHub verified) |
| Travel | ![Existing Guest Table illustration](guest-table/assets/guest-table.webp) [Guest Table](guest-table/) | Divide fictional guests evenly between tables, with leftover guests assigned one at a time. | @brajesh31-dev/rezero-guest-table@0.1.0 (GitHub verified) |
| Travel | ![Existing Place Cards illustration](place-cards/assets/place-cards.webp) [Place Cards](place-cards/) | Generic named place-slot assignment and release with duplicate detection; host supplies neutral fictional options. | @brajesh31-dev/rezero-place-cards@0.1.0 (GitHub verified) |
| Travel | ![Existing Ribbon Rosette illustration](ribbon-rosette/assets/ribbon-rosette.webp) [Ribbon Rosette](ribbon-rosette/) | Build a decorative ribbon rosette by varying loops, length and alternating color. | @brajesh31-dev/rezero-ribbon-rosette@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Constellation Chart illustration](constellation-chart/assets/constellation-chart.webp) [Constellation Chart](constellation-chart/) | Connect decorative fictional stars without duplicating a connection, and undo the most recent line. | @brajesh31-dev/rezero-constellation-chart@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Stained Glass illustration](stained-glass/assets/stained-glass.webp) [Stained Glass](stained-glass/) | Color individual geometric window cells using a palette, mirror each stroke optionally and undo. | @brajesh31-dev/rezero-stained-glass@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Pattern Cards illustration](pattern-cards/assets/pattern-cards.webp) [Pattern Cards](pattern-cards/) | Select the missing symbol in a decorative repeating card sequence and get a deterministic result. | @brajesh31-dev/rezero-pattern-cards@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Star Calendar illustration](star-calendar/assets/star-calendar.webp) [Star Calendar](star-calendar/) | Toggle decorative stars in a 3×3 calendar cross puzzle; pressing one square flips its orthogonal neighbors. | @brajesh31-dev/rezero-star-calendar@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Charm Matching illustration](charm-matching/assets/charm-matching.webp) [Charm Matching](charm-matching/) | Reveal decorative charm cards in pairs, match four symbols and reset or hide unmatched cards. | @brajesh31-dev/rezero-charm-matching@0.1.0 (GitHub verified) |

## Worked chapter recipes

All 25 synthetic expected behaviors below derive from actual source and existing tests, not a newly observed browser pass. No actual bookings, travel, communications, records, files or audio generated in this audit.

| Source | Try | Expected | Model and edge |
|---|---|---|---|
| [Retrospective Journal](retrospective-journal/index.html) | Move first schedule item later with Enter; Save; restore V0; save a sibling and Undo. | Terrace flowers first, V1 · 2 SAVED, then V0 · 3 SAVED. | Working order and active parent are independent of immutable saved history. Boundary keyboard focus, blank save no-op and literal text invariant; held fixed art/names. |
| [Archive Diff](archive-diff/index.html) | Select Evening as new snapshot. | 4 CHANGES, initial diff contains Stars, Journal. | Set difference across fixed fictional lists; not actual document history service. |
| [Calendar Compare](calendar-compare/index.html) | Set 2028-02-28 and 2028-03-01, then second date 2028-02-27. | 2 days apart and two month views, then 1 days earlier and one month. | UTC day difference and highlighted chosen dates; no travel booking or legal deadlines. |
| [Hour Cards](hour-cards/index.html) | Set duration two, Add, select 10 and Add. | 2 HOURS BOOKED; overlap warning. | Half-open model hour intervals and 17:00 boundary; rejection leaves prior model. No actual appointments. |
| [Memory Journal](memory-journal/index.html) | Add default synthetic note; remove it using named row action. | 1 NOTES then 0 NOTES. | Local insertion-ordered title/body records; optional local filename only, no actual export or confidential diary. |
| [Library Catalog](library-catalog/index.html) | Select Stars genre then Ancient era. | 2 TITLES then 1 TITLES. | Intersect fixed list filters, no actual archive lookup. |
| [Spine Sort](spine-sort/index.html) | Sort by height, check Reverse. | Garden first, then Stars first. | Reorder derived shelf projection; no physical shelving. |
| [Borrowing Due](borrowing-due/index.html) | Set synthetic checkout 2028-02-28 and duration two. | 2028-03-01. | UTC calendar arithmetic, no actual borrowing or deadline. |
| [Cabinet Allocation](cabinet-allocation/index.html) | Click empty drawer 1, then empty drawer 2 with same item; click occupied drawer 1. | Duplicate warning, then 0/6 USED. | Unique storage across six paper slots; occupied action releases. No real secured cabinet. |
| [Bookplate Design](bookplate-design/index.html) | Set title Moon library, select moon symbol and dashed frame. | Label Moon library; dashed border style. | Decorative label/frame, not official credential, book ownership proof or actual file. |
| [Terrace Planter](terrace-planter/index.html) | Plant first empty slot, choose rose and plant second, click occupied first. | 2/6 PLANTED then 1/6 PLANTED. | Click occupied clears regardless of selected motif. Decorative virtual planting, not plant care. |
| [Tea Tray](tea-tray/index.html) | Choose first cup and Gold pattern then second cup. | 7 EMPTY after first; second Cup 2: Gold. | Eight-slot toggle and per-slot saved pattern, not actual tea service. |
| [Bouquet Balance](bouquet-balance/index.html) | Set first flower count five. | 11 flowers and eleven spans. | Three decorative counts and proportions, no physical food/plant instruction. |
| [Garden Routes](garden-routes/index.html) | Select alternate cartoon path, then direct option. | Two drawn lines then one; distance labeled fictional paces. | Preset symbolic geometry over fixed four-node drawing, not actual coordinates, route planning or targeting. |
| [Pressed Flower](pressed-flower/index.html) | Set nine petals and uncheck leaves. | Nine petal elements then zero leaf elements. | Decorative composition, not actual botany or preservation. |
| [Travel Packing](travel-packing/index.html) | Add default model item five times; remove first Books row. | 12/12 PACKED with exceeded warning, then 9/12 PACKED. | Fictional points and repeated item tokens; rejected addition leaves total. No actual travel packing or physical safety. |
| [Itinerary Clock](itinerary-clock/index.html) | Enter 23:30, travel45 and stop15. | 00:30 next day. | Modulo-day arithmetic and rollover text, no actual itinerary/timezone prediction. |
| [Guest Table](guest-table/index.html) | Set eleven synthetic guests and three tables. | First table 4, last 3. | Quotient plus remainder distributed at front. No actual reservations, personal records or venue capacity advice. |
| [Place Cards](place-cards/index.html) | Select one neutral host-owned name in empty place 1, repeat in place 2, release place1. | Duplicate warning then 0/5 ASSIGNED. | Generic runtime reads host input; original named HTML options excluded in strict candidate. No real attendees. |
| [Ribbon Rosette](ribbon-rosette/index.html) | Set twelve loops and uncheck alternation. | 12 ellipses; second fill #a38bc8. | Decorative repeated SVG and palette, not physical textile construction. |
| [Constellation Chart](constellation-chart/index.html) | Press Connect twice then Undo. | One line not duplicate; zero after Undo. | Undirected pair uniqueness, same-point rejection; arbitrary decorative coordinates, not astronomy or targeting. |
| [Stained Glass](stained-glass/index.html) | Paint Pane 1 with default mirror enabled; Undo. | 2 COLORED then 0 COLORED. | Paired cell assignment and snapshot undo, no manufacturing or actual glass. |
| [Pattern Cards](pattern-cards/index.html) | Choose moon first; Next; choose star. | Correct then Try again. | Fixed decorative sequence expected-answer check, not profiling or assessment. |
| [Star Calendar](star-calendar/index.html) | Activate Star 5 then Undo. | SOLVED then 5 LIT. | Cross-toggle of center and valid orthogonal neighbors, reversible state, no astronomical claim. |
| [Charm Matching](charm-matching/index.html) | Reveal Charm 1 and Charm 6 then Reset. | 1/4 PAIRS then 0/4 PAIRS. | Fixed decorative card pairs and explicit hide/reset, no gambling. |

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

The umbrella manifest is `@brajesh31-dev/rezero-fan-ui@0.1.0`; run `npm pack . --offline --ignore-scripts` for its illustrated local archive. Use `bash tools/verify-pack.sh` to validate clean offline installs from temporary directories, including the package manifest, each component's HTML/CSS/JS and original artwork. The historical passing CI run verified these local packages, not registry uploads. The separate verified code-only GitHub edition omits artwork; original illustrated local archives remain private manifests.

## Verified strict code-only edition

Exact audited baseline 8ac20fddfea745fbcb812569e0fe14d0b3fd2a5f. Original illustrated local pack commands above retain full source and are not registry distribution. Original 26 manifests retain identities/versions with private guard enabled. No public release or registry visibility confirmed at baseline.

Verified GitHub v0.1.0: 24 generic original JS/CSS pairs plus umbrella @brajesh31-dev/rezero-fan-ui, approved code-focused docs/license/metadata. Retrospective Journal held source/gallery-only because original CSS embeds fixed WebP and JS contains named franchise data. Place Cards generic runtime reads host-owned values; named HTML options excluded from verified code-only archives. Three forms (GitHub organization, personal npm, organization npm) =25 identities each, 75 offline-verified archive variants. Public npm staging deferred.

Exclude all HTML, original/neutral replacement artwork, examples, named source values, new source-side declarations/media/audio/dependencies/tools. All 25 public GitHub versions and named prereleases are separately verified. For actual reviewed local archive, use isolated clean consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Supply compatible labeled native DOM before IIFE, one document per control, own cleared visuals. Exact actual installed JS/CSS responses must match audited code, no source fallback. See [Package inventory](docs/PACKAGES.md) and [Installation](docs/INSTALLATION.md).

## Architecture and integration

The source layout is deliberately simple. Root `index.html` loads [gallery.css](gallery.css) and [gallery.js](gallery.js). Each standalone directory owns its own HTML page, stylesheet, script, README, manifest, license and illustrated asset. The local gallery iframe navigates to the component's own page so its document IDs and state do not collide with those of another component. The original controls are native browser pages, not a promise of custom-element APIs or typed JavaScript exports. Keep the existing standalone document isolation if embedding the current edition.

For a product prototype, link to a standalone page or place a trusted same-origin page in a labeled iframe with sufficient vertical space. Do not expose arbitrary external URL input to the preview. Treat the component's displayed results as local demonstration state; connect your own host-side application logic explicitly rather than assuming persistence, network events or authentication.

```mermaid
flowchart TD
  A[Source gallery] --> B[Search and category]
  B --> C[Independent iframe]
  C --> D[Native control handlers]
  D --> E[Local fictional model]
  E --> F[Text, CSS and decorative SVG]
  E --> G[Snapshot history where applicable]
  H[Strict original-code archive] --> I[Actual installed JS and CSS]
  I --> J[Compatible independent host markup]
  J --> K[Native state and exact response bytes]
```

Start an independent integration from its component README and actual HTML/JavaScript. Confirm its native control labels, initial data, valid ranges and rendered output before adapting it. Keep data and rendered values separate; prefer text nodes and bounded numerical values. If a future component API is introduced, document actual attributes, setters, events, slots and lifecycle contracts rather than retroactively claiming the current standalone pages implement them.

## Interaction and accessibility

Choose a component by the user outcome, not only its illustration. The archive combines direct editing and version navigation, filtering and sorting, finite arrangement controls, bounded numerical calculations and reversible visual puzzles. For every interaction, check the real state transition and visible feedback. For example, a selected cabinet item must not occupy two slots, and a repeated constellation edge is not a second unique connection.

The existing gallery test runs at 930, 390 and 320 CSS pixels; the narrowest case requests reduced motion. It verifies card count, image loading, no horizontal document overflow, actual search/filter behavior and preview selection. Component tests exercise real native controls with Playwright. Use keyboard navigation and visible focus, inspect the accessible control name, check expected disabled/boundary behavior, and confirm information is conveyed by text as well as decorative color. Test keyboard, pointer or touch as applicable in the intended host layout. Existing browser tests are meaningful evidence, but do not amount to a blanket WCAG compliance claim. Report a reproducible focus, label, contrast, motion, or viewport problem instead of weakening the test.

## Verification and deployment

The source baseline workflow is [Verify and deploy ReZERO Fan UI](.github/workflows/gallery.yml). The historical pinned baseline source passed both browser and gallery checks and the clean local archive-install step in [run 51341406566](https://github.com/brajesh31-dev/rezero-fan-ui/actions/runs/51341406566), followed by a successful Pages deployment. [CodeQL Setup run 51499882737](https://github.com/brajesh31-dev/rezero-fan-ui/actions/runs/51499882737) completed successfully on the same baseline. A successful CodeQL run is not a verified count of open security alerts.

Run the source verification with an already available approved Playwright installation:

```sh
node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The historical CI used a separately installed pinned Playwright 1.56.0 runtime and its official Chromium shell. If the browser cannot be installed or launched, report that limitation instead of claiming an interaction test passed. The combined runner invokes [component tests](tools/test-components.cjs) and [gallery tests](tools/test-gallery.cjs); the existing workflow validates 26 HTML pages and 26 WebP assets in the assembled artifact. Preserve these meaningful checks when editing. The separate [journal history invariant test](tools/test-journal-history-invariants.cjs) checks blank save no-op, boundary keyboard focus, exact history/parent state, literal-text rendering and independent document isolation. Retain it in source checks; new strict installed proofs do not include the held journal. The [SEO verifier](tools/verify-seo.cjs) checks existing published-route metadata separately. No new gate result is established by documentation. Pages deployment runs only from main after verification; a source commit alone is not proof of deployment.

## Security, data and rights

Use fictional input. Journal exports are local downloads triggered by the user, not network uploads. The project is not a secure document vault, a scheduling backend, a clinical or personal-profile assessment, a merchant or a travel service. Do not supply private records. The original local components use no production npm dependencies; the development browser runtime must still be maintained and assessed against current advisories. Do not treat zero runtime dependencies or a successful scanner run as a security certification.

This is an unofficial fan project. The [license](LICENSE) covers original software only; the anime property, character identity, names and marks remain with their holders. Existing illustrations are original generated fan-inspired works according to the project's documented provenance; they are not included under the software license. Do not redistribute the illustrated archives to public package registries or copy official media. Strict candidate excludes all art and HTML, source examples and new types. No actual travel/navigation, clinical assessment, bookings, personal record service or protected audio/media. Keep attribution and documentation honest.

## Support and contributing

Read [design](DESIGN.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md), [security reporting](SECURITY.md) and [code of conduct](CODE_OF_CONDUCT.md). Use the [issue tracker](https://github.com/brajesh31-dev/rezero-fan-ui/issues/new/choose) for reproducible non-sensitive issues. Include the exact component, source revision, browser and viewport, native action, expected/actual output and whether keyboard operation differs. Security findings belong in a private report, not a public exploit description.

One genuine path per commit, preserve original design and functioning controls, avoid fake change counts or generated padding, and seek independent review where required. Use the current source, not an unverified private draft, to decide what is live.


## Additional developer guidance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) | Isolated native source/consumer |
| [Packages](docs/PACKAGES.md), [Release](docs/RELEASE.md) | Strict original-code rights and verified gates |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Native behavior, journal history and evidence |
| [Privacy](PRIVACY.md), [Notice](NOTICE.md), [Changelog](CHANGELOG.md) | Synthetic data, rights, historical status |

## Verified distribution

The [release inventory](docs/STAGING-INVENTORY.md) records 25 public GitHub package versions and named prereleases (24 controls plus umbrella) with 75 matching release attachments; 50 npm scope-specific archives are prepared offline, not submitted.

    npm install @brajesh31-dev/rezero-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

### Public versioned downloads

[Umbrella v0.1.0 archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/v0.1.0/brajesh31-dev-rezero-fan-ui-0.1.0.tgz) · [Tea Tray v0.1.0 archive](https://github.com/brajesh31-dev/rezero-fan-ui/releases/download/tea-tray-v0.1.0/brajesh31-dev-rezero-tea-tray-0.1.0.tgz). Both downloaded without authentication, matched their recorded SHA-256, and installed independently in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; use versioned release links rather than Latest for previews.
