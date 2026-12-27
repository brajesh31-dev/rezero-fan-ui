# Use Archive Diff

Open [source demo](index.html) from fresh state with harmless invented inputs.

1. select `#new` with `Morning` → `#summary` text `0 CHANGES`.
2. select `#new` with `Evening` → `#summary` text `4 CHANGES`.
3. select `#old` with `Evening` → `#summary` text `0 CHANGES`.

Two native version selectors compare three fixed invented lists: added in later but absent earlier, removed vice versa, shared intersection in earlier order. Changes is sum added+removed, not count shared. Same version yields zero changes. No actual archive revisions, official records or travel.

No real book loans, schedules, personal memories, records or external actions. [Testing](TESTING.md)
