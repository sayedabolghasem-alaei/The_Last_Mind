# UI workspace (Amirhossein)

Build React screens and reusable visual components here.

Suggested structure:
- `screens/` — full application screens
- `components/` — reusable buttons, cards, bars, dialogs, puzzle display components
- `layout/` — shared page shell and navigation

UI components should receive state/data through props and call callbacks for user actions. Do not implement scoring, answer validation, stage unlocking, or reward rules here. Coordinate component interfaces with the project lead.
