#!/bin/zsh
set -euo pipefail

script_dir=${0:A:h}
project_dir="$script_dir:h"
package_json="$project_dir/package.json"
version=$(node -p 'require(process.argv[1]).version' "$package_json")
stage=$(mktemp -d "${TMPDIR:-/tmp}/decimen-dmg.XXXXXX")
output_dir="$project_dir/release"
output="$output_dir/Decimen-$version.dmg"
trap 'rm -rf "$stage"' EXIT

if [[ "$(uname -s)" != "Darwin" ]]; then
  print -u2 "The DMG builder is for macOS only."
  exit 1
fi

plutil -lint "$script_dir/Send with Decimen.workflow/Contents/Info.plist" \
  "$script_dir/Send with Decimen.workflow/Contents/Resources/document.wflow"

print "Building Decimen app and CLI..."
(cd "$project_dir" && UMAMI_WEBSITE_ID= npm run build && npm run build:cli)

app="$stage/Decimen Installer/Install Decimen.app"
payload="$app/Contents/Resources/DecimenPayload"
mkdir -p "${app:h}"
osacompile -o "$app" "$project_dir/macos/Install Decimen.applescript" >/dev/null
mkdir -p "$payload"
cp -R "$project_dir/dist" "$payload/dist"
cp -R "$project_dir/dist-cli" "$payload/dist-cli"
cp -R "$project_dir/macos/Send with Decimen.workflow" "$payload/Send with Decimen.workflow"
cp "$project_dir/macos/install-bundle.sh" "$payload/install-bundle.sh"
chmod 755 "$payload/install-bundle.sh"
codesign --force --sign - "$app"
codesign --verify --strict "$app"

mkdir -p "$output_dir"
rm -f "$output"
hdiutil create -quiet -volname "Decimen $version" -srcfolder "$stage/Decimen Installer" \
  -ov -format UDZO "$output"
print "Created: $output"
