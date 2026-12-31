# Code ownership and architecture boundaries

## Responsibility map

```text
content/                         Saeed: puzzle/story data
docs/game-design/                Saeed: game design specifications

frontend/src/ui/                 Amirhossein: React UI components/screens
frontend/src/styles/             Amirhossein: global styles and design tokens
frontend/public/assets/          Amirhossein: images, icons, audio, fonts

frontend/src/game/               Project lead: rules and game engine
frontend/src/app/                Project lead: app composition and navigation
backend/                         Project lead: API, validation, persistence
shared/                          Project lead coordinates shared contracts
```

## Dependency direction

- `ui` renders props and emits user actions; it must not own scoring, stage progression, answer validation, or reward rules.
- `game` owns client-side game flow and domain rules needed for interaction.
- `backend` is authoritative for identity, puzzle answers, rewards, progression, and competitive scores when those services are enabled.
- `content` stores authored puzzle and story data. It is not a place for React components or backend business logic.
- `shared` contains only stable contracts/constants used by multiple parts of the project.

## Integration protocol

1. Saeed proposes/updates the content schema with the project lead before large content batches.
2. Amirhossein builds UI against documented TypeScript props and mock fixtures; he should not change game-engine behavior.
3. The project lead integrates UI, content, and game logic.
4. Any change to shared interfaces must be discussed before merging.
5. Keep PRs small enough to review independently.

## Initial MVP boundaries

For the first integration milestone, prioritize:
- One playable stage end-to-end.
- Five puzzles in that stage, with multiple puzzle types where practical.
- Timer, lives, success/failure, retry, and local development progress.
- A coherent mobile-first UI.

Expand to all 18 stages after the vertical slice works.
