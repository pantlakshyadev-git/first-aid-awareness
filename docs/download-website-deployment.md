# Download website deployment

The static download portal lives in `download-site/`. It reads the latest **published, non-draft GitHub Release** through the public GitHub Releases API and matches the four installer extensions: `.apk`, `.msi`, `.deb`, and `.dmg`. It also exposes the `SHA256SUMS` asset when present.

## Enable GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Review pull request #1 and merge it into `main` when you are ready. The deployment workflow only deploys on a push to `main`; pull requests validate the site without publishing it.
4. After the deployment workflow succeeds, open **Settings → Pages** to see the public website URL. For this repository, GitHub Pages normally uses `https://pantlakshyadev-git.github.io/first-aid-awareness/`.

## Publish application downloads

The existing cross-platform build workflow creates the Android APK, Windows MSI, Linux DEB, and macOS DMG. To publish them permanently, create and push a version tag such as `v1.0.0` after the corresponding source is ready. The release job builds the installers, generates `SHA256SUMS`, and attaches the files to a GitHub Release. The website automatically detects the latest published release; no website edit is needed for each new version.

**Important:** the Android package currently produced by CI is a debug APK. The page labels it accordingly. Before presenting it as a production Android release, create and verify a properly signed release APK. Do not publish a release tag until all four packages have been reviewed and the release workflow is ready.

The website itself is static and does not require user accounts, server-side secrets, or a database.
