# Changelog

## 1.0.0 (2026-12-09)

- Moved Sender and Receiver alongside a shorter headline on desktop and directly below it on mobile.
- Added a replayable home-page demo that shows animated QR frames, camera scanning, and a green confirmation when the file is received. Reduced-motion mode shows the completed transfer.
- Renamed the installation section to “Install Web App” and removed its outline.

## 0.2.1 (2026-12-09)

- Added a shared footer with the GitHub repository, MIT license, tongatron.org, and release version and date.
- Updated search and social titles for the home, Send, and Receive pages.
- Reduced idle work in the sender and released camera workers after a transfer. The receiver can retry after a camera-access failure.
- Added Umami events for transfer activity and macOS download clicks. Transfer contents and filenames stay on the device.
- Fixed the Finder workflow bundled with the macOS installer. The build now validates the workflow and keeps its installation files inside the app bundle.
- Updated the English and Italian READMEs with current transfer steps, analytics, and macOS installation instructions.
