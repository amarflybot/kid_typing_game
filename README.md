# Little Trail

An original illustrated learning expedition for curious children and their families. Pip, a red panda explorer, guides four playable adventures on the Curiosity Isles. Designed first for touch tablets, with English instructions and optional visible and spoken Hindi help.

## Run locally

Use a standard Node.js installation (Node 24 LTS recommended) and npm:

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite, normally http://127.0.0.1:5173/. No backend, login, API keys or external services are needed. No deployment is part of this change. The existing production base path is retained in `vite.config.ts`.

CI continues to run lint, tests and the build on pushes to `main` and pull requests, using Node 24. The GitHub Pages workflow is now **manual-only** (`workflow_dispatch`); pushing the source code to main does not trigger website deployment. Hosting remains deferred.

```sh
npm run build       # TypeScript check and production bundle
npm run lint
npm test           # Vitest + Testing Library, including retained activity tests
npm run test:e2e    # local preview must already be running
```

Browser QA uses an isolated headless browser, never your personal browser profile. On macOS it uses installed Google Chrome. Elsewhere run `npx playwright install chromium` once. Set `LITTLE_TRAIL_URL` to another **localhost** preview URL if necessary. The script exercises all four games at 1440×1000, 1024×768, 768×1024 and 390×844, saves screenshots and a JSON report in `docs/evidence/`, and runs axe checks. These are the first visual baselines; no historical visual-regression claim is made.

If the Codex application's bundled Node rejects native Vite bindings with a macOS Team ID error, use your normal Node installation. This checkout was validated with `/Users/amarendrakumar/.nvm/versions/node/v24.16.0/bin/node`; no system security settings were changed.

## Playable scope

| Adventure | Learning actions | Three independent subject trails |
|---|---|---|
| **Cargo Cove** | Pack supplies into groups and singles, exchange singles for a pack, fill missing route numbers, combine deliveries | Tens/ones; larger quantities and skip counting; equal groups and larger addition |
| **Lantern Letters** | Hear a whole word, choose ordered spelling tiles, undo, compare with a spelling hint | Short-a CVC; short-i/o CVC; consonant digraphs sh/ch/th |
| **Ramp Rescue** | Choose a setup, predict, test a parcel delivery, compare recorded tests and adjust | Ramp height with fixed push; push with fixed height; rough/smooth surfaces |
| **Trail Architect** | Program absolute map directions, run a route, undo, work around boundaries/rocks and visit a waypoint | Open routes; lantern constraint; eight-step planning |

Each expedition has three stops and a clear ending. There is no required dragging, typing, timer, streak penalty or locked subject. Incorrect answers keep the current puzzle and offer a useful next action. Correct answers wait for an explicit **Next stop**. Science trials are opportunities to investigate; repeated tests carry no penalty.

Maths, reading, science and reasoning each have their own trail selection. All trails are freely available; no starting ability is inferred from age, counting to 100, or a few observed words. Content generators have six expedition indices per trail, with intentional reuse of words and experiment setups. There are **18 word cards**, not a full reading curriculum through age nine. The data/rule structure is ready for additional concepts and richer content as families playtest it.

## Guidance and access

- **Hear it** replays English instructions; **Stop sound** and the header stop control interrupt speech. Navigation stops prior speech.
- **हिन्दी मदद** is instruction help throughout the new adventures, not a separate subject. It reveals Hindi text; **सुनो** requests Hindi narration. The preference is remembered locally.
- Text/pictures remain available if speech is absent, voices are still loading, a requested language voice is missing, playback fails, or sound never starts. Playback always requires a user gesture.
- Reading speech is **whole-word device TTS**. Individual tiles do not speak letter names or pretend to model isolated phonemes. **Show word** is recorded as support. Precise phoneme recordings, systematic adult modelling/blending support, sentences and comprehension are future content work. A beginning reader may need an adult, particularly on a device without speech.
- Touch controls are at least 44px tall; major game actions are larger. Native buttons support keyboard play, visible focus and a skip link. Tablet portrait/landscape and a narrow fallback are checked. Reduced-motion mode removes parcel travel and interface transitions.
- Native-device voice quality, real tablet hardware, a full screen-reader audit and independent child usability/learning studies have not been completed. Automated axe checks do not establish complete accessibility.

