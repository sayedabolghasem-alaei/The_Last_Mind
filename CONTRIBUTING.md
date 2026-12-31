# Contributing

## Branch workflow

1. Update your local `main`:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Create or switch to your own branch:
   ```bash
   git checkout -b feature/your-task
   ```
3. Make focused changes and run the relevant checks.
4. Commit and push:
   ```bash
   git add .
   git commit -m "Describe the change"
   git push -u origin feature/your-task
   ```
5. Open a Pull Request into `main`. Do not merge your own PR unless the team has agreed otherwise.

## Ownership and boundaries

- Project lead: `frontend/src/game/`, `frontend/src/app/`, `backend/`, `shared/`.
- Saeed: `content/`, `docs/game-design/`.
- Amirhossein: `frontend/src/ui/`, `frontend/src/styles/`, `frontend/public/assets/`.

Do not modify another owner's area without discussing it first. Shared files such as `shared/`, `frontend/src/app/`, `frontend/src/main.tsx`, package manifests, and configuration files require coordination.

## Definition of done

Before opening a PR:

- The app starts using the documented commands.
- No unrelated files or generated folders are committed.
- TypeScript/build checks pass when applicable.
- The change is tested manually or with an automated test.
- Any new content follows the agreed schema.
- The PR description explains what changed, how to test it, and any known limitations.

## Commit message examples

- `feat(game): add stage state machine`
- `feat(content): add valley of logic puzzles`
- `feat(ui): build world map screen`
- `fix(game): prevent duplicate stage rewards`
- `docs: clarify puzzle content schema`
