<p align="center">
  <img src="docs/icon.png" alt="ARCANE logo" width="96" height="96">
</p>

<h1 align="center">ARCANE</h1>

<p align="center">
  <img src="https://img.shields.io/badge/engine-Chromium%20159-4285F4?logo=googlechrome&logoColor=white" alt="Chromium 159">
  <img src="https://img.shields.io/badge/license-MIT-black" alt="MIT License">
</p>

> **Arcane is a replacement for Arc first.** Arc stops working on December 22, 2026. If you just want the browser Arc was, that's what you get: the sidebar, Spaces and Boosts, with your whole setup brought over in one click. It's free, open source and built on Chromium, so sites, Google sign-in, passkeys and extensions work like in Chrome.

> **Legal Notice:** MIT. Arcane is an independent project, not affiliated with or endorsed by The Browser Company. "Arc" is a trademark of its owner and is used here only to describe compatibility.

---

## Overview & Philosophy

**ARCANE** is an independent, free, open-source browser built directly on **Chromium** (`159.0.8154.76`). Its design focuses on preserving the keyboard-driven sidebar workspace model popularized by Arc — without mandatory accounts, cloud sync lock-in, or background telemetry servers.

Everything lives locally on your machine in standard Chromium storage and Arcane configuration files:

- **No Arcane account** and **no telemetry server**.
- **Native Chromium engine** — full support for web standards, passkeys, Google sign-in, Chrome extensions, and hardware acceleration.
- **Patch-based architecture** — Chromium customization lives cleanly as sequential Git patches (`chromium/patches/`) applied on top of upstream Chromium.

---

## Main Features

Implemented features verified directly in the codebase include:

- **Vertical Sidebar & Workspace Organization**
  - Pinned tabs, nested folders, Favorites tiles, Today tabs, and tab Archive with configurable auto-archive intervals.
  - Drag-and-drop reordering, multi-select actions, and collapsible sidebar hotzones on both Left and Right sides.
- **Spaces & Separate Profiles**
  - Color-themed Spaces with custom gradients, icons, and optional per-space Chromium profiles (isolated cookies, storage, and extensions).
  - Space backup and restore to portable `.arcane-space.json` / backup archives.
- **Split View, Peek, Command Bar & Little Window**
  - Side-by-side Split View combining any Today tabs or pinned items.
  - Peek previews when opening links from pinned sites.
  - Keyboard-first Command Bar (`Cmd/Ctrl+L` / `Cmd/Ctrl+T`) with search, history, open-tab switching, and quick actions.
  - Air Traffic Control URL routing rules and minimal **Little Window** views for external links (`Open in Arcane`).
- **Boosts & Designer Toolkit**
  - Per-site Boosts (custom CSS overrides and interactive element zapper).
  - Optional Designer Toolkit overlay (`Shift+Cmd/Ctrl+X`) for inspecting page measurements, spacing, and assets.
- **Media & Resource Management**
  - Background Tab Auto-Sleep with configurable idle timeouts.
  - Automatic Picture-in-Picture (`Auto-PiP`) and a sidebar mini media player.
- **Appearance Modes**
  - Full **Dark**, **Light**, and **System** theme support backed by Chromium's `ThemeService`, plus a dark-themed Private (incognito) window mode.
- **Built-in Ad & Tracker Blocking & Local Passwords**
  - Chromium Subresource Filter powered by public filter lists (`chromium/tools/adblock.sh`).
  - Passwords stored locally using system keychain/secure storage with optional export.
- **Optional AI, Workbench & MCP Agent Integration**
  - Built-in Model Context Protocol (`--mcp-bridge` and `mcp/arcane-mcp.js`) so compatible tools (Claude Code, Claude Desktop, OpenAI Codex, Cursor, Windsurf, VS Code) can inspect or automate tabs with explicit access controls (`off`, `read`, `full`) and permission prompts.
  - **Workbench** (`chrome://workbench`), **Studio**, **Mission Control**, and background agent session monitoring with per-project encrypted secret vaults.

---

## Technology & Architecture

ARCANE is structured cleanly across two layers:

- **`chromium/` (Core Browser & Patch Queue)**
  - `chromium/CHROMIUM_VERSION` (`159.0.8154.76`) & `chromium/CHROMIUM_REVISION` pin the upstream Chromium base.
  - `chromium/patches/` holds sequential `git format-patch` commits implementing the `webui_browser` Lit/TypeScript sidebar (`chrome/browser/resources/webui_browser/meridian/`), `chrome/browser/meridian/` native C++ handlers (spaces, profiles, importers, updater, subresource filter, Workbench/MCP bridge), custom Windows frameless window & `mini_installer` progress UI, and macOS bundle integration (`ARCANE.app` + `ARCANE Agents.app`).
  - `chromium/tools/` contains icon generators (`gen_icons.py`, `gen_platform_icons.py`), string rebranding (`rebrand_strings.py`), patch verification, and quality gates.
- **`src/`, `mcp/`, `site/`, `docs/`, `tests/`**
  - `src/`: Workbench web UI, Studio transcript/wording modules, secrets helpers, and MCP tool schemas.
  - `mcp/arcane-mcp.js`: Standalone stdio MCP bridge connecting external AI clients to the running browser's local agent socket.
  - `site/` & `docs/`: Static documentation/changelog generator (`site/build.py`) outputting to `docs/`.
  - `tests/` & `chromium/tests/`: Unit, layout, site, and end-to-end Chromium DevTools Protocol test suites.

