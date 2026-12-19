# Little Trail: product and review contract

An original illustrated expedition journal for families. The primary job is to choose an adventure and complete three meaningful learning actions without typing. The red panda guide, Pip, accompanies a tropical island; the map is navigation, not a marketing page. Maths, reading, science and reasoning each have three independently selectable trails. Trail suggestions reflect local practice observations, not an assessment or proven mastery.

## Surfaces and hierarchy

- Island: profile/navigation, greeting, playable illustrated map, four accessible destination buttons, a suggested adventure and local expedition journal.
- Mission: destination and three-stop progress, short visible instruction, replayable English and optional visible/spoken Hindi help, large activity, actionable feedback and explicit continue.
- Parent journal: profile controls, per-skill independent/helped evidence, next practice suggestions, local-data explanation and scoped reset.
- Earlier activities: retained as source/tests and their old saved scores remain untouched; the approved rewrite uses a clean four-adventure navigation.

The existing code requires written instructions and personalizes shared branding to one child. Our primary learner uses a tablet and reads short words, so new game controls use visual quantities, paths, letter tiles, clear icons and touch buttons. English remains primary; Hindi is an instruction scaffold. No drag or typing is required in the four new adventures. There are no timed penalties, locked subjects or streak-loss pressure.

## Visual direction

Matte picture-book island artwork, cream field-journal surfaces, deep forest ink, sea-glass water, rust/coral actions and sunny yellow accents. Compact rounded system typography, strong editorial hierarchy and generous controls. The memorable feature is a red panda cartographer exploring an actual interactive island. No external font dependency. Use CSS tokens, existing React/Vite/TypeScript and no UI framework.

## Checkable constraints

- Target views: 1440x1000 desktop, 1024x768 tablet landscape, 768x1024 tablet portrait, 390x844 narrow fallback.
- New interactive targets are at least 44px; key game controls are 52px or larger. Visible keyboard focus; ordinary buttons and native keyboard operation. No horizontal page overflow at targets.
- Wrong answers stay on the current challenge with a specific next step. Correct answers wait for Continue. A mission ends after three stops, then offers map or another mission.
- Reading content follows short-a CVC, short-i/o CVC, then consonant digraphs. Browser speech reads whole words, never purported isolated phonemes.
- Science uses a deterministic illustrative ramp model with predict/test/observe/revise actions; no claims of real-world measurement or assessment.
- Local profiles keep separate new progress; old kid-game keys are retained without treating them as learning evidence.
- Reduced motion disables animated travel/transitions. Guidance always has visible text; missing/failed speech offers text and a retry. No automatic narration on page entry.

## Content states

| State | Trigger / visible feedback / next action |
|---|---|
| Loading | Voice discovery is asynchronous: visible instruction remains stable; a missing voice is shown when playback is requested, with replay/text available. No network content load is required for missions. |
| Empty | New profile has no observations: journal explains this and links to first play. |
| Error | Incorrect game action: specific guidance, unchanged puzzle, edit and retry. Corrupt storage: recover valid records or start locally with explanation; blocked writes: show session-only notice. |
| Partial | Some subjects have observations and others do not: retain real counts and label unplayed skills. English-only speech: Hindi text remains available. |
| Success | Correct challenge: explanatory feedback + Continue. Third success: expedition stamp + map/replay. |
| Permission | No authentication/device permission is required. Parent reset has an explicit confirmation for only the selected local profile. No deployment or external service changes. |

Rendered screenshots and a JSON evidence record will be kept in `docs/evidence/`. Automated tests cover progression, storage validation, game rules, retries, profile separation and language behavior. Rendered inspection supplements tests. Speech synthesis quality and learning efficacy require family/device playtesting.
