# copulifi

A minimal Android app for campus Wi-Fi status and portal authentication, built
with Tauri 2, Rust, React, and TypeScript.

## Status

The Android dashboard is implemented. Native Wi-Fi detection and portal
authentication are not enabled. The Connect action deliberately sends no
login request until the portal configuration and TLS trust requirements are
confirmed. This first Android build is for checking the installation and
interface on your phone, not for signing in.

This public repository intentionally omits the college-specific portal
address, request fields, and other operational details. The Android APK used
for local research is not redistributed.

## Features

- Username and password fields with password visibility toggle.
- Wi-Fi and campus-login status placeholders.
- Explicit status and error feedback.
- Typed Tauri commands with Rust-side placeholder services.
- No password persistence or credential logging.
- Android themed launcher icon with a monochrome Wi-Fi mark.

## Project structure

```text
src/                         React + TypeScript frontend
  assets/                    App artwork
  components/Dashboard.tsx   Single dashboard and credential form
  lib/tauri.ts               Typed Tauri invoke wrappers
  types.ts                   Frontend command result types
src-tauri/                   Rust/Tauri backend
  icons/                     App icon source and generated assets
  src/commands.rs            Tauri IPC handlers
  src/models.rs              Serialized command result types
  src/services/              Network, authentication, and protocol scaffold
```

## Build for Android

Install Rust with the `aarch64-linux-android` target, Node.js/npm, JDK 17+,
Android SDK Platform-Tools, Android SDK Platform, Android SDK Build-Tools, and
Android NDK. Configure `JAVA_HOME`, `ANDROID_HOME`, and `NDK_HOME` as required
by Tauri.

```sh
npm install
npx tauri icon src-tauri/icons/copulifi-icon-manifest.json --output src-tauri/icons
npx tauri android init
npx tauri android build --apk --target aarch64
```

The generated APK is under
`src-tauri/gen/android/app/build/outputs/apk/`. Add `--debug` for a debug
build. Android themed icons use a monochrome layer; the launcher can apply
the phone's selected icon color when themed icons are enabled and supported.
The Android-specific build config syncs that layer into the generated project
after `tauri android init`.

## Frontend and Rust communication

The frontend invokes typed wrappers in `src/lib/tauri.ts`. Rust registers the
commands in `src-tauri/src/lib.rs`; command models and service modules keep
the UI separate from future network and authentication implementations.

The Connect command currently returns `attempted: false` and reports that
authentication is not configured. Credentials are passed only to the local
Rust command, are not stored in app state or logs, and the password field is
cleared after the call. No arbitrary shell commands are exposed to the UI.

## Remaining work

- Implement Android Wi-Fi state discovery.
- Confirm portal configuration and TLS trust with official college sources.
- Implement login, session renewal, and logout using verified requirements.
- Add secure credential storage only if persistence is later required.

## Icon attribution

The Wi-Fi mark is based on “WIFI red icon.png” by Canopus49 and Omondi, via
[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:WIFI_red_icon.png),
licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
The image is included and resized for the app UI and launcher icon. This
attribution does not imply endorsement.

## License

copulifi source code is licensed under the MIT License. See [`LICENSE`](LICENSE).
Third-party assets and dependencies retain their respective licenses.
