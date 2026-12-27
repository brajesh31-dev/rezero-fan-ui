# Retrospective Journal

![Existing authorized source illustration](assets/retrospective-journal.webp)

Reorder illustrated peaceful schedule cards, save named snapshots, restore earlier branches and undo the last change without deleting saved history.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four immutable task IDs in local order. Move adjacent swaps, saves current order/active version in undo history, disables boundaries. Save trimmed nonempty synthetic snapshot creates monotonically numbered version with parent active and copied order; Restore copies selected version, records previous state. Undo restores order/active only, never removes saved branches. Branch select tracks active on draw; choosing alone does not restore. Existing invariant tests unchanged. Named runtime and CSS portrait WebP held source-only. No real people, scheduling or records.

Four ordered task cards and retained version history.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](retrospective-journal.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#save` | `HTMLButtonElement` |  |
| `#branch` | `HTMLSelectElement` |  |
| `#restore` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#history` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Held source-only because fixed franchise names in runtime and CSS WebP sprite coupling. No new strict package coordinate; source/gallery preserved.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign journal, paper and decorative models only.
