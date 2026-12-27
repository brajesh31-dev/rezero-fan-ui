# Troubleshooting Library Catalog

| Symptom | Review |
|---|---|
| Initial model missing | Check [markup](index.html), [script](library-catalog.js) and load order. |
| Property assignment no effect | Dispatch actual wired native event rather than assignment only. |
| Model state unexpected | Five fixed invented title/genre/era tuples. Query lowercase untrimmed matches title only; genre and era combine AND. All clears selected dimension only, query stays. Zero result valid, order original. No external book lookup, real loan or travel. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration distinct from strict package. |

Report revision, browser, viewport, native actions and expected/observed text using only synthetic benign values. [Testing](TESTING.md)
