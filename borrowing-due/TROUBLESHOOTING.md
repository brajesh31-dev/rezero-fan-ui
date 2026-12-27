# Troubleshooting Borrowing Due

| Symptom | Review |
|---|---|
| Initial model missing | Check [markup](index.html), [script](borrowing-due.js) and load order. |
| Property assignment no effect | Dispatch actual wired native event rather than assignment only. |
| Model state unexpected | Native date parsed UTC midnight and range duration added in fixed days. Blank date sets Choose date before updating span, previous span can stay stale. Valid date restores due and span. Fictional date arithmetic, no actual borrowing, reminder, calendar or personal record. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Authorized source illustration distinct from strict package. |

Report revision, browser, viewport, native actions and expected/observed text using only synthetic benign values. [Testing](TESTING.md)
