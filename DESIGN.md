# Design measurements

| Token | Value | Use |
|---|---|---|
| Display font | Space Grotesk 500–700 | h1–h3, numbers of emphasis |
| Body font | IBM Plex Sans 400–600 | everything else |
| Radius: button | pill (9999px) | all buttons, badges |
| Radius: field | 14px | inputs, selects, alerts, modal items |
| Radius: card | 20px | cards, panels |
| Button height | 44px min (48px hero) | touch target |
| Input height | 48px | |
| Icons | 18px in inputs/buttons, 20–24px in headers | Lucide, stroke |
| Spacing | 4px base; 20/24px card padding; 20px field gap | |
| Ease | cubic-bezier(.22,1,.36,1) smooth; (.34,1.56,.64,1) spring | |
| Duration | 300ms transitions, 380ms entrances | reduced-motion respected |
| Focus ring | 3px brand yellow @55% | |
Tokens live in `src/index.css` (`@theme`).
