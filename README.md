# CampusConnect

A minimal Linux desktop dashboard for campus Wi-Fi status and portal
authentication, built with Tauri 2, Rust, React, and TypeScript.

## Status

The single-screen dashboard and typed Rust command layer are implemented.
Wi-Fi detection and portal authentication are not enabled. The authentication
service deliberately sends no login request until the portal configuration
and TLS trust requirements are confirmed.

This public repository intentionally omits the college-specific portal
address, request fields, and other operational details. The Android APK used
for local research is not redistributed.

## Features

- Username and password fields with password visibility toggle.
- Wi-Fi and campus-login status placeholders.
- Explicit status and error feedback.
- Typed Tauri commands with Rust-side placeholder services.
- No password persistence or credential logging.

## Project structure

```text
src/                         React + TypeScript frontend
  components/Dashboard.tsx   Single dashboard and credential form
  lib/tauri.ts               Typed Tauri invoke wrappers
  types.ts                   Frontend command result types
src-tauri/                   Rust/Tauri desktop backend
  icons/                     App icon source and generated assets
  src/commands.rs            Tauri IPC handlers
  src/models.rs              Serialized command result types
  src/services/              Network, authentication, and protocol scaffold
```

## Development on Arch Linux

Install Rust, Node.js/npm, and Tauri's WebKitGTK dependencies:

```sh
sudo pacman -S --needed base-devel curl wget file webkit2gtk-4.1 libxdo \
  libayatana-appindicator librsvg
```

Install JavaScript dependencies and start the desktop app:

```sh
npm install
npm run tauri dev
```

Build the frontend or package the desktop application:

```sh
npm run build
npm run tauri build
```

The Tauri bundle targets `.deb` and AppImage. Vite serves the development
frontend at `127.0.0.1:1420`.

## Frontend and Rust communication

The frontend invokes the typed wrappers in `src/lib/tauri.ts`. Rust registers
the commands in `src-tauri/src/lib.rs`; command models and service modules keep
the UI separate from future network and authentication implementations.

The Connect command currently returns `attempted: false` and reports that
authentication is not configured. Credentials are passed only to the local
Rust command, are not stored in app state or logs, and the password field is
cleared after the call. No arbitrary shell commands are exposed to the UI.

## Remaining work

- Implement reliable Linux Wi-Fi state discovery.
- Confirm portal configuration and TLS trust with official college sources.
- Implement login, session renewal, and logout using verified requirements.
- Add secure credential storage only if persistence is later required.

## License

CampusConnect source code is licensed under the MIT License. See
[`LICENSE`](LICENSE). Third-party dependencies retain their respective
licenses.
