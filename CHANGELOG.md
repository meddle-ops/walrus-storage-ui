# Changelog

All notable changes to `@meddleware/walrus-storage-ui` are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versioning follows
[Semantic Versioning](https://semver.org/). Before 0.2.0, breaking changes ship as patch releases.

## [0.1.87] - 2026-12-26

### Fixed

- A file larger than the relay takes (100 MB for Meddleware's relay) is refused before the wallet is asked for anything. Until now the
  pass use, the storage and the tip were paid first, the relay then refused the upload, and trying again could not succeed. The limit is
  `VITE_UPLOAD_RELAY_MAX_BYTES` (default `100000000`), for a deployment whose gateway has another `MAX_BODY_BYTES`; the public relay is
  not limited.
- The image takes the mainnet gate's settings: `VITE_ACCESS_GATE_SOULBOUND_MAINNET` is a Dockerfile build argument (the header listed it, the
  file did not declare it), and the release workflow passes it and `VITE_ACCESS_GATE_ID_MAINNET`.
- Mainnet is offered only with the relay gate's id as well as the published `access_gate` record. With the record alone the app would have
  taken the gated relay for an open one, and the relay would have refused the file after the storage and the tip were paid.

### Added

- `tests/env-example.test.ts`: every `VITE_*` setting the code reads is in `.env.example` and can be given to an image build, and the Dockerfile
  offers none that nothing reads.

## [0.1.86] - 2026-12-25

- Dependencies: @meddleware/walrus-storage-client ^0.0.43 and @meddleware/walrus-storage-kit ^0.1.50 (the current releases; no API change).
- CI: the green-CI read is pinned to the web-foundation commit that refuses a tag on a commit that is not on main, even when the CI fallback would pass (workspace FU-0361).
- Dependencies: an override gives postcss-html (stylelint's HTML/Vue syntax, development only) htmlparser2 ^12, so domutils is 4.1.2 and the high advisories of 2026-12-24 no longer fail the audit.

## [0.1.85] - 2026-12-20

### Fixed

- The release workflow now builds the image: the merge-and-sign job was skipped when the green-CI read made the fallback CI job skip, so the previous release published to npm without an image. Every job below the fallback has an explicit condition.

## [0.1.84] - 2026-12-20

### Changed

- Platform packages moved to their latest releases (`@meddleware/design-tokens` 0.1.19, `@meddleware/ui` 0.1.52, `@meddleware/walrus-storage-client` 0.0.42, `@meddleware/walrus-storage-kit` 0.1.49, `@meddleware/web-utils` 0.0.10, `@meddleware/access-gate-client` 0.0.20, `@meddleware/frontend-config` 0.0.24, `@meddleware/wallet-adapter` 0.0.29).
- The browser-test workflow is read from `meddleware-hq/web-foundation` (the foundation packages moved into that one repository).

## [0.1.83] - 2026-12-19

### Changed

- Published from the GitHub organisation `meddleware-hq`: the repository moved, so the release signature, provenance and registry namespace follow. No code change.

## [0.1.82] - 2026-12-18

### Changed

- A failed upload through the gated relay now reads as a plain sentence and a next step (the upload widget of walrus-storage-kit 0.1.47 with walrus-storage-client 0.0.39), not the SDK's status text (FU-0280).
- The blob-list downloads import the client's `./export` entry (walrus-storage-client 0.0.40), which has no Walrus SDK import. Release 0.1.80 had imported the client root, which put the SDK's JavaScript into the main chunk (536 kB); it is 457 kB again and the build no longer warns of an ineffective dynamic import.

## [0.1.81] - 2026-12-17

### Changed
- The runtime image moves to static-server 0.1.16 (Go 1.26.12): the 0.1.14 base carried five fixable HIGH stdlib advisories (CVE-2026-97044, -97047, -97048, -97049, -97053) that failed the release scan of the previous version. The previous tag of this app was published to the registries without its signature and is not deployed.

## [0.1.80] - 2026-12-17

### Added
- My Blobs can be taken with you (FU-0186): two buttons download the blob list as a CSV table or as a documented JSON file (`meddleware.walrus-blob-list/1`, published at meddleware.dev/schemas). Nothing is built until a button is pressed, nothing is stored or sent, and a CSV cell that a spreadsheet would run as a formula is guarded. The file name says the network and the UTC day. Tests: `tests/export-blobs.test.ts` and an e2e that downloads both files.

## [0.1.79] - 2026-12-10

- Moves to the republished testnet packages and relay gate (`@meddleware/access-gate-client` 0.0.17, `@meddleware/walrus-storage-kit` 0.1.46, FU-0244; `VITE_ACCESS_GATE_ID_TESTNET` names the new gate), `@meddleware/frontend-config` 0.0.21 with the documentation lint on, and Playwright 1.66 (FU-0152); the CI font step no longer needs python3.

## [0.1.78] - 2026-12-10

### Changed

- Mainnet is offered only when an `access_gate` deployment is recorded for it (D168, audit OQ1): without the record a mainnet build would take uploads ungated and skip the platform commission. The page reads "not available on mainnet" until then; testnet is unchanged.

## [0.1.77] - 2026-12-05

### Added
- The footer carries the trading disclosure a company's website must show ("Meddleware is a trading name of Meddleware Ltd, registered in
  England and Wales, company no. 17599393. Registered office: …" and a contact address), from `AppToolShell` in `@meddleware/ui` 0.1.49.

### Changed
- `@meddleware/ui` ^0.1.49 and `@meddleware/design-tokens` ^0.1.16.

## [0.1.76] - 2026-11-27

- Documentation pass (workspace documentation standard): every file has a header and line-level comments, every declaration a doc comment; `CONTRIBUTING.md` is new. The files synced from `@meddleware/frontend-config` now carry that package's commented templates (`npx mw-sync --write`). The npm-publish workflow's "not configured" warning had a garbled word ("--provenanceing") and now reads "npm publishing is not configured". The built bundle is unchanged apart from one header comment in `index.html`.

## [0.1.75] - 2026-11-20

- The app is called Walrus Storage everywhere (it was "Walrus Assets" in its title and manifest); wording: "access pass", not "access NFT"; new page description (copy standard, 2026-11-20).
- CI: `HOME=/root` is set on the browser-test command only, not the whole job, so the runner no longer warns that it cannot read
  `/root/.docker/config.json`.
- `overrides.chrome-launcher: ^1.2.3`: Lighthouse CI (`@lhci/cli` 0.16.1, the newest) still asks for chrome-launcher 0.13, which pulls
  the deprecated `rimraf` 3, `glob` 7 and `inflight`; 1.2.3 drops them and Lighthouse CI runs unchanged (checked locally). Remove the
  override when `@lhci/cli` moves to chrome-launcher 1.

## [0.1.74] - 2026-11-19

- Tests: the storage check loads the page as a first visit (`?first-visit` skips the e2e build's mock wallet and seeded upload).
  0.1.73 was not built (its storage check counted the test fixtures).

## [0.1.73] - 2026-11-19

- **Security:** the image is built on static-server 0.1.13 (Go 1.26.11), which fixes CVE-2026-97054 (HIGH, `net/http`) found in
  the 0.1.12 server by the release scan.

## [0.1.72] - 2026-11-19

- Shared packages for the storage rule (D134): nothing is stored before the visitor acts (`@meddleware/ui` remembers the colour
  mode only when asked, `wallet-adapter` keeps a chosen network for the tab only, the docs theme stores no colour mode, expired upload
  records are swept); `e2e/storage.spec.ts` checks it on every build.

## [0.1.71] - 2026-11-13

### Changed

- Plain words from `@meddleware/walrus-storage-kit` ^0.1.41: the relay is labelled "Meddleware relay", the terms and purchase errors read in plain language and an unavailable upload says "Uploads are unavailable right now." The app shows none of these strings itself; the kit stays the single source.
- Dependencies: `@meddleware/ui` ^0.1.43, `@meddleware/frontend-config` ^0.0.9, `@meddleware/wallet-adapter` ^0.0.23 (dev; the peer range is unchanged).

## [0.1.70] - 2026-11-12

### Changed

- The header shows the company mark (the Kopimi "K") beside the tool name (`@meddleware/ui` 0.1.41 `AppToolShell`).
- The favicon set (SVG, ICO, Apple touch icon, 192 and 512 icons, web manifest named "Walrus Assets") now comes from `@meddleware/frontend-config` 0.0.8 (`meddlewareApp({ name })`); the app's own `public/favicon.svg` and its icon link tag are removed.
- Dependencies: `@meddleware/ui` ^0.1.41, `@meddleware/frontend-config` ^0.0.8.
- CI and release workflows set `DO_NOT_TRACK=1`.

### Added

- Tests: the header shows the mark; sources and the production build name no third-party font, CDN or tracker, ship no font files and carry the brand icon set (run over `dist/` in CI after the build).

## [0.1.69] - 2026-11-07

### Changed

- Words for a person: the page title is "Walrus Assets · Meddleware" (it was "Walrus Uploader · MeddleWare") and the description says what the app does for its reader. The licence holder is spelled Meddleware.
- Where Walrus storage cannot be used the page says so in plain words and shows no tool: "not available on localnet" (and the networks to switch to), or "not available here right now" for a relay address that is not https or a gate id that is not an object id. A gate id set for a network with no recorded `access_gate` deployment makes that network unavailable instead of silently serving it without the pass. Which networks to suggest comes from the same checks, not from prose. The variable names go to the browser console only.
- A failed owned-blob load says "Your blobs could not be loaded. Check your connection and press Refresh."; the cause goes to the console.
- `@meddleware/walrus-storage-kit` ^0.1.38 (the access-pass prompt reads "This upload relay" and "Gate owner receives"; the estimated relay fee is exact), `@meddleware/ui` ^0.1.40, `@meddleware/web-utils` ^0.0.3, `@meddleware/wallet-adapter` ^0.0.22 (peer range now `>=0.0.22 <0.2.0`).

### Internal

- The standalone shell is the shared `AppToolShell` (the relay badge stays in its `actions` slot); the network comes from `selectBuiltNetwork`.
- `@meddleware/frontend-config` ^0.0.7: `vite.config.ts` is `meddlewareApp`, `vitest.config.ts` is `vueTestConfig`, `tsconfig.json` extends the shared base; the local audit gate and licence scripts are replaced by `mw-audit-gate` and `mw-third-party-licenses`; `mw-sync --check` and a CSP inline-script check (`npm run check:csp`, also in the image build) run in CI. The `"meddleware"` section of package.json declares the CSP profile (`chain-wasm`) and Lighthouse use.
- Removed the unused `public/CNAME`, `public/_headers` and `public/_redirects` (the image is served by static-server, which sets the headers and the SPA fallback). `AGENTS.md` points to `CLAUDE.md`.
- New tests: `availability`, the availability cases of `config`, the unavailable view, the shell, the plain load failure and a wording test over `index.html` and every template.

## [0.1.68] - 2026-11-06

### Changed

- Takes `@meddleware/ui` ^0.1.39 (the tab list items use `role="none"`) and the Dependabot merges of 2026-11-06: image bases `static-server` 0.1.12 and a refreshed `node` build image, and newer dev tools.

## [0.1.67] - 2026-11-05

### Security

- CI and the image build scan the production bundle for the e2e harness (`check-prod-bundle` from `@meddleware/frontend-config`), CI proves a production build with `VITE_E2E=1` is refused, and `src/e2e*.ts` is no longer in the published package.

### Changed

- Dependency alignment: `@meddleware/ui` ^0.1.38 (form-field edge contrast, sticky-offset and focus-not-obscured fixes), `@meddleware/design-tokens` ^0.1.13, `@meddleware/web-utils` ^0.0.2 and `@meddleware/frontend-config` ^0.0.2 (the shared sweep now also checks that focus is not hidden behind fixed content).

## [0.1.66] - 2026-10-31

- Gated upload composable, blob table split, accessibility gates

## [0.1.65] - 2026-10-30

- Dependency updates (minor and patch groups) and workflow action bumps. No source change.

## [0.1.64] - 2026-10-30

- Point the developer-docs and indexer links at the machine zone (ADR-0005); current @meddleware packages.

## [0.1.63] - 2026-10-24

### Changed

- Machine-zone endpoints (the indexer and the Walrus relays) can be overridden at deploy time by a same-origin `/runtime-config.json` (`@meddleware/ui` 0.1.34 `loadRuntimeConfig`), so the image is built once and moved between Cloudflare zones by configuration (workspace ADR-0005). Without the file the build-time values apply, as before.
- Ships its own `robots.txt` (Content Signals `search=yes, ai-input=yes`) and `llms.txt` instead of static-server's defaults.

## [0.1.62] - 2026-10-24

### Changed

- Renamed from `walrus-ui` to `walrus-storage-ui` (workspace naming convention, `docs/architecture/ADR-0003-naming.md`). No code change beyond names, paths, hostnames and dependency names; the history below keeps the old names.

## [0.1.61] - 2026-10-22

### Changed

- Dependencies: walrus-client ^0.0.30 (flow passes the real challenge expiry; nft-gate-client 0.0.18 rules), walrus-relay ^0.1.33, access-gate-client ^0.0.10 (stale indexer fallback); image base static-server 0.1.11 (Go 1.26.10 standard library, CVE-2026-111943)

## [0.1.60] - 2026-10-19

### Changed

- Image rebuilt without the `VITE_UPLOAD_RELAY_MAX_TIP_MIST` repository variable (deleted; it still held the old 0.05 SUI ceiling and overrode the 0.005 SUI default introduced in the previous release)

## [0.1.59] - 2026-10-19

### Changed

- The default relay tip ceiling (`VITE_UPLOAD_RELAY_MAX_TIP_MIST` unset) is now `5_000_000` MIST (0.005 SUI), down
  from 0.05 SUI: about 8× the worst-case tip of the re-priced operator relay (`100_000` MIST + 1 MIST per encoded
  KiB; workspace cost model, decision D57). The repository variable `VITE_UPLOAD_RELAY_MAX_TIP_MIST`, when set,
  still wins.

## [0.1.58] - 2026-10-18

### Changed (breaking, pre-v0.2)

- **Adopts `@meddleware/walrus-relay` 0.1.31.** `useAccessGate` is given the network and a client getter
  that serves the active network only; the access gate is still built by `relayGateConfig`, so it names the
  published `access_gate` deployment. The purchase prompt (`AccessGateCta`) now shows the price, payees,
  network and pass kind read from the chain, with a "Read the price again" button when they cannot be read.
- **`VITE_ACCESS_GATE_PRICE_MIST_TESTNET` is removed** (code, `.env.example`, Dockerfile build argument,
  release workflow and README). The price is read from the gate on the chain; a build that still sets the
  variable ignores it.
- `WalrusUpload` gets `sessionKey` (`<network>:<address>`), so a change of account or network discards the
  chosen file and any held retry; the upload approvals hint follows the held pass (`singleUse`).
- Dependencies: `@meddleware/walrus-client` ^0.0.28, `@meddleware/walrus-relay` ^0.1.31,
  `@meddleware/design-tokens` ^0.1.10, `@meddleware/access-gate-client` ^0.0.9. The unused
  `@mysten/wallet-standard` dependency is dropped.
- Image base: `static-server` 0.1.8 (`sha256:e32cf42b…4000`).

### Fixed

- **A slower owned-blob load no longer overwrites a newer one** after a wallet-account or network switch,
  a disconnect, or a switch back to a list that is already held (a stale result, error or `loading` flag is
  dropped); a cleared list no longer reads as loaded for the previous account.
- **Extend shows its cost before the wallet opens.** The seeded +10 epochs is priced on the first press
  (the button reads "Show cost"), the amount and `≈ WAL` cost are shown, and the wallet opens on the next
  press (`Extend`). An amount that cannot be priced says "price unavailable".
- **My Blobs text meets AA contrast in both themes.** It read `--mw-color-*` custom properties that
  design-tokens does not define, so literal fallbacks (`#888`, `#c00`, `#ddd`, `#f90`) ignored theme and
  season; it now uses `--muted`, `--danger`, `--border`, `--warning` (tint only) and `--accent`.
  A test fails if a component reads a custom property design-tokens does not define.

### Security

- `.env*` is git-ignored (except `.env.example`).
- `SECURITY.md` invariant 1 names the real wiring of the tip ceiling (`maxTipMist` to `runBlobUpload`).

### Added

- `CHANGELOG.md` (it was listed in the package `files` without existing).
- Tests: stale-load guard (`useOwnedBlobs.stale`), extend quotes, the custom-property check, and the
  gate-config/`useAccessGate` pairing.