---

## Screenshots

The repository includes visual assets and theme-aware logos in [`docs/icon.png`](docs/icon.png) and [`build/icon.svg`](build/icon.svg).

> Note: Pre-existing historical screenshots in [`docs/`](docs/) originate from upstream development snapshots prior to compiling a fresh Chromium binary with the updated ARCANE branding. Generate updated ARCANE screenshots after building Chromium locally (`chromium/build.sh`) or via the E2E suite in `chromium/tests/`.

---

## Supported Operating Systems

| Platform | Status | Notes |
| --- | --- | --- |
| **macOS** (`arm64`, `x64`) | Supported | Universal / native `.app` bundle, macOS installer ZIP & delta updates, Keychain migration |
| **Windows** (`x64`, `arm64`) | Supported | Frameless top window chrome, Chromium `mini_installer` (`ARCANE-*-win-*-setup.exe`), Start Menu & Taskbar integration |
| **Linux** (`x64`, `arm64`) | Build Supported | Supported in Chromium patch set, `chrome_paths_linux.cc`, and XPM/PNG icon generation (`gen_platform_icons.py`) |

---

## Installation

### Prebuilt Releases

When official builds are published, platform packages follow:

- **macOS**: `ARCANE-<version>-mac-<arch>.zip`
- **Windows**: `ARCANE-<version>-win-<arch>-setup.exe` (installed per-user under `%LOCALAPPDATA%\ARCANE Browser`)

### Standalone MCP Bridge / Tooling

To run the standalone MCP server or test tooling from a Node.js environment:

```bash
npm install
npm run mcp
```

---

## Building from Source

Building the full ARCANE browser requires a Chromium build environment (`depot_tools`, `git`, `python3`, and platform SDKs: Xcode on macOS or Visual Studio + Windows SDK on Windows) plus ~100 GB of free disk space for Chromium source and build outputs.

1. **Fetch Chromium at the pinned version (`159.0.8154.76`):**
   ```bash
   ./chromium/setup.sh
   ```
2. **Apply ARCANE patches and generate rebranded strings & OS icons:**
   ```bash
   ./chromium/apply.sh
   ```
   On Windows/Linux, `chromium/tools/generate.sh` invokes `rebrand_strings.py` and `gen_platform_icons.py` to generate Windows `.ico` / Start Menu tiles and Linux PNG/XPM assets from [`build/icon-1024.png`](build/icon-1024.png). On macOS, it compiles `Assets.car` and `.icns` resources.
3. **Build ARCANE:**
   ```bash
   ./chromium/build.sh
   ```
   To pass extra GN flags or build targets directly, pass them via environment/GN config as documented in [`chromium/README.md`](chromium/README.md).
4. **Package an Installer:**
   - macOS: `./chromium/package.sh`
   - Windows: `./chromium/package_win.sh`
5. **Rebuild the Static Site & Run Available Checks:**
   ```bash
   python site/build.py
   npm run test:py
   npm run test:node
   ```

---

## Browser Data Migration & Import

ARCANE includes native one-click migration directly in the first-run Onboarding tour and in **Settings → Member**:

- **From Arc:** Imports Spaces (names, colors, icons), pinned tabs, nested folders, Favorites tiles, Today tabs, cookies/logins (with Keychain / DPAPI decryption), saved passwords/cards, extensions list, history, Air Traffic Control rules, and Archive items into per-space Arcane profiles. Historical Easels are imported as link folders.
- **From Other Browsers:** Supports importing bookmarks, browsing history, and logins from **Chrome**, **Edge**, **Brave**, **Vivaldi**, **Opera**, **Yandex**, **Firefox**, and **Safari**.

All migration reads local browser data on your computer directly and never uploads data externally.

---

## Contributing

Contributions are welcome. Before opening a pull request, please read [`CONTRIBUTING.md`](CONTRIBUTING.md):

1. Keep changes scoped and well-tested; avoid bundling unrelated edits into a single patch.
2. Run relevant test suites (`npm run test:py`, `npm run test:node`, `npm run test:site`, and `chromium/tests/*.test.mjs` against your local build).
3. If modifying Chromium-layer code under `chromium/patches/`, re-export sequential patches with `chromium/export.sh` and validate them with `./chromium/tools/quality_gate.sh` / CI patch checks.

---

## License

ARCANE is open-source software licensed under the **MIT License** — see [`LICENSE`](LICENSE) (`Copyright (c) 2026 Hatem Dardour`).

> **Third-Party & Chromium Notice:** ARCANE is built on the Chromium open-source project and includes third-party libraries and assets. The MIT License covers ARCANE's own original code and modifications and **does not override** the Chromium license or the individual licenses of included third-party components. See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) and Chromium's `LICENSES.chromium.html` for full attribution and license terms.

---

## Trademark & Independence Disclaimer

ARCANE is an independent open-source project maintained by Hatem Dardour and contributors. It is **not affiliated with, sponsored by, or endorsed by The Browser Company of New York Inc. or Google LLC**.

"Arc" is a trademark of The Browser Company of New York Inc. "Chromium" and "Chrome" are trademarks of Google LLC. All trademarks are used strictly to identify compatibility and underlying technology.
