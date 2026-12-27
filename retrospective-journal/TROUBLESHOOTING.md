# Troubleshooting Retrospective Journal

| Symptom | Review |
|---|---|
| Initial model missing | Check [markup](index.html), [script](retrospective-journal.js) and load order. |
| Property assignment no effect | Dispatch actual wired native event rather than assignment only. |
| Model state unexpected | Four immutable task IDs in local order. Move adjacent swaps, saves current order/active version in undo history, disables boundaries. Save trimmed nonempty synthetic snapshot creates monotonically numbered version with parent active and copied order; Restore copies selected version, records previous state. Undo restores order/active only, never removes saved branches. Branch select tracks active on draw; choosing alone does not restore. Existing invariant tests unchanged. Named runtime and CSS portrait WebP held source-only. No real people, scheduling or records. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration distinct from strict package. |

Report revision, browser, viewport, native actions and expected/observed text using only synthetic benign values. [Testing](TESTING.md)
