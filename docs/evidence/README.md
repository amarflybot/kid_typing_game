# Local validation evidence

The final interface was checked at **1440×1000**, **1024×768**, **768×1024** and **390×844**. Screenshots are from isolated test profiles, with touch enabled on tablet/phone sizes and reduced motion active. No personal child data or external services were used.

## Final checks

- TypeScript/production build: passed using Vite 8.4.4.
- ESLint: passed.
- Vitest 5.1.2: **43 tests in 9 files passed**. Includes 12 curriculum matrix tests that examine 72 generated expeditions / 216 challenge instances (some content intentionally repeats), rule boundaries, storage validation, progression, three-stop mission lifecycle, profiles, retry behavior and speech failure/cancellation/language selection.
- Browser suite: **167 assertions**, **49 screenshots**, **29 axe scans**; no runtime errors, no HTTP errors, no detected WCAG A/AA violations in scanned states. See [machine-readable browser report](browser-qa.json).
- Full and production-only npm audit: **0 reported vulnerabilities** after targeted updates. See [package review](../package-review.md).
- Design evidence checker: record complete. See [evidence contract](design-evidence.json). The checker verifies record structure and files; actual visual review was also performed.
- Git whitespace check passed.

## Representative views

- [Desktop island](1440x1000-island.png)
- [Tablet portrait island](768x1024-island.png)
- [Tablet landscape cargo with Hindi retry](1024x768-cargo-retry-hindi.png)
- [Tablet reading](768x1024-reading.png)
- [Tablet science experiment](1024x768-science.png)
- [Narrow reasoning](390x844-reasoning.png)
- [Parent journal](768x1024-parent-journal.png)
- [Partial journal](768x1024-partial-journal.png)
- [Empty local profile](768x1024-empty-profile.png)
- [Unavailable audio and blocked storage](768x1024-audio-storage-unavailable.png)
- [Scoped reset confirmation](768x1024-reset-confirmation.png)

The filename dimensions are viewport dimensions; full-page captures may be taller. Fourteen representative images are tracked as the initial visual baseline. The full 49-image corpus is generated locally by the QA script, with the same state names for each of the four sizes; extra captures are ignored by Git. Representative renders were visually inspected for wrapping, hierarchy, Hindi text, touch controls and responsive grids. A separate in-app-browser review exercised cargo retry and Hindi guidance in portrait, landscape and narrow views.

## Practical limits

No prior visual baseline existed, so historical visual regression comparison is **inconclusive**, not a pass. Core Web Vitals were not benchmarked; no field-performance claim is made. Automated axe and keyboard checks do not constitute a complete accessibility audit. Screen-reader speech, actual iPad/Android hardware, audible English/Hindi voice quality, and child independent-play or learning outcomes were not verified. Narration logic was tested with mocks and the unavailable-audio UI was rendered; real voice availability depends on the browser/device.

Verdict: suitable for local family playtesting. No deployment/publishing was performed.
