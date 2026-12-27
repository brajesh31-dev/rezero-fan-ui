# Troubleshooting Hour Cards

| Symptom | Review |
|---|---|
| Initial model missing | Check [markup](index.html), [script](hour-cards.js) and load order. |
| Property assignment no effect | Dispatch actual wired native event rather than assignment only. |
| Model state unexpected | Eight invented hours 9–16, new activity trimmed nonempty and start/duration selected, end<=17; strict overlap rejects intersecting ranges, touching endpoints allowed. Add appends and Remove splices exact row; duplicates allowed if nonoverlap. Invalid status may persist after accepted change. No real booking/scheduling or services. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration distinct from strict package. |

Report revision, browser, viewport, native actions and expected/observed text using only synthetic benign values. [Testing](TESTING.md)
