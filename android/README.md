# Free Afternoons Android app

A Trusted Web Activity (TWA): a thin Android shell that opens https://freeafternoons.org full screen in Chrome. Generated with Bubblewrap (`@bubblewrap/cli` 1.28) from `twa-manifest.json`. The site build doesn't touch this folder.

- App id: `org.freeafternoons.app` (permanent).
- Opens `/start.html`, which goes on to the region last used in the app (each region page remembers itself as `faSite` while in the app), or Maine. Long-press shortcuts open each of the four regions.
- Splash: the pine icon on cream `#F8EAAD`; status and navigation bars `#0F5C3F` (dark mode `#0B4330`). Notification icon: `/icon-mono.png`.
- Inside the app the page hides the Ko-fi link (Google Play doesn't allow tip links to the developer); the website keeps it.
- Full screen depends on `/.well-known/assetlinks.json` listing the signing key's SHA-256 (`node tools/android/assetlinks.js`).

## Not in git
`signing/` (upload key and its password), `release/` (built .aab and .apk), and build folders. See .gitignore.

## Tools on this PC (installed Dec 20, 2026)
`~/.bubblewrap/jdk/jdk-17.0.21.1+2` (Temurin JDK 17) and `~/.bubblewrap/android_sdk` (command-line tools, build-tools 36.1.0, platform 36), set in `~/.bubblewrap/config.json`.

## Build a new version
1. Change `twa-manifest.json` if needed. For a release, raise `appVersionCode` by 1 and set `appVersionName` (e.g. 1.0.1). Play refuses a code it has already seen.
2. In PowerShell from this folder (the first line is needed in Claude sessions, where cmd otherwise can't find `gradlew.bat`):
   ```
   Remove-Item Env:NoDefaultCurrentDirectoryInExePath -ErrorAction SilentlyContinue
   $env:PATH = "$env:USERPROFILE\.bubblewrap\jdk\jdk-17.0.21.1+2\bin;$env:PATH"
   bubblewrap update --skipVersionUpgrade
   $env:BUBBLEWRAP_KEYSTORE_PASSWORD = "<password from signing\KEY-PASSWORD.txt>"; $env:BUBBLEWRAP_KEY_PASSWORD = $env:BUBBLEWRAP_KEYSTORE_PASSWORD
   bubblewrap build --skipPwaValidation --skipVersionUpgrade
   ```
   Never print the password or paste it into a log.
3. Move `app-release-bundle.aab` to `release/free-afternoons-<version>.aab` (the signed .apk too, for testing on a phone).

The app only needs rebuilding for changes to the shell itself (icon, colors, start page, shortcuts, permissions). Site changes reach the app as soon as they're published.
