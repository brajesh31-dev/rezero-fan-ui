# Use Hour Cards

Open [source demo](index.html) from fresh state with harmless invented inputs.

1. click `#add` → `#summary` text `1 HOURS BOOKED`.
2. click `#add` → `#status` text `Time overlaps or extends past the day`.
3. select `#start` with `10` → `#summary` text `1 HOURS BOOKED`.
4. click `#add` → `#summary` text `2 HOURS BOOKED`.
5. click `#entries .card:first-child button` → `#summary` text `1 HOURS BOOKED`.

Eight invented hours 9–16, new activity trimmed nonempty and start/duration selected, end<=17; strict overlap rejects intersecting ranges, touching endpoints allowed. Add appends and Remove splices exact row; duplicates allowed if nonoverlap. Invalid status may persist after accepted change. No real booking/scheduling or services.

No real book loans, schedules, personal memories, records or external actions. [Testing](TESTING.md)