## Local profiles and observations

The parent view creates/switches local explorers and shows completed expeditions, per-skill completions, first-try completions without hints, and completions using hints/retries. Extra science tests should not be interpreted as failure. These are observations of app interactions, **not a validated measure of understanding or mastery**.

A simple optional suggestion appears when each skill on the current subject trail has at least two completions on the first try without a hint. The parent/child chooses whether to change trails. This rule is a product hypothesis, not a research-validated assessment. Missions are short by design; no exact duration is claimed as scientifically optimal.

New data is stored as a versioned, validated document under `little-trail:v1` in browser localStorage. Each explorer has separate trails and observations. Valid entries survive partial corruption where possible. Blocked/quota-full storage shows a session-only notice. Clearing a journal requires an explicit second action and affects only the selected explorer's new records. Clearing browser data removes the profiles; there is no account, server, cloud backup or sync. Nicknames are sufficient; photos and personal details are unnecessary.

Earlier `kid-game:*` scores are left untouched. Original activity source/tests remain in the repository for reference, outside the new navigation and production bundle. Their old correctness counters are not imported as evidence into new journals. The retained Math Quest also now allows retry after a wrong answer instead of moving on automatically.

## Implementation and design

- `src/adventure/content.ts`: typed, data-driven challenges and deterministic science/route rules.
- `src/adventure/progress.ts`: validated local profiles, idempotent records and separate trail suggestions.
- `src/adventure/useNarration.ts`: voice discovery, language selection, cancellation and fallback states.
- `src/components/explorer/`: island, reusable guidance, five activity renderers, mission lifecycle and journals.
- `src/Explorer.css`: field-journal visual system and responsive/touch/reduced-motion behavior.
- `public/art/little-trail-island.png`: original project-bound artwork made with the built-in image-generation tool. The earlier conversation's image was not available or retrieved. See [art prompt and provenance](docs/artwork.md).
- [Design contract](docs/design-contract.md), [rendered evidence](docs/evidence/) and [package review](docs/package-review.md).

## Research informing the design

These references informed design choices; their evidence does not establish learning gains from this new app.

- [IES: Teaching Math to Young Children](https://ies.ed.gov/ncee/WWC/PracticeGuide/18): developmental number/operation progressions (moderate supporting evidence) and building on what a child knows. The progress-monitoring recommendation has minimal direct evidence; our suggestion rule is not an implementation validated by IES.
- [IES: Foundational Reading Skills](https://ies.ed.gov/ncee/WWC/PracticeGuide/21): explicit sound–letter connections, decoding and word parts informed the pattern-ordered spelling content. Whole-word TTS alone does not deliver the full recommendation.
- [EEF: Feedback](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/feedback): specific feedback and an opportunity to act on it informed guided retries and explanatory success messages. Classroom effect sizes are not claimed for this app.
- [NGSS: Pushes and Pulls](https://www.nextgenscience.org/topic-arrangement/kforces-and-interactions-pushes-and-pulls): investigating and interpreting tests informed prediction/setup/test/observation. Our advanced surface exploration extends beyond this kindergarten assessment boundary and is an illustrative model, not a claim of standards certification.
- [NCERT: National Curriculum Framework for the Foundational Stage](https://ncert.nic.in/pdf/focus-group/NCF-FS_2022EN.pdf): familiar-language scaffolding and multilingual oral language informed optional Hindi instruction help (reviewed during the earlier product research).
- [UNICEF: RITEC Design Toolbox](https://www.unicef.org/childrightsandbusiness/workstreams/responsible-technology/online-gaming/ritec-design-toolbox): choice, competence, creativity and well-being informed open subject choices and unhurried endings. Its core research focused on ages 8–12, so it does not validate this app for a six-year-old.

Public documentation for Khan Academy Kids' subject progression and Duolingo ABC's short systematic phonics lessons was reviewed during product discovery as product patterns. Their apps were not interactively tested or copied. The games, character, island and visual system here are original.
