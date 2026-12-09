# Changelog

## 0.2.1 (2026-12-09)

- Added a shared footer with the GitHub repository, MIT license, tongatron.org, and release version and date.
- Updated search and social titles for the home, Send, and Receive pages.
- Reduced idle work in the sender and released camera workers after a transfer. The receiver can retry after a camera-access failure.
- Added Umami events for transfer activity and macOS download clicks. Transfer contents and filenames stay on the device.
- Fixed the Finder workflow bundled with the macOS installer. The build now validates the workflow and keeps its installation files inside the app bundle.
- Updated the English and Italian READMEs with current transfer steps, analytics, and macOS installation instructions.
