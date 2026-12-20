<div align="center">
	<h3><b>Sara</b></h3>
	<p>Sara is a desktop AI chat application for Linux and Windows and a close companion for personal conversations.</p>
</div>

<p align="center">
  <a href="https://github.com/neveerlabs/Sara/releases">
    <img src="https://img.shields.io/github/v/release/neveerlabs/Sara?include_prereleases&style=for-the-badge&label=version&color=green" alt="Latest version">
  </a>
  <a href="https://github.com/neveerlabs/Sara/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-orange?style=for-the-badge" alt="PolyForm Noncommercial License 1.0.0">
  </a>
  <a href="https://github.com/neveerlabs/Sara/releases/latest/download/sara_linux_amd64.deb">
    <img src="https://img.shields.io/badge/Linux%20(.deb)-Download-blue?style=for-the-badge&logo=linux&logoColor=white" alt="Download Sara for Linux">
  </a>
  <a href="https://github.com/neveerlabs/Sara/releases/latest/download/Sara-windows-x64.zip">
    <img src="https://img.shields.io/badge/Windows%20(x64)-Download-0078D4?style=for-the-badge&logo=windows&logoColor=white" alt="Download Sara for Windows">
  </a>
</p>

## Features

- Chat with Gemini; data and conversations are stored locally
- Attach media and files, and scan barcodes from images (images only)
- Read messages aloud, export/import data backups, and manage message branches
- Run Linux commands as the current user
- Search the web

## UI Design

| Room chat | Settings |
|:---:|:---:|
| ![Room chat](https://raw.githubusercontent.com/neveerlabs/Sara/main/assets/screenshot/home.png) | ![Settings](https://raw.githubusercontent.com/neveerlabs/Sara/main/assets/screenshot/settings.png) |

## Windows

### Local build prerequisites

- Windows 10 or 11 x64.
- A Flutter SDK with Windows desktop support enabled.
- Visual Studio 2022 with the **Desktop development with C++** workload,
  MSVC x64 build tools, a Windows 10/11 SDK, and C++ ATL support
  (`C++ v14x... ATL for latest v143 build tools`, or the equivalent
  installed ATL component).
- Enable the Windows desktop target and verify the toolchain:

  ```powershell
  flutter config --enable-windows-desktop
  flutter doctor -v
  ```

- Resolve dependencies and build the x64 release:

  ```powershell
  flutter pub get
  flutter build windows --release
  ```

For a local build with video thumbnail support, place a compatible
`ffmpeg.exe` beside `build\windows\x64\runner\Release\Sara.exe`.

### GitHub Actions build

The Windows workflow runs on `windows-latest`, builds the release bundle,
downloads and verifies a pinned static FFmpeg Windows x64 LGPL build, copies
`ffmpeg.exe` beside the runner executable, and packages the release directory
as `Sara-windows-x64.zip`.

Download the artifact from the Actions run, or use **Run workflow** for a
manual build. The packaged ZIP should contain `Sara.exe` and the
sibling `ffmpeg.exe`.

### Running the portable ZIP

1. Download and extract `Sara-windows-x64.zip`.
2. Keep `ffmpeg.exe` in the same folder as `Sara.exe`.
3. Run `Sara.exe`.

The initial Windows release is unsigned. Windows SmartScreen may show a
warning; choose **More info** > **Run anyway** only when the downloaded
artifact came from a trusted Sara Actions run or release.

Desktop notifications, terminal commands, camera access, and the in-app
self-updater are disabled in the initial Windows release.

## Privacy

Conversation history is stored locally, and API keys are stored in the Linux `keyring`. Messages for replies and summaries are sent to Google Gemini; search embeddings are generated locally. The required embedding model (about 135 MB) is downloaded once, when first needed.

## Notes

* Attachment files are copied to Sara's persistent app-data folder and automatically deleted after 24 hours; originals are never deleted.
* API keys are stored in the Linux `keyring` (not in the database)
* **Text to Speech** uses **Sound of Text**
* The only AI provider is **Gemini**, using the `gemini-3.5-flash-lite` model
* When **`Allow camera access`** is enabled, the AI can automatically capture images from the device camera
* Likes, dislikes, and reactions are stored in the `message` table
* When **Vent** is active, Sara does not request a Gemini reply, but the background thinker can still send messages for summarization. When Vent is inactive, Gemini may reply or choose not to send a reply
* If sending a message fails (whether due to Gemini or the database), the message is not saved to the database; it remains in the support cache until it can be saved successfully
* Regenerating or editing a message creates a new branch for that message
* The active message branch is stored in the database
* Deleting a user message deletes that message, all its branches and AI replies (including their branches), and all subsequent messages
* Gemini API keys belong to the user; multiple keys can be configured
* AI tool use can increase response time
* Times use **Jakarta Western Indonesian Time (WIB)** (e.g., `Jumat, 22 November 2026, 15:35`)
* Web search providers are Tavily, TinyFish, and Firecrawl

## License


Licensed under the [PolyForm Noncommercial License 1.0.0](https://github.com/neveerlabs/Sara/blob/main/LICENSE)

GitHub icon by [Font Awesome](https://fontawesome.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).