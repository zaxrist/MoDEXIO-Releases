# MoDEXIO Studio public site

Static GitHub Pages website for downloads, release information, and the user quick start. It reads the latest stable release and installer asset from the public `zaxrist/MoDEXIO-Releases` GitHub Releases API; it does not host binaries itself.

Deploy with `./Publish.ps1 -DeployWebsite` after authenticating GitHub CLI with write access to the release repository. The script publishes `Website/` to the `gh-pages` branch. Enable GitHub Pages for the release repository from **Settings → Pages → Deploy from a branch → gh-pages / root** once. The public URL will be `https://zaxrist.github.io/MoDEXIO-Releases/`.
