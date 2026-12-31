# Game engine (project lead)

Own the game rules and core gameplay flow here.

Suggested modules:
- `types/` — domain types and interfaces
- `engine/` — stage/session state machine
- `puzzles/` — puzzle selection and answer-flow orchestration
- `scoring/` — score calculation
- `progression/` — lives, XP, rewards, unlocks
- `config/` — configurable gameplay constants

Keep UI rendering out of this folder. Export stable functions/types for UI to consume.
