# Targeted package advisory review

Reviewed 19 December 2026 using the configured npm registry's advisory feed and the linked GitHub Advisory Database entries. This is a targeted dependency review, not a full application security audit.

## Scope and findings

The first complete audit reported **27 affected package entries: 4 critical, 9 high, 13 moderate and 1 low**. These entries were all in the development/build/test/lint dependency tree. The production dependency tree contains React, React DOM and their runtime requirements; none appeared in the advisory list. The application has no backend, upload endpoint or application API.

The critical items were Vite, Vitest, cross-spawn and tinypool. Affected development servers and tools still matter; being a dev dependency is not equivalent to being harmless.

| Advisory group | Actual use/exposure in this checkout | Resolution |
|---|---|---|
| [Vite dev server RCE](https://github.com/advisories/GHSA-p4f5-76q4-ffq7), plus filesystem/WebSocket/editor advisories | The old Vite 8.0.3 matched affected ranges, including `<8.1.7`. This preview binds to loopback; no network-facing deployment was started. These packages do not ship as server code in the static application. | Updated to Vite **8.4.4**; old Vite 5 copies from Vitest 2 were removed. Restarted the local preview using the patched version. |
| [Vitest UI arbitrary file read/execution](https://github.com/advisories/GHSA-5xrq-8626-4rwp) and mock-server advisories | Vitest 2.1.9 was affected. Checks here used `vitest run`, without a listening Vitest UI server, but the vulnerable tool was still present. | Explicit, reviewed migration to **Vitest 5.1.2**. All tests rerun. Updated the jest-dom integration to its Vitest-specific entry point. |
| [Tinypool options/prototype-pollution gadget](https://github.com/advisories/GHSA-85c8-ppgw-ccpr) | Old test-worker dependency, outside the application runtime. No user-controlled worker options in the app. | Removed from the dependency tree with the Vitest migration. |
| [cross-spawn Windows command injection](https://github.com/advisories/GHSA-w3gc-668g-rf8f) | ESLint's command-spawning dependency. The Windows-specific behavior did not apply to this macOS run. | Patched to **7.1.2**, including for developers on Windows. |
| [PostCSS source-map file read](https://github.com/advisories/GHSA-6g55-p6wh-862q) and related advisory | Build-time CSS processing, not an app service accepting CSS input. | Patched to **8.5.35**. |
| [ws memory-exhaustion advisory](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) | jsdom's development/test dependency, not a new application WebSocket server. | Patched to **8.23.4**. |
| Remaining high/moderate/low entries | Lint/build/test dependencies, including brace-expansion, browserslist, form-data, js-yaml, nanoid, source-map-js, zod, minimatch, TypeScript ESLint, Babel and related transitive packages. | Applied compatible updates with `npm audit fix`, without `--force`, blanket overrides or an unrelated framework rewrite. |

Only Vite and Vitest needed explicit development-package upgrades. The subsequent compatible patch pass removed the remaining reported advisories. Runtime dependencies were not expanded. Corporate mirror tarball URLs were normalized to public npm URLs for reproducible GitHub installs; versions and integrity hashes were preserved. A clean offline `npm ci` was then checked against the lockfile.

## Final evidence

- [Full audit JSON](evidence/npm-audit.json): **0 reported vulnerabilities**, including critical/high, across the final dependency graph.
- [Production-only audit JSON](evidence/npm-audit-production.json): **0 reported vulnerabilities** with `--omit=dev`.
- The lockfile records the resolved versions. Dependency installation, TypeScript/build, lint, unit/component tests and local browser checks are recorded in the validation report.

Registry metadata and advisories change over time. Zero findings describes this audit run; it is not a claim that the application or all its dependencies are free of vulnerabilities. The configured corporate mirror initially failed transiently and one public-registry request was blocked; the installed testing and patched packages were ultimately fetched successfully through the configured registry.
